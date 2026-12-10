import React, { useState } from "react";
import { CheckCircle2, Sparkles, X, Check } from "lucide-react";
import { Button } from "./Button";
import { motion, AnimatePresence } from "motion/react";
import { createMembershipReservation } from "../lib/api";
import type { MemberUser } from "../lib/api";

interface MembershipSectionProps {
  authUser?: MemberUser | null;
}

export const MembershipSection: React.FC<MembershipSectionProps> = ({ authUser }) => {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [savedPlan, setSavedPlan] = useState<string | null>(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<"classic" | "black" | "vip" | null>(null);

  const openPlanModal = (planName: string) => {
    setSelectedPlan(planName);
    setSavedPlan(null);
    setFormError(null);
    setFullName(authUser?.name || "");
    setEmail(authUser?.email || "");
    setPhone("");
  };

  const closeModal = () => {
    setSelectedPlan(null);
    setSavedPlan(null);
    setFormError(null);
  };

  const handleConfirmPlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan) return;

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    if (trimmedName.length < 2) {
      setFormError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    setFormError(null);
    setIsSubmitting(true);
    try {
      await createMembershipReservation({
        planName: selectedPlan,
        fullName: trimmedName,
        email: trimmedEmail,
        phone: phone.trim(),
      });
      setSavedPlan(selectedPlan);
    } catch (err: unknown) {
      setFormError(
        err instanceof Error ? err.message : "Unable to save reservation right now."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const classicFeatures = [
    "Unlimited club access",
    "Free fitness training",
    "24/7 availability",
    "Locker room access",
  ];

  const blackCardFeatures = [
    "Everything in Classic",
    "Unlimited guest privileges",
    "Use of any Planet Fitness club",
    "Massage chairs & tanning",
    "Exclusive Black Card perks",
  ];

  const vipFeatures = [
    "All Black Card benefits",
    "Annual savings of $100+",
    "Priority booking for classes",
    "Free personal training session",
    "Exclusive member events",
  ];

  const isClassicHovered = hoveredCard === "classic";
  const isBlackHovered = hoveredCard === "black";
  const isVipHovered = hoveredCard === "vip";

  return (
    <section id="pricing" className="bg-[#090A0B] py-16 sm:py-20 md:py-24 px-4 sm:px-6 relative">
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#CCFF00]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-0 sm:px-4 md:px-8 lg:px-12 xl:px-20 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center max-w-xl mx-auto mb-12 sm:mb-16 px-4"
        >
          <span className="font-opensans text-xs font-semibold tracking-[0.2em] text-[#888888] uppercase mb-3 sm:mb-4">
            MEMBERSHIP PLANS
          </span>
          <h2 className="font-montserrat text-[28px] sm:text-[36px] md:text-[44px] text-white leading-tight font-extrabold uppercase">
            Simple pricing. <span className="text-[#CCFF00]">Serious</span> results.
          </h2>
        </motion.div>

        {/* Dynamic Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-6 lg:gap-8 xl:gap-10 items-stretch">
          
          {/* Card 1 — Classic */}
          <motion.div
            id="plan-classic"
            onMouseEnter={() => setHoveredCard("classic")}
            onMouseLeave={() => setHoveredCard(null)}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`rounded-[24px] sm:rounded-[32px] p-6 sm:p-7 lg:p-8 flex flex-col justify-between transition-all duration-300 border cursor-pointer ${
              isClassicHovered
                ? "bg-[#CCFF00] border-transparent shadow-[0_20px_50px_rgba(204,255,0,0.15)] -translate-y-2 lg:-translate-y-3"
                : "bg-[#111111] border-white/5"
            }`}
          >
            <div>
              <div className={`font-montserrat text-[18px] sm:text-[20px] font-bold mb-2 uppercase transition-colors duration-300 ${
                isClassicHovered ? "text-[#090A0B]" : "text-white"
              }`}>
                Classic
              </div>
              <div className="flex items-baseline mb-3 sm:mb-4">
                <span className={`font-oswald text-[44px] sm:text-[52px] font-bold leading-none transition-colors duration-300 ${
                  isClassicHovered ? "text-[#090A0B]" : "text-white"
                }`}>$10</span>
                <span className={`font-opensans text-base sm:text-lg ml-1 transition-colors duration-300 ${
                  isClassicHovered ? "text-[#090A0B]/60" : "text-[#888888]"
                }`}>/mo</span>
              </div>
              <p className={`font-opensans text-xs sm:text-sm mb-5 sm:mb-6 transition-colors duration-300 ${
                isClassicHovered ? "text-[#090A0B]/85" : "text-[#888888]"
              }`}>Perfect for beginners and casual gym-goers.</p>
              
              <div className={`border-t my-5 sm:my-6 transition-colors duration-300 ${
                isClassicHovered ? "border-[#090A0B]/10" : "border-white/5"
              }`} />

              <ul className="space-y-3.5 sm:space-y-4">
                {classicFeatures.map((feat, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className={`w-4.5 h-4.5 sm:w-5 sm:h-5 shrink-0 mt-0.5 transition-colors duration-300 ${
                      isClassicHovered ? "text-[#090A0B]" : "text-[#CCFF00]"
                    }`} />
                    <span className={`font-opensans text-xs sm:text-sm transition-colors duration-300 ${
                      isClassicHovered ? "text-[#090A0B] font-medium" : "text-[#E8E8E8]"
                    }`}>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              id="btn-classic-cta"
              type="button"
              onClick={() => openPlanModal("Classic Plan")}
              className={`w-full mt-6 sm:mt-8 rounded-full py-3.5 sm:py-4 font-montserrat font-bold text-xs sm:text-sm tracking-wide transition-all duration-300 cursor-pointer ${
                isClassicHovered
                  ? "bg-[#090A0B] text-[#CCFF00] shadow-[0_4px_16px_rgba(0,0,0,0.3)] scale-[1.02]"
                  : "bg-transparent text-white border border-white/20 hover:bg-white/5 hover:border-white/40"
              }`}
            >
              Get Started
            </button>
          </motion.div>

          {/* Card 2 — Black Card Plan (Highlighted Card) */}
          <motion.div
            id="plan-black-card"
            onMouseEnter={() => setHoveredCard("black")}
            onMouseLeave={() => setHoveredCard(null)}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`rounded-[24px] sm:rounded-[32px] p-6 sm:p-7 lg:p-8 relative flex flex-col justify-between transition-all duration-300 border cursor-pointer ${
              isBlackHovered
                ? "bg-[#CCFF00] border-transparent shadow-[0_20px_50px_rgba(204,255,0,0.15)] -translate-y-2 lg:-translate-y-3"
                : "bg-[#111111] border-white/5"
            }`}
          >
            <span className={`font-montserrat text-[10px] sm:text-xs font-bold px-2.5 sm:px-3 py-1 rounded-full absolute top-5 sm:top-6 right-5 sm:right-6 transition-all duration-300 ${
              isBlackHovered
                ? "bg-[#090A0B] text-[#CCFF00]"
                : "bg-[#CCFF00]/10 text-[#CCFF00] border border-[#CCFF00]/20"
            }`}>
              Best Value
            </span>

            <div>
              <div className={`font-montserrat text-[20px] sm:text-[22px] font-extrabold mb-2 mt-4 md:mt-2 uppercase transition-all duration-300 ${
                isBlackHovered ? "text-[#090A0B]" : "text-white"
              }`}>
                Black Card
              </div>
              <div className="flex items-baseline mb-3 sm:mb-4">
                <span className={`font-oswald text-[48px] sm:text-[56px] font-bold leading-none transition-all duration-300 ${
                  isBlackHovered ? "text-[#090A0B]" : "text-white"
                }`}>$25</span>
                <span className={`font-opensans text-base sm:text-lg ml-1 transition-all duration-300 ${
                  isBlackHovered ? "text-[#090A0B]/60" : "text-[#888888]"
                }`}>/mo</span>
              </div>
              <p className={`font-opensans text-xs sm:text-sm mb-5 sm:mb-6 transition-all duration-300 ${
                isBlackHovered ? "text-[#090A0B]/85" : "text-[#888888]"
              }`}>Unrestricted premium features for maximum fitness output.</p>
              
              <div className={`border-t my-5 sm:my-6 transition-all duration-300 ${
                isBlackHovered ? "border-[#090A0B]/10" : "border-white/5"
              }`} />

              <ul className="space-y-3.5 sm:space-y-4">
                {blackCardFeatures.map((feat, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className={`w-4.5 h-4.5 sm:w-5 sm:h-5 shrink-0 mt-0.5 transition-all duration-300 ${
                      isBlackHovered ? "text-[#090A0B]" : "text-[#CCFF00]"
                    }`} />
                    <span className={`font-opensans text-xs sm:text-sm transition-all duration-300 ${
                      isBlackHovered ? "text-[#090A0B] font-medium" : "text-[#E8E8E8]"
                    }`}>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              id="btn-black-card-cta"
              type="button"
              onClick={() => openPlanModal("Black Card Plan")}
              className={`w-full mt-6 sm:mt-8 rounded-full py-3.5 sm:py-4 font-montserrat font-bold text-xs sm:text-sm tracking-wide transition-all duration-300 cursor-pointer ${
                isBlackHovered
                  ? "bg-[#090A0B] text-[#CCFF00] shadow-[0_4px_16px_rgba(0,0,0,0.3)] scale-[1.02]"
                  : "bg-transparent text-white border border-white/20 hover:bg-white/5 hover:border-white/40"
              }`}
            >
              Get Black Card
            </button>
          </motion.div>

          {/* Card 3 — VIP Annual */}
          <motion.div
            id="plan-vip-annual"
            onMouseEnter={() => setHoveredCard("vip")}
            onMouseLeave={() => setHoveredCard(null)}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className={`rounded-[24px] sm:rounded-[32px] p-6 sm:p-7 lg:p-8 flex flex-col justify-between transition-all duration-300 border cursor-pointer ${
              isVipHovered
                ? "bg-[#CCFF00] border-transparent shadow-[0_20px_50px_rgba(204,255,0,0.15)] -translate-y-2 lg:-translate-y-3"
                : "bg-[#111111] border-white/5"
            }`}
          >
            <div>
              <div className={`font-montserrat text-[18px] sm:text-[20px] font-bold mb-2 uppercase transition-all duration-300 ${
                isVipHovered ? "text-[#090A0B]" : "text-white"
              }`}>
                VIP Annual
              </div>
              <div className="flex items-baseline mb-3 sm:mb-4">
                <span className={`font-oswald text-[44px] sm:text-[52px] font-bold leading-none transition-all duration-300 ${
                  isVipHovered ? "text-[#090A0B]" : "text-white"
                }`}>$199</span>
                <span className={`font-opensans text-base sm:text-lg ml-1 transition-all duration-300 ${
                  isVipHovered ? "text-[#090A0B]/60" : "text-[#888888]"
                }`}>/yr</span>
              </div>
              <p className={`font-opensans text-xs sm:text-sm mb-5 sm:mb-6 transition-all duration-300 ${
                isVipHovered ? "text-[#090A0B]/85" : "text-[#888888]"
              }`}>Best long-term value. Pay once, train all year.</p>
              
              <div className={`border-t my-5 sm:my-6 transition-all duration-300 ${
                isVipHovered ? "border-[#090A0B]/10" : "border-white/5"
              }`} />

              <ul className="space-y-3.5 sm:space-y-4">
                {vipFeatures.map((feat, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className={`w-4.5 h-4.5 sm:w-5 sm:h-5 shrink-0 mt-0.5 transition-all duration-300 ${
                      isVipHovered ? "text-[#090A0B]" : "text-[#CCFF00]"
                    }`} />
                    <span className={`font-opensans text-xs sm:text-sm transition-all duration-300 ${
                      isVipHovered ? "text-[#090A0B] font-medium" : "text-[#E8E8E8]"
                    }`}>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              id="btn-vip-annual-cta"
              type="button"
              onClick={() => openPlanModal("VIP Annual")}
              className={`w-full mt-6 sm:mt-8 rounded-full py-3.5 sm:py-4 font-montserrat font-bold text-xs sm:text-sm tracking-wide transition-all duration-300 cursor-pointer ${
                isVipHovered
                  ? "bg-[#090A0B] text-[#CCFF00] shadow-[0_4px_16px_rgba(0,0,0,0.3)] scale-[1.02]"
                  : "bg-transparent text-white border border-white/20 hover:bg-white/5 hover:border-white/40"
              }`}
            >
              Go Annual
            </button>
          </motion.div>

        </div>

      </div>

      {/* Membership Enrollment Modal */}
      <AnimatePresence>
        {selectedPlan && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#090A0B]/90 backdrop-blur-sm"
              onClick={closeModal}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#111111] border border-white/10 rounded-3xl p-6 sm:p-8 max-w-md w-full relative z-10 shadow-[0_24px_50px_rgba(0,0,0,0.5)]"
            >
              <button
                type="button"
                className="absolute top-4 right-4 text-[#888888] hover:text-white transition-colors cursor-pointer"
                onClick={closeModal}
              >
                <X size={20} />
              </button>

              {savedPlan ? (
                <div className="text-center">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#CCFF00] text-[#090A0B] flex items-center justify-center mx-auto mb-5 sm:mb-6 shadow-[0_0_20px_rgba(204,255,0,0.3)]">
                    <Check size={28} className="stroke-[3]" />
                  </div>

                  <h3 className="font-montserrat text-xl sm:text-2xl font-black text-white uppercase mb-2">
                    YOU&apos;RE IN!
                  </h3>
                  <p className="font-opensans text-xs sm:text-sm text-[#888888] mb-6">
                    Your <strong className="text-[#CCFF00]">{savedPlan}</strong> reservation has been saved for <span className="text-white">{email}</span>. Let&apos;s build your active lifestyle!
                  </p>

                  <div className="bg-white/5 border border-white/10 px-3 sm:px-4 py-2.5 sm:py-3 rounded-2xl mb-6 sm:mb-8 flex items-center justify-center gap-2">
                    <Sparkles size={16} className="text-[#CCFF00] shrink-0" />
                    <span className="font-opensans text-xs text-slate-100">No Judgments. Free Training, Always.</span>
                  </div>

                  <Button
                    id="modal-success-btn"
                    variant="primary"
                    className="w-full font-montserrat"
                    onClick={closeModal}
                  >
                    Let&apos;s Train Hard
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleConfirmPlan} className="text-left space-y-4">
                  <div>
                    <p className="font-montserrat text-[11px] font-bold uppercase tracking-[0.2em] text-[#CCFF00] mb-1">
                      Reserve Membership
                    </p>
                    <h3 className="font-montserrat text-xl sm:text-2xl font-black text-white uppercase">
                      {selectedPlan}
                    </h3>
                    <p className="font-opensans text-xs text-gray-400 mt-1">
                      Complete your details to lock in your membership pass.
                    </p>
                  </div>

                  {formError && (
                    <div
                      role="alert"
                      className="px-3.5 py-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300"
                    >
                      {formError}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="plan-full-name"
                      className="block font-montserrat text-[11px] font-bold uppercase tracking-wider text-gray-300 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="plan-full-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Alex Morgan"
                      className="w-full bg-[#090A0B] border border-white/10 focus:border-[#CCFF00] rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="plan-email"
                      className="block font-montserrat text-[11px] font-bold uppercase tracking-wider text-gray-300 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="plan-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@example.com"
                      className="w-full bg-[#090A0B] border border-white/10 focus:border-[#CCFF00] rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="plan-phone"
                      className="block font-montserrat text-[11px] font-bold uppercase tracking-wider text-gray-300 mb-1.5"
                    >
                      Phone Number (Optional)
                    </label>
                    <input
                      id="plan-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(555) 123-4567"
                      className="w-full bg-[#090A0B] border border-white/10 focus:border-[#CCFF00] rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none"
                    />
                  </div>

                  <Button
                    id="modal-confirm-plan-btn"
                    type="submit"
                    variant="primary"
                    disabled={isSubmitting}
                    className="w-full font-montserrat mt-2 disabled:opacity-70"
                  >
                    {isSubmitting ? "Saving..." : "Confirm Membership"}
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

