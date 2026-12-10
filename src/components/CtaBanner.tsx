import React from "react";
import { Sparkles } from "lucide-react";
import { motion } from "motion/react";

export const CtaBanner: React.FC = () => {
  const handleScrollToPricing = () => {
    const el = document.getElementById("pricing");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="cta-enroll" className="bg-[#CCFF00] py-16 sm:py-20 md:py-28 px-4 sm:px-6 relative overflow-hidden select-none">
      {/* Decorative dynamic circles */}
      <div className="absolute top-1/2 left-[-10%] w-[400px] h-[400px] rounded-full border border-[#090A0B]/5 pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[300px] h-[300px] rounded-full border border-[#090A0B]/10 pointer-events-none" />

      {/* Main Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-[720px] mx-auto text-center relative z-10 px-4"
      >
        {/* Eyebrow Pill */}
        <div id="cta-badge" className="bg-[#090A0B]/10 border border-[#090A0B]/10 rounded-full px-4 py-1.5 text-xs font-montserrat font-bold tracking-[0.2em] uppercase text-[#090A0B] inline-flex items-center gap-2 mb-5 sm:mb-6">
          <Sparkles size={14} className="animate-spin" style={{ animationDuration: "3s" }} />
          <span>LIMITED TIME OFFER</span>
        </div>

        {/* Heading */}
        <h2 id="cta-heading" className="font-montserrat text-[28px] sm:text-[38px] md:text-[48px] lg:text-[52px] text-[#090A0B] leading-tight font-black tracking-tight mb-4 sm:mb-6 uppercase">
          First month free. <br />
          <span className="opacity-60">No commitment.</span>
        </h2>

        {/* Subtext */}
        <p id="cta-subtext" className="font-opensans text-xs sm:text-sm md:text-base text-[#090A0B]/75 leading-relaxed mt-4 sm:mt-6 max-w-[540px] mx-auto font-medium">
          Join today and get unrestricted access to all state-of-the-art equipment, group classes, and trainers — cancel anytime you prefer.
        </p>

        {/* Action Button */}
        <button
          id="btn-claim-promo"
          onClick={handleScrollToPricing}
          className="mt-6 sm:mt-8 bg-[#090A0B] text-[#CCFF00] font-montserrat text-xs sm:text-sm font-bold uppercase rounded-full px-8 sm:px-10 py-3.5 sm:py-4.5 tracking-wider shadow-[0_12px_32px_rgba(0,0,0,0.15)] hover:scale-[1.03] transition-all cursor-pointer active:scale-95 hover:shadow-[0_16px_40px_rgba(0,0,0,0.25)]"
        >
          Claim Free Month &rarr;
        </button>

        {/* Fine Print */}
        <div id="cta-fineprint" className="font-opensans text-[11px] sm:text-xs text-[#090A0B]/50 mt-4 sm:mt-5">
          *No credit card required upfront. Offer valid for new active members only.
        </div>
      </motion.div>
    </section>
  );
};
