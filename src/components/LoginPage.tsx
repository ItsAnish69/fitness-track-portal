import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import { motion } from "motion/react";
import { GoogleLogin, GoogleOAuthProvider } from "@react-oauth/google";
import type { CredentialResponse } from "@react-oauth/google";
import { Button } from "./Button";
import loginBackdrop from "../assets/images/login_gym_backdrop_1796894376666.jpg";
import {
  fetchAuthConfig,
  fetchMemberProfile,
  loginMember,
  loginWithGoogle,
  registerMember,
  requestPasswordReset,
} from "../lib/api";
import type { BookingRecord, MemberUser, MembershipRecord } from "../lib/api";

interface LoginPageProps {
  onNavigate: (path: "/" | "/login", hash?: string) => void;
  authUser: MemberUser | null;
  onAuthSuccess: (token: string, user: MemberUser) => void;
  onSignOut: () => void;
}

type AuthMode = "signin" | "register" | "forgot" | "reset-sent";

export const LoginPage: React.FC<LoginPageProps> = ({
  onNavigate,
  authUser,
  onAuthSuccess,
  onSignOut,
}) => {
  const [mode, setMode] = useState<AuthMode>("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleSubmitting, setIsGoogleSubmitting] = useState(false);
  const [googleClientId, setGoogleClientId] = useState<string | null>(
    () => (import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined)?.trim() || null
  );
  const [serverError, setServerError] = useState<string | null>(null);
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string }>({});

  const [memberships, setMemberships] = useState<MembershipRecord[]>([]);
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [loadingProfile, setLoadingProfile] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchAuthConfig()
      .then((cfg) => {
        if (!cancelled && cfg.googleClientId) {
          setGoogleClientId(cfg.googleClientId);
        }
      })
      .catch(() => {
        // Fallback silently if config endpoint is unavailable
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!authUser) {
      setMemberships([]);
      setBookings([]);
      return;
    }

    let cancelled = false;
    setLoadingProfile(true);
    fetchMemberProfile()
      .then((data) => {
        if (cancelled) return;
        setMemberships(data.memberships);
        setBookings(data.bookings);
      })
      .catch(() => {
        // Keep current session view if profile details fail to refresh
      })
      .finally(() => {
        if (!cancelled) setLoadingProfile(false);
      });

    return () => {
      cancelled = true;
    };
  }, [authUser]);

  const validateEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const nextErrors: { name?: string; email?: string; password?: string } = {};

    if (mode === "register" && name.trim().length < 2) {
      nextErrors.name = "Please enter your full name (at least 2 characters).";
    }

    if (!email.trim()) {
      nextErrors.email = "Please enter your member email address.";
    } else if (!validateEmail(email)) {
      nextErrors.email = "Enter a valid email address (e.g. alex@example.com).";
    }

    if (mode === "signin" || mode === "register") {
      if (!password) {
        nextErrors.password = "Please enter your password.";
      } else if (password.length < 6) {
        nextErrors.password = "Password must be at least 6 characters.";
      }
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      if (mode === "forgot") {
        await requestPasswordReset(email.trim());
        setMode("reset-sent");
      } else if (mode === "register") {
        const res = await registerMember(name.trim(), email.trim(), password);
        onAuthSuccess(res.token, res.user);
      } else {
        const res = await loginMember(email.trim(), password);
        onAuthSuccess(res.token, res.user);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setServerError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse: CredentialResponse) => {
    const credential = credentialResponse.credential;
    if (!credential) {
      setServerError("Google Sign-In did not return a credential. Please try again.");
      return;
    }

    setServerError(null);
    setIsGoogleSubmitting(true);
    try {
      const res = await loginWithGoogle(credential);
      onAuthSuccess(res.token, res.user);
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Unable to verify your Google account right now.";
      setServerError(msg);
    } finally {
      setIsGoogleSubmitting(false);
    }
  };

  const handleGoogleUnconfiguredClick = () => {
    setServerError(
      "Google Sign-In requires a GOOGLE_CLIENT_ID in Settings -> Secrets. Add your Google Cloud Web Client ID and refresh to enable."
    );
  };

  const switchMode = (nextMode: AuthMode) => {
    setErrors({});
    setServerError(null);
    setMode(nextMode);
  };

  return (
    <section
      id="login-page"
      className="relative min-h-screen w-full bg-[#090A0B] flex flex-col justify-between overflow-hidden pt-24 sm:pt-28 pb-10 px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24"
    >
      {/* Background Architecture matching HeroSection */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none">
        <img
          src={loginBackdrop}
          alt="Planet Fitness nocturnal training floor"
          className="w-full h-full object-cover object-center opacity-45"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-[#090A0B]/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090A0B] via-[#090A0B]/85 to-[#090A0B]/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B] via-transparent to-[#090A0B]/80" />
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:44px_44px]"
          style={{
            maskImage: "radial-gradient(ellipse at center, black, transparent 80%)",
            WebkitMaskImage: "radial-gradient(ellipse at center, black, transparent 80%)",
          }}
        />
        <div className="absolute top-[22%] right-[12%] w-[420px] h-[420px] bg-[#CCFF00]/8 blur-[130px] rounded-full" />
        <div className="absolute bottom-[10%] left-[5%] w-[360px] h-[360px] bg-[#CCFF00]/5 blur-[110px] rounded-full" />
      </div>

      {/* Main Centered Content */}
      <div className="w-full max-w-[1200px] mx-auto my-auto relative z-10 py-6 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Brand Storytelling & Member Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col items-start text-left"
          >
            <button
              id="login-back-home-btn"
              type="button"
              onClick={() => onNavigate("/")}
              className="inline-flex items-center gap-2 text-xs font-montserrat font-bold uppercase tracking-wider text-gray-300 hover:text-[#CCFF00] transition-colors duration-200 mb-6 sm:mb-8 py-2 cursor-pointer group"
            >
              <ArrowLeft
                size={15}
                className="transition-transform duration-200 group-hover:-translate-x-1"
              />
              <span>Back to Home</span>
            </button>

            <h1
              id="login-hero-heading"
              className="font-montserrat text-white text-[32px] sm:text-[44px] md:text-[52px] font-black uppercase leading-[1.06] tracking-tight mb-4 sm:mb-5 text-balance"
            >
              WELCOME BACK TO <span className="text-[#CCFF00]">THE ZONE</span>
            </h1>

            <p className="font-opensans text-sm sm:text-base text-gray-300 leading-relaxed max-w-[480px] mb-8">
              Access your 24/7 digital club pass, book coaching assessments with Team Awesome, and manage your Black Card VIP perks from one place.
            </p>

            <div className="w-full max-w-[460px] border-t border-white/10 divide-y divide-white/10">
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <span className="font-montserrat text-xs sm:text-sm font-bold uppercase tracking-wide text-white">
                  01. Digital Club Check-In
                </span>
                <span className="font-opensans text-xs text-gray-400 text-right">
                  Instant 24/7 entry across 2,400+ clubs
                </span>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <span className="font-montserrat text-xs sm:text-sm font-bold uppercase tracking-wide text-white">
                  02. Coaching &amp; Class Slots
                </span>
                <span className="font-opensans text-xs text-gray-400 text-right">
                  Reserve HIIT &amp; strength sessions
                </span>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <span className="font-montserrat text-xs sm:text-sm font-bold uppercase tracking-wide text-white">
                  03. Membership Control
                </span>
                <span className="font-opensans text-xs text-gray-400 text-right">
                  Guest passes &amp; billing preferences
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Glassmorphic Member Login / Account Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex justify-center lg:justify-end"
          >
            <div
              id="login-form-card"
              className="w-full max-w-[470px] bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[24px] p-6 sm:p-8 md:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.6)] relative overflow-hidden"
            >
              <div className="absolute -top-16 -right-16 w-40 h-40 bg-[#CCFF00]/10 blur-3xl rounded-full pointer-events-none" />

              {authUser ? (
                <div id="login-success-state" className="py-2 relative z-10">
                  <div className="flex items-center gap-3 mb-5">
                    {authUser.avatarUrl ? (
                      <img
                        src={authUser.avatarUrl}
                        alt={authUser.name}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-full object-cover border border-[#CCFF00]/50 shrink-0"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-[#CCFF00]/15 border border-[#CCFF00]/40 text-[#CCFF00] flex items-center justify-center shrink-0">
                        <CheckCircle2 size={24} />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="font-montserrat text-[11px] font-bold uppercase tracking-[0.2em] text-[#CCFF00]">
                        Active Member
                      </p>
                      <h2 className="font-montserrat text-xl sm:text-2xl font-black text-white uppercase tracking-tight truncate">
                        {authUser.name}
                      </h2>
                      <p className="font-opensans text-xs text-gray-400 truncate">{authUser.email}</p>
                    </div>
                  </div>

                  <div className="border-t border-b border-white/10 py-4 my-5 space-y-3 text-xs">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-opensans text-gray-400">Current Membership</span>
                      <span className="font-montserrat font-bold uppercase text-[#CCFF00]">
                        {authUser.plan || (memberships[0]?.planName ?? "No Plan Selected")}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-opensans text-gray-400">Trainer Bookings</span>
                      <span className="font-montserrat font-bold text-white tabular-nums">
                        {loadingProfile ? "Loading..." : `${bookings.length} saved`}
                      </span>
                    </div>
                    {bookings.length > 0 && (
                      <div className="pt-2 border-t border-white/5 space-y-1.5">
                        {bookings.slice(0, 2).map((b) => (
                          <div
                            key={b.id}
                            className="flex items-center justify-between text-[11px] text-gray-300"
                          >
                            <span>{b.trainerName}</span>
                            <span className="text-gray-400">{b.preferredTime}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-3">
                    <Button
                      id="login-success-home-btn"
                      variant="primary"
                      onClick={() => onNavigate("/")}
                      className="w-full font-montserrat uppercase tracking-wider text-xs sm:text-sm py-3.5"
                    >
                      Continue to Club Home
                    </Button>
                    <button
                      id="login-signout-btn"
                      type="button"
                      onClick={() => {
                        setPassword("");
                        onSignOut();
                        setMode("signin");
                      }}
                      className="w-full py-3 rounded-full border border-white/10 text-xs font-montserrat font-bold uppercase tracking-wider text-gray-300 hover:text-white hover:border-white/25 transition-colors cursor-pointer"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              ) : mode === "reset-sent" ? (
                <div id="login-reset-sent-state" className="text-center py-4 relative z-10">
                  <div className="w-14 h-14 rounded-full bg-[#CCFF00]/15 border border-[#CCFF00]/40 text-[#CCFF00] flex items-center justify-center mx-auto mb-5">
                    <Mail size={26} />
                  </div>
                  <h2 className="font-montserrat text-2xl font-black text-white uppercase tracking-tight mb-2">
                    Request Recorded
                  </h2>
                  <p className="font-opensans text-sm text-gray-300 leading-relaxed mb-7">
                    If an account exists for <span className="text-white font-semibold">{email}</span>, password reset instructions have been queued.
                  </p>
                  <Button
                    id="login-return-signin-btn"
                    variant="primary"
                    onClick={() => switchMode("signin")}
                    className="w-full font-montserrat uppercase tracking-wider text-xs sm:text-sm py-3.5"
                  >
                    Return to Sign In
                  </Button>
                </div>
              ) : (
                <div className="relative z-10">
                  {/* Auth Mode Tabs (Sign In / Create Account) */}
                  {mode !== "forgot" && (
                    <div className="grid grid-cols-2 gap-1 p-1 bg-white/[0.04] border border-white/10 rounded-xl mb-6">
                      <button
                        id="tab-signin"
                        type="button"
                        onClick={() => switchMode("signin")}
                        className={`py-2 rounded-lg font-montserrat text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                          mode === "signin"
                            ? "bg-[#CCFF00] text-black"
                            : "text-gray-400 hover:text-white"
                        }`}
                      >
                        Sign In
                      </button>
                      <button
                        id="tab-register"
                        type="button"
                        onClick={() => switchMode("register")}
                        className={`py-2 rounded-lg font-montserrat text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                          mode === "register"
                            ? "bg-[#CCFF00] text-black"
                            : "text-gray-400 hover:text-white"
                        }`}
                      >
                        Create Account
                      </button>
                    </div>
                  )}

                  <div className="mb-5 sm:mb-6">
                    <p className="font-montserrat text-[11px] font-bold uppercase tracking-[0.2em] text-[#CCFF00] mb-1.5">
                      Member Portal
                    </p>
                    <h2 className="font-montserrat text-2xl sm:text-[26px] font-black text-white uppercase tracking-tight leading-tight">
                      {mode === "register"
                        ? "Create Your Member Pass"
                        : mode === "forgot"
                          ? "Reset Your Password"
                          : "Sign In to Your Account"}
                    </h2>
                    <p className="font-opensans text-xs sm:text-sm text-gray-400 mt-1.5">
                      {mode === "register"
                        ? "Set up your Planet Fitness account in seconds."
                        : mode === "forgot"
                          ? "Enter your email address to request a reset link."
                          : "Enter your Planet Fitness member credentials below."}
                    </p>
                  </div>

                  {serverError && (
                    <div
                      role="alert"
                      className="mb-4 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs font-opensans text-red-300"
                    >
                      {serverError}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                    {mode === "register" && (
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="login-name-input"
                          className="font-montserrat text-xs font-bold uppercase tracking-wider text-gray-300"
                        >
                          Full Name
                        </label>
                        <div className="relative">
                          <User
                            size={16}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                          />
                          <input
                            id="login-name-input"
                            type="text"
                            autoComplete="name"
                            value={name}
                            onChange={(e) => {
                              setName(e.target.value);
                              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                            }}
                            placeholder="Alex Morgan"
                            aria-invalid={Boolean(errors.name)}
                            className={`w-full bg-[#111214] border rounded-xl pl-11 pr-4 py-3.5 text-sm text-white placeholder:text-gray-500 focus:outline-none transition-colors ${
                              errors.name
                                ? "border-red-400 focus:border-red-400"
                                : "border-white/10 focus:border-[#CCFF00]"
                            }`}
                          />
                        </div>
                        {errors.name && (
                          <p role="alert" className="font-opensans text-xs text-red-400 mt-0.5">
                            {errors.name}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Email Field */}
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="login-email-input"
                        className="font-montserrat text-xs font-bold uppercase tracking-wider text-gray-300"
                      >
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail
                          size={16}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                        />
                        <input
                          id="login-email-input"
                          type="email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                          }}
                          placeholder="member@planetfitness.com"
                          aria-invalid={Boolean(errors.email)}
                          className={`w-full bg-[#111214] border rounded-xl pl-11 pr-4 py-3.5 text-sm text-white placeholder:text-gray-500 focus:outline-none transition-colors ${
                            errors.email
                              ? "border-red-400 focus:border-red-400"
                              : "border-white/10 focus:border-[#CCFF00]"
                          }`}
                        />
                      </div>
                      {errors.email && (
                        <p role="alert" className="font-opensans text-xs text-red-400 mt-0.5">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Password Field */}
                    {(mode === "signin" || mode === "register") && (
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between">
                          <label
                            htmlFor="login-password-input"
                            className="font-montserrat text-xs font-bold uppercase tracking-wider text-gray-300"
                          >
                            Password
                          </label>
                          {mode === "signin" && (
                            <button
                              id="login-forgot-btn"
                              type="button"
                              onClick={() => switchMode("forgot")}
                              className="font-opensans text-xs text-gray-400 hover:text-[#CCFF00] transition-colors cursor-pointer"
                            >
                              Forgot password?
                            </button>
                          )}
                        </div>
                        <div className="relative">
                          <Lock
                            size={16}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                          />
                          <input
                            id="login-password-input"
                            type={showPassword ? "text" : "password"}
                            autoComplete={
                              mode === "register" ? "new-password" : "current-password"
                            }
                            value={password}
                            onChange={(e) => {
                              setPassword(e.target.value);
                              if (errors.password) {
                                setErrors((prev) => ({ ...prev, password: undefined }));
                              }
                            }}
                            placeholder={
                              mode === "register" ? "At least 6 characters" : "Enter your password"
                            }
                            aria-invalid={Boolean(errors.password)}
                            className={`w-full bg-[#111214] border rounded-xl pl-11 pr-12 py-3.5 text-sm text-white placeholder:text-gray-500 focus:outline-none transition-colors ${
                              errors.password
                                ? "border-red-400 focus:border-red-400"
                                : "border-white/10 focus:border-[#CCFF00]"
                            }`}
                          />
                          <button
                            id="login-toggle-password"
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-gray-400 hover:text-white transition-colors cursor-pointer"
                          >
                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>
                        {errors.password && (
                          <p role="alert" className="font-opensans text-xs text-red-400 mt-0.5">
                            {errors.password}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Submit CTA */}
                    <Button
                      id="login-submit-btn"
                      type="submit"
                      variant="primary"
                      disabled={isSubmitting || isGoogleSubmitting}
                      className="w-full mt-1 py-3.5 sm:py-4 bg-gradient-to-r from-[#CCFF00] to-[#B8E600] text-black font-montserrat font-bold text-xs sm:text-sm uppercase tracking-wider gap-2 disabled:opacity-70"
                    >
                      <span>
                        {isSubmitting
                          ? "Connecting..."
                          : mode === "register"
                            ? "Create Account"
                            : mode === "forgot"
                              ? "Send Reset Link"
                              : "Log In"}
                      </span>
                      {!isSubmitting && <ArrowRight size={16} />}
                    </Button>

                    {mode === "forgot" && (
                      <button
                        id="login-back-signin-btn"
                        type="button"
                        onClick={() => switchMode("signin")}
                        className="text-center font-opensans text-xs text-gray-400 hover:text-white transition-colors py-1 cursor-pointer"
                      >
                        Back to Sign In
                      </button>
                    )}
                  </form>

                  {/* Google Account Sign-In / Sign-Up via @react-oauth/google */}
                  {mode !== "forgot" && (
                    <div className="mt-5">
                      <div className="relative flex items-center justify-center my-4">
                        <div className="border-t border-white/10 w-full" />
                        <span className="px-3 bg-[#0e1012] text-[11px] font-opensans uppercase tracking-wider text-gray-400 whitespace-nowrap">
                          or continue with
                        </span>
                        <div className="border-t border-white/10 w-full" />
                      </div>

                      {googleClientId ? (
                        <div
                          id="google-oauth-wrapper"
                          className="flex flex-col items-center justify-center w-full"
                        >
                          <GoogleOAuthProvider clientId={googleClientId}>
                            <div
                              className={`max-w-full flex justify-center ${
                                isGoogleSubmitting ? "opacity-60 pointer-events-none" : ""
                              }`}
                            >
                              <GoogleLogin
                                onSuccess={handleGoogleSuccess}
                                onError={() => {
                                  setServerError(
                                    "Google Sign-In was cancelled or failed. Please try again."
                                  );
                                }}
                                theme="filled_black"
                                shape="pill"
                                size="large"
                                text={mode === "register" ? "signup_with" : "signin_with"}
                              />
                            </div>
                          </GoogleOAuthProvider>
                          {isGoogleSubmitting && (
                            <p className="font-opensans text-xs text-gray-400 mt-2">
                              Verifying Google account...
                            </p>
                          )}
                        </div>
                      ) : (
                        <button
                          id="google-signin-fallback-btn"
                          type="button"
                          onClick={handleGoogleUnconfiguredClick}
                          className="w-full py-3 px-4 rounded-full bg-[#131416] hover:bg-[#1a1c20] border border-white/15 hover:border-white/30 text-white font-opensans text-sm font-medium flex items-center justify-center gap-3 transition-colors cursor-pointer"
                        >
                          <svg
                            className="w-4 h-4 shrink-0"
                            viewBox="0 0 48 48"
                            aria-hidden="true"
                          >
                            <path
                              fill="#EA4335"
                              d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                            />
                            <path
                              fill="#4285F4"
                              d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                            />
                            <path
                              fill="#FBBC05"
                              d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                            />
                            <path
                              fill="#34A853"
                              d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                            />
                          </svg>
                          <span>
                            {mode === "register" ? "Sign up with Google" : "Sign in with Google"}
                          </span>
                        </button>
                      )}
                    </div>
                  )}

                  {/* Card Footer */}
                  <div className="mt-7 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                    <span className="font-opensans text-gray-400">
                      Not a member yet?
                    </span>
                    <button
                      id="login-explore-memberships-btn"
                      type="button"
                      onClick={() => onNavigate("/", "#pricing")}
                      className="font-montserrat font-bold uppercase tracking-wider text-[#CCFF00] hover:text-white transition-colors cursor-pointer"
                    >
                      Explore Memberships &rarr;
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Minimal Footer Copyright */}
      <div className="w-full max-w-[1200px] mx-auto pt-6 border-t border-white/5 relative z-10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#666666] font-opensans">
        <span>&copy; Planet Fitness. All rights reserved.</span>
        <span>24/7 Judgment Free Zone&reg;</span>
      </div>
    </section>
  );
};
