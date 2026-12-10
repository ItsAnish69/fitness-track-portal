import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "./Button";
import { motion, AnimatePresence } from "motion/react";
import type { MemberUser } from "../lib/api";

interface NavbarProps {
  currentPath: "/" | "/login";
  onNavigate: (path: "/" | "/login", hash?: string) => void;
  authUser?: MemberUser | null;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate, authUser }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Gallery", href: "#gallery" },
    { label: "Members", href: "#members" },
    { label: "Reviews", href: "#reviews" },
  ];

  const loginLabel = authUser ? authUser.name.split(" ")[0] : "Log In";

  const handleSectionClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    onNavigate("/", href);
  };

  const handleLoginClick = () => {
    setIsOpen(false);
    onNavigate("/login");
  };

  const handleJoinClick = () => {
    setIsOpen(false);
    onNavigate("/", "#pricing");
  };

  return (
    <nav id="navbar-root" className="fixed top-0 left-0 right-0 z-50 bg-[#090A0B]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24 py-3.5 sm:py-4 flex items-center justify-between gap-4">
        {/* Left Side: Logo */}
        <a
          id="nav-logo"
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setIsOpen(false);
            onNavigate("/");
          }}
          className="inline-flex items-center gap-2 select-none group whitespace-nowrap shrink-0"
        >
          <span className="font-montserrat text-white text-[18px] sm:text-[20px] font-bold tracking-tight">
            Planet <span className="text-[#CCFF00]">Fitness</span>
          </span>
        </a>

        {/* Center: Desktop Nav Links */}
        <div id="desktop-nav-links" className="hidden md:flex items-center gap-5 lg:gap-8">
          {navLinks.map((link, idx) => (
            <a
              id={`desktop-link-${idx}`}
              key={link.href}
              href={link.href}
              onClick={(e) => handleSectionClick(e, link.href)}
              className="font-opensans text-xs lg:text-sm text-[#888888] hover:text-white transition-colors py-1 whitespace-nowrap shrink-0 relative before:absolute before:bottom-0 before:left-0 before:w-full before:h-0.5 before:bg-[#CCFF00] before:origin-right before:scale-x-0 hover:before:origin-left hover:before:scale-x-100 before:transition-transform before:duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right: CTA Buttons */}
        <div id="desktop-nav-ctas" className="hidden md:flex items-center gap-2 lg:gap-3 shrink-0">
          <button
            id="nav-login-btn"
            type="button"
            onClick={handleLoginClick}
            className={`font-opensans text-xs lg:text-sm font-medium transition-colors px-3 lg:px-4 py-2 cursor-pointer whitespace-nowrap shrink-0 ${
              currentPath === "/login" || authUser
                ? "text-[#CCFF00]"
                : "text-white hover:text-[#CCFF00]"
            }`}
          >
            {loginLabel}
          </button>
          <Button
            id="nav-join-btn"
            variant="primary"
            className="font-montserrat text-xs lg:text-sm px-5 lg:px-7 py-2.5 lg:py-3 whitespace-nowrap shrink-0"
            onClick={handleJoinClick}
          >
            Join Now
          </Button>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center">
          <button
            id="mobile-drawer-toggle"
            type="button"
            onClick={toggleMenu}
            className="text-white hover:text-[#CCFF00] p-2 rounded-lg bg-white/5 border border-white/10"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Slide Down */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden border-b border-white/10 bg-[#090A0B]/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                {navLinks.map((link, idx) => (
                  <a
                    id={`mobile-link-${idx}`}
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleSectionClick(e, link.href)}
                    className="font-opensans text-base text-[#888888] hover:text-[#CCFF00] transition-colors py-2 border-b border-white/5"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="flex flex-col gap-4 pt-4">
                <button
                  id="mobile-login-btn"
                  type="button"
                  onClick={handleLoginClick}
                  className={`font-opensans text-sm font-medium transition-colors border rounded-full py-3.5 cursor-pointer ${
                    currentPath === "/login" || authUser
                      ? "text-[#CCFF00] border-[#CCFF00]/40"
                      : "text-white hover:text-[#CCFF00] border-white/10"
                  }`}
                >
                  {loginLabel}
                </button>
                <Button
                  id="mobile-join-btn"
                  variant="primary"
                  className="w-full text-center font-montserrat"
                  onClick={handleJoinClick}
                >
                  Join Now
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};


