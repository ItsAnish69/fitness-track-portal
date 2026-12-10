import React, { useCallback, useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { StatsBar } from "./components/StatsBar";
import { FeaturesSection } from "./components/FeaturesSection";
import { MarqueeStrip } from "./components/MarqueeStrip";
import { MembershipSection } from "./components/MembershipSection";
import { GallerySection } from "./components/GallerySection";
import { TrainersSection } from "./components/TrainersSection";
import { TestimonialCarousel } from "./components/TestimonialCarousel";
import { CtaBanner } from "./components/CtaBanner";
import { Footer } from "./components/Footer";
import { LoginPage } from "./components/LoginPage";
import { setAuthToken } from "./lib/api";
import type { MemberUser } from "./lib/api";

type AppRoute = "/" | "/login";

function resolveRoute(pathname: string): AppRoute {
  return pathname.replace(/\/+$/, "") === "/login" ? "/login" : "/";
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<AppRoute>(() =>
    resolveRoute(window.location.pathname)
  );
  const [pendingHash, setPendingHash] = useState<string | null>(() =>
    window.location.hash ? window.location.hash : null
  );
  const [authUser, setAuthUser] = useState<MemberUser | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      const nextRoute = resolveRoute(window.location.pathname);
      setCurrentPath(nextRoute);
      setPendingHash(window.location.hash || null);
      if (!window.location.hash) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    if (currentPath !== "/" || !pendingHash) return;

    const targetId = pendingHash.replace(/^#/, "");
    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
      setPendingHash(null);
    }, 40);

    return () => window.clearTimeout(timer);
  }, [currentPath, pendingHash]);

  const handleNavigate = useCallback(
    (path: AppRoute, hash?: string) => {
      const normalizedHash = hash ? (hash.startsWith("#") ? hash : `#${hash}`) : "";
      const nextUrl = `${path}${normalizedHash}`;

      if (window.location.pathname !== path || window.location.hash !== normalizedHash) {
        window.history.pushState({}, "", nextUrl);
      }

      if (path !== currentPath) {
        setCurrentPath(path);
      }

      if (path === "/login") {
        setPendingHash(null);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (normalizedHash) {
        if (currentPath === "/") {
          const el = document.getElementById(normalizedHash.slice(1));
          if (el) {
            el.scrollIntoView({ behavior: "smooth" });
          }
        } else {
          setPendingHash(normalizedHash);
        }
      } else {
        setPendingHash(null);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [currentPath]
  );

  const handleAuthSuccess = useCallback((token: string, user: MemberUser) => {
    setAuthToken(token);
    setAuthUser(user);
  }, []);

  const handleSignOut = useCallback(() => {
    setAuthToken(null);
    setAuthUser(null);
  }, []);

  return (
    <div
      id="app-root"
      className="min-h-screen bg-[#090A0B] font-sans text-slate-100 overflow-x-hidden antialiased selection:bg-[#CCFF00] selection:text-[#090A0B]"
    >
      {/* Fixed Header Navbar */}
      <Navbar
        currentPath={currentPath}
        onNavigate={handleNavigate}
        authUser={authUser}
      />

      {currentPath === "/login" ? (
        <main id="main-content" className="relative">
          <LoginPage
            onNavigate={handleNavigate}
            authUser={authUser}
            onAuthSuccess={handleAuthSuccess}
            onSignOut={handleSignOut}
          />
        </main>
      ) : (
        <>
          {/* Core Landing Sections Stack */}
          <main id="main-content" className="relative">
            <HeroSection />
            <StatsBar />
            <FeaturesSection />
            <MarqueeStrip />
            <MembershipSection authUser={authUser} />
            <GallerySection />
            <TrainersSection authUser={authUser} />
            <TestimonialCarousel />
            <CtaBanner />
          </main>

          {/* Structural Footer */}
          <Footer />
        </>
      )}
    </div>
  );
}


