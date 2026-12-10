import "dotenv/config";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ObjectId } from "mongodb";
import { OAuth2Client } from "google-auth-library";
import { closeDb, getDb, getMongoHealth } from "./server/db.ts";
import {
  asSafeString,
  extractBearerToken,
  hashPassword,
  isValidEmail,
  normalizeEmail,
  requireAuth,
  signSessionToken,
  verifyPassword,
  verifySessionToken,
} from "./server/auth.ts";
import type { AuthenticatedRequest } from "./server/auth.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === "production";

function getGoogleClientId(): string {
  return (process.env.GOOGLE_CLIENT_ID || process.env.VITE_GOOGLE_CLIENT_ID || "").trim();
}

interface UserDoc {
  _id?: ObjectId;
  name: string;
  email: string;
  passwordHash: string;
  authProvider?: "password" | "google";
  googleId?: string;
  avatarUrl?: string | null;
  plan: string | null;
  createdAt: Date;
  updatedAt: Date;
}

async function createServer() {
  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "100kb" }));

  // Health check endpoint (verifies MongoDB connection safely without leaking secrets)
  app.get("/api/health", async (_req, res) => {
    const status = await getMongoHealth();
    res.status(status.connected ? 200 : 503).json(status);
  });

  // Public auth configuration (only exposes public Google Client ID, never secrets)
  app.get("/api/auth/config", (_req, res) => {
    const googleClientId = getGoogleClientId();
    res.json({
      googleClientId: googleClientId || null,
    });
  });

  // Register new member
  app.post("/api/auth/register", async (req, res) => {
    try {
      const name = asSafeString(req.body?.name, 80);
      const email = normalizeEmail(req.body?.email);
      const password = typeof req.body?.password === "string" ? req.body.password : "";

      if (name.length < 2) {
        res.status(400).json({ error: "Please enter your full name (at least 2 characters)." });
        return;
      }
      if (!isValidEmail(email)) {
        res.status(400).json({ error: "Please enter a valid email address." });
        return;
      }
      if (password.length < 6 || password.length > 128) {
        res.status(400).json({ error: "Password must be between 6 and 128 characters." });
        return;
      }

      const db = await getDb();
      const users = db.collection<UserDoc>("users");
      const existing = await users.findOne({ email });
      if (existing) {
        res.status(409).json({ error: "An account with this email already exists." });
        return;
      }

      const now = new Date();
      const newUser: UserDoc = {
        name,
        email,
        passwordHash: hashPassword(password),
        authProvider: "password",
        plan: null,
        createdAt: now,
        updatedAt: now,
      };

      const result = await users.insertOne(newUser);
      const userId = result.insertedId.toHexString();
      const token = signSessionToken({ userId, email, name });

      res.status(201).json({
        token,
        user: {
          id: userId,
          name,
          email,
          plan: null,
          avatarUrl: null,
        },
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error && err.message.includes("MONGODB_URI")
          ? "Database connection is not configured yet."
          : "Unable to create your account right now. Please try again.";
      res.status(500).json({ error: message });
    }
  });

  // Sign in existing member
  app.post("/api/auth/login", async (req, res) => {
    try {
      const email = normalizeEmail(req.body?.email);
      const password = typeof req.body?.password === "string" ? req.body.password : "";

      if (!isValidEmail(email) || !password) {
        res.status(400).json({ error: "Please enter both a valid email and password." });
        return;
      }

      const db = await getDb();
      const users = db.collection<UserDoc>("users");
      const user = await users.findOne({ email });

      if (user && !user.passwordHash && user.authProvider === "google") {
        res.status(401).json({
          error: "This account uses Google Sign-In. Please continue with Google below.",
        });
        return;
      }

      if (!user || !verifyPassword(password, user.passwordHash)) {
        res.status(401).json({ error: "Invalid email or password." });
        return;
      }

      const userId = user._id ? user._id.toHexString() : "";
      const token = signSessionToken({
        userId,
        email: user.email,
        name: user.name,
      });

      res.json({
        token,
        user: {
          id: userId,
          name: user.name,
          email: user.email,
          plan: user.plan,
          avatarUrl: user.avatarUrl || null,
        },
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error && err.message.includes("MONGODB_URI")
          ? "Database connection is not configured yet."
          : "Unable to sign in right now. Please try again.";
      res.status(500).json({ error: message });
    }
  });

  // Sign in or register via Google ID token (verified cryptographically on server)
  app.post("/api/auth/google", async (req, res) => {
    try {
      const googleClientId = getGoogleClientId();
      if (!googleClientId) {
        res.status(503).json({
          error: "Google Sign-In is not configured yet. Add GOOGLE_CLIENT_ID in Settings -> Secrets.",
        });
        return;
      }

      const credential =
        typeof req.body?.credential === "string" ? req.body.credential.trim() : "";
      if (!credential || credential.length > 8192) {
        res.status(400).json({ error: "Missing or invalid Google sign-in credential." });
        return;
      }

      const oauthClient = new OAuth2Client(googleClientId);
      const ticket = await oauthClient.verifyIdToken({
        idToken: credential,
        audience: googleClientId,
      });
      const payload = ticket.getPayload();

      if (!payload || !payload.email || !payload.email_verified) {
        res.status(401).json({
          error: "Unable to verify a confirmed email address from Google.",
        });
        return;
      }

      const email = normalizeEmail(payload.email);
      const displayName =
        asSafeString(payload.name, 80) || email.split("@")[0] || "Planet Fitness Member";
      const avatarUrl =
        typeof payload.picture === "string" && payload.picture.startsWith("https://")
          ? payload.picture.slice(0, 500)
          : null;

      const db = await getDb();
      const users = db.collection<UserDoc>("users");
      const now = new Date();
      const existing = await users.findOne({ email });

      let userId: string;
      let userName: string;
      let userPlan: string | null = null;
      let userAvatar: string | null = avatarUrl;

      if (existing) {
        userId = existing._id ? existing._id.toHexString() : "";
        userName = existing.name || displayName;
        userPlan = existing.plan ?? null;
        userAvatar = avatarUrl || existing.avatarUrl || null;

        await users.updateOne(
          { _id: existing._id },
          {
            $set: {
              googleId: payload.sub,
              avatarUrl: userAvatar,
              updatedAt: now,
            },
          }
        );
      } else {
        const newUser: UserDoc = {
          name: displayName,
          email,
          passwordHash: "",
          authProvider: "google",
          googleId: payload.sub,
          avatarUrl: userAvatar,
          plan: null,
          createdAt: now,
          updatedAt: now,
        };
        const result = await users.insertOne(newUser);
        userId = result.insertedId.toHexString();
        userName = displayName;
      }

      const token = signSessionToken({
        userId,
        email,
        name: userName,
      });

      res.json({
        token,
        user: {
          id: userId,
          name: userName,
          email,
          plan: userPlan,
          avatarUrl: userAvatar,
        },
      });
    } catch {
      res.status(401).json({
        error: "Google Sign-In verification failed. Please try again.",
      });
    }
  });

  // Record password reset request without leaking whether an email exists
  app.post("/api/auth/forgot-password", async (req, res) => {
    try {
      const email = normalizeEmail(req.body?.email);
      if (!isValidEmail(email)) {
        res.status(400).json({ error: "Please enter a valid email address." });
        return;
      }

      const db = await getDb();
      const user = await db.collection<UserDoc>("users").findOne({ email });
      if (user) {
        await db.collection("password_resets").insertOne({
          email,
          requestedAt: new Date(),
          status: "pending",
        });
      }

      res.json({
        message: "If an account exists for this email, reset instructions have been logged.",
      });
    } catch {
      res.status(500).json({ error: "Unable to process password reset right now." });
    }
  });

  // Fetch authenticated member profile, active plan, and recent bookings
  app.get("/api/auth/me", requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const authUser = req.authUser;
      if (!authUser) {
        res.status(401).json({ error: "Authentication required." });
        return;
      }

      const db = await getDb();
      const users = db.collection<UserDoc>("users");
      const user = ObjectId.isValid(authUser.userId)
        ? await users.findOne({ _id: new ObjectId(authUser.userId) })
        : await users.findOne({ email: authUser.email });

      if (!user) {
        res.status(404).json({ error: "Member account not found." });
        return;
      }

      const [memberships, bookings] = await Promise.all([
        db
          .collection("memberships")
          .find({ email: user.email })
          .sort({ createdAt: -1 })
          .limit(5)
          .toArray(),
        db
          .collection("bookings")
          .find({ email: user.email })
          .sort({ createdAt: -1 })
          .limit(5)
          .toArray(),
      ]);

      res.json({
        user: {
          id: user._id ? user._id.toHexString() : authUser.userId,
          name: user.name,
          email: user.email,
          plan: user.plan,
          avatarUrl: user.avatarUrl || null,
        },
        memberships: memberships.map((m) => ({
          id: m._id.toHexString(),
          planName: m.planName,
          createdAt: m.createdAt,
        })),
        bookings: bookings.map((b) => ({
          id: b._id.toHexString(),
          trainerName: b.trainerName,
          requestType: b.requestType,
          preferredTime: b.preferredTime,
          createdAt: b.createdAt,
        })),
      });
    } catch {
      res.status(500).json({ error: "Unable to load member profile." });
    }
  });

  // Save membership enrollment selection
  app.post("/api/memberships", async (req, res) => {
    try {
      const planName = asSafeString(req.body?.planName, 60);
      const fullName = asSafeString(req.body?.fullName, 80);
      const email = normalizeEmail(req.body?.email);
      const phone = asSafeString(req.body?.phone, 30);

      const allowedPlans = new Set(["Classic Plan", "Black Card Plan", "VIP Annual"]);
      if (!allowedPlans.has(planName)) {
        res.status(400).json({ error: "Please select a valid membership plan." });
        return;
      }
      if (fullName.length < 2) {
        res.status(400).json({ error: "Please enter your full name." });
        return;
      }
      if (!isValidEmail(email)) {
        res.status(400).json({ error: "Please enter a valid email address." });
        return;
      }

      const token = extractBearerToken(req);
      const authPayload = token ? verifySessionToken(token) : null;

      const db = await getDb();
      const now = new Date();
      const doc = {
        planName,
        fullName,
        email,
        phone,
        userId: authPayload?.userId || null,
        status: "pending_activation",
        createdAt: now,
      };

      const inserted = await db.collection("memberships").insertOne(doc);

      if (authPayload && authPayload.email === email) {
        await db
          .collection<UserDoc>("users")
          .updateOne({ email }, { $set: { plan: planName, updatedAt: now } });
      }

      res.status(201).json({
        id: inserted.insertedId.toHexString(),
        planName,
        email,
        message: "Membership reservation saved.",
      });
    } catch {
      res.status(500).json({ error: "Unable to save membership reservation right now." });
    }
  });

  // Save trainer consultation / booking request
  app.post("/api/bookings", async (req, res) => {
    try {
      const trainerId = asSafeString(req.body?.trainerId, 60);
      const trainerName = asSafeString(req.body?.trainerName, 80);
      const requestType = asSafeString(req.body?.requestType, 40) || "booking";
      const fullName = asSafeString(req.body?.fullName, 80);
      const email = normalizeEmail(req.body?.email);
      const preferredTime = asSafeString(req.body?.preferredTime, 80);
      const notes = asSafeString(req.body?.notes, 500);

      if (!trainerName) {
        res.status(400).json({ error: "Trainer selection is required." });
        return;
      }
      if (fullName.length < 2) {
        res.status(400).json({ error: "Please enter your full name." });
        return;
      }
      if (!isValidEmail(email)) {
        res.status(400).json({ error: "Please enter a valid email address." });
        return;
      }

      const token = extractBearerToken(req);
      const authPayload = token ? verifySessionToken(token) : null;

      const db = await getDb();
      const inserted = await db.collection("bookings").insertOne({
        trainerId,
        trainerName,
        requestType,
        fullName,
        email,
        preferredTime: preferredTime || "Flexible",
        notes,
        userId: authPayload?.userId || null,
        status: "requested",
        createdAt: new Date(),
      });

      res.status(201).json({
        id: inserted.insertedId.toHexString(),
        trainerName,
        message: "Trainer booking saved.",
      });
    } catch {
      res.status(500).json({ error: "Unable to save trainer booking right now." });
    }
  });

  // Mount Vite middleware in development or serve production build
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(`Planet Fitness server running on http://0.0.0.0:${PORT}`);
  });

  // Best-effort initial connection log (never logs URI or credentials)
  getMongoHealth()
    .then((status) => {
      if (status.connected) {
        console.log(`MongoDB connected to database "${status.database}".`);
      } else {
        console.log(
          `MongoDB status: ${status.error || "Not connected"}${status.hint ? ` (${status.hint})` : ""}`
        );
      }
    })
    .catch(() => {
      // Handled via /api/health
    });

  const shutdown = async () => {
    await closeDb().catch(() => {});
    server.close(() => process.exit(0));
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

createServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
