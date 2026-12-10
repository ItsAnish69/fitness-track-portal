import { MongoClient } from "mongodb";
import type { Db } from "mongodb";

let cachedClient: MongoClient | null = null;
let cachedDb: Db | null = null;
let connectingPromise: Promise<Db> | null = null;
let indexesEnsured = false;

export interface MongoHealthStatus {
  configured: boolean;
  connected: boolean;
  database: string;
  error?: string;
  hint?: string;
}

function stripWrappingQuotes(value: string): string {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

function resolveMongoUri(): string {
  const raw =
    process.env.MONGODB_URI ||
    process.env.mongodb_uri ||
    process.env.MONGO_URI ||
    process.env.MONGODB_URL ||
    "";
  return stripWrappingQuotes(raw);
}

interface ParsedUriParts {
  prefix: string;
  username: string;
  password: string;
  rest: string;
}

function parseMongoCredentials(uri: string): ParsedUriParts | null {
  const match = uri.match(/^(mongodb(?:\+srv)?:\/\/)([^:@/]+):(.+)@([^@/]+(?:\/.*)?)$/);
  if (!match) return null;
  return {
    prefix: match[1],
    username: match[2],
    password: match[3],
    rest: match[4],
  };
}

function encodeMongoCredentialsUri(parts: ParsedUriParts, stripBrackets = false): string {
  let rawUser = parts.username;
  let rawPass = parts.password;

  if (stripBrackets && rawPass.startsWith("<") && rawPass.endsWith(">") && rawPass.length > 2) {
    rawPass = rawPass.slice(1, -1);
  }

  const safeDecode = (s: string) => {
    try {
      return decodeURIComponent(s);
    } catch {
      return s;
    }
  };

  const encodedUser = encodeURIComponent(safeDecode(rawUser));
  const encodedPass = encodeURIComponent(safeDecode(rawPass));
  return `${parts.prefix}${encodedUser}:${encodedPass}@${parts.rest}`;
}

function inspectCredentialIssues(uri: string): string | undefined {
  const parts = parseMongoCredentials(uri);
  if (!parts) return undefined;

  if (
    parts.password === "<db_password>" ||
    parts.password === "<password>" ||
    parts.username === "<db_username>" ||
    parts.username === "<username>"
  ) {
    return "Your MONGODB_URI still contains the placeholder <db_password>. Replace it with your actual MongoDB Atlas database user password in Settings -> Secrets.";
  }

  if (parts.password.startsWith("<") && parts.password.endsWith(">")) {
    return "Remove the angle brackets < > around your password in MONGODB_URI.";
  }

  if (/[@:/?#[\]]/.test(parts.password)) {
    return "Your MongoDB password contains special characters that may need URL-encoding.";
  }

  return "Verify that the database username and password in MONGODB_URI match a user under MongoDB Atlas -> Database Access (not your Atlas account login password), and check Network Access allows 0.0.0.0/0.";
}

function resolveDatabaseName(uri: string): string {
  const explicitDb = (process.env.MONGODB_DB || process.env.mongodb_db || "").trim();
  if (explicitDb) return explicitDb;

  try {
    const withoutQuery = uri.split("?")[0] || "";
    const afterAt = withoutQuery.includes("@")
      ? withoutQuery.split("@").slice(1).join("@")
      : withoutQuery.replace(/^mongodb(\+srv)?:\/\//, "");
    const slashIdx = afterAt.indexOf("/");
    if (slashIdx !== -1) {
      const dbSegment = afterAt.slice(slashIdx + 1).trim();
      if (dbSegment) return dbSegment;
    }
  } catch {
    // Fall back to default database name
  }

  return "planet_fitness";
}

export function isMongoConfigured(): boolean {
  const uri = resolveMongoUri();
  return uri.startsWith("mongodb://") || uri.startsWith("mongodb+srv://");
}

async function ensureIndexes(db: Db): Promise<void> {
  if (indexesEnsured) return;
  await db.collection("users").createIndex({ email: 1 }, { unique: true });
  await db.collection("memberships").createIndex({ email: 1, createdAt: -1 });
  await db.collection("bookings").createIndex({ email: 1, createdAt: -1 });
  indexesEnsured = true;
}

async function connectWithUri(uri: string, dbName: string): Promise<{ client: MongoClient; db: Db }> {
  const client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 6000,
    connectTimeoutMS: 6000,
    maxPoolSize: 10,
  });

  await client.connect();
  const db = client.db(dbName);
  await db.command({ ping: 1 });
  await ensureIndexes(db);
  return { client, db };
}

export async function getDb(): Promise<Db> {
  if (cachedDb) {
    return cachedDb;
  }

  const rawUri = resolveMongoUri();
  if (!rawUri) {
    throw new Error("MONGODB_URI is not configured in server environment variables.");
  }
  if (!rawUri.startsWith("mongodb://") && !rawUri.startsWith("mongodb+srv://")) {
    throw new Error("MONGODB_URI must start with mongodb:// or mongodb+srv://.");
  }

  if (!connectingPromise) {
    connectingPromise = (async () => {
      const dbName = resolveDatabaseName(rawUri);
      const parts = parseMongoCredentials(rawUri);

      // Build candidate URIs: normalized special-char encoding first if raw has unescaped chars
      const candidates: string[] = [];
      if (parts && /[@:/?#[\]\s]/.test(parts.password)) {
        candidates.push(encodeMongoCredentialsUri(parts, false));
      }
      candidates.push(rawUri);
      if (parts && parts.password.startsWith("<") && parts.password.endsWith(">")) {
        candidates.push(encodeMongoCredentialsUri(parts, true));
      }

      const uniqueCandidates = [...new Set(candidates)];
      let lastError: unknown;

      for (const candidateUri of uniqueCandidates) {
        try {
          const { client, db } = await connectWithUri(candidateUri, dbName);
          cachedClient = client;
          cachedDb = db;
          return db;
        } catch (err: unknown) {
          lastError = err;
        }
      }

      throw lastError instanceof Error
        ? lastError
        : new Error("Failed to connect to MongoDB.");
    })().catch((err: unknown) => {
      connectingPromise = null;
      cachedClient = null;
      cachedDb = null;
      throw err;
    });
  }

  return connectingPromise;
}

export async function getMongoHealth(): Promise<MongoHealthStatus> {
  const uri = resolveMongoUri();
  const dbName = resolveDatabaseName(uri);

  if (!uri) {
    return {
      configured: false,
      connected: false,
      database: dbName,
      error: "MONGODB_URI is missing from server environment variables.",
    };
  }

  if (!isMongoConfigured()) {
    return {
      configured: false,
      connected: false,
      database: dbName,
      error: "MONGODB_URI format is invalid (must begin with mongodb:// or mongodb+srv://).",
    };
  }

  try {
    const db = await getDb();
    await db.command({ ping: 1 });
    return {
      configured: true,
      connected: true,
      database: db.databaseName,
    };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to connect to MongoDB.";
    const lower = message.toLowerCase();
    let hint: string | undefined;

    if (lower.includes("auth")) {
      hint = inspectCredentialIssues(uri);
    } else if (
      lower.includes("ssl alert number 80") ||
      lower.includes("tlsv1 alert internal error") ||
      lower.includes("server selection timed out")
    ) {
      hint =
        "MongoDB Atlas rejected the TLS handshake from this cloud server. In MongoDB Atlas -> Security -> Network Access, click Add IP Address and select Allow Access from Anywhere (0.0.0.0/0), wait 1-2 minutes for it to become Active, then retry.";
    }

    return {
      configured: true,
      connected: false,
      database: dbName,
      error: message,
      ...(hint ? { hint } : {}),
    };
  }
}

export async function closeDb(): Promise<void> {
  if (cachedClient) {
    await cachedClient.close();
    cachedClient = null;
    cachedDb = null;
    connectingPromise = null;
    indexesEnsured = false;
  }
}
