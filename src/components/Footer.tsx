import React from "react";
import { Instagram, Twitter, Youtube, Facebook } from "lucide-react";
import { motion } from "motion/react";

export const Footer: React.FC = () => {
  const handleScrollToPricing = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById("pricing");
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const columns = [
    {
      title: "Pages",
      links: [
        { label: "Features", href: "#features" },
        { label: "About Marcus", href: "#members" },
        { label: "Testimonials", href: "#reviews" },
        { label: "Pricing Model", href: "#pricing" },
        { label: "Gallery & Space", href: "#gallery" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Classic Option", href: "#pricing" },
        { label: "Black Card VIP", href: "#pricing" },
        { label: "Annual Advantage", href: "#pricing" },
        { label: "Contact Support", href: "#" },
      ],
    },
    {
      title: "Social Media",
      links: [
        { label: "Instagram Feed", href: "#" },
        { label: "Twitter / X", href: "#" },
        { label: "Youtube Channel", href: "#" },
        { label: "Facebook Page", href: "#" },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <footer 
      id="main-footer" 
      className="bg-[#090A0B] border-t border-white/5 py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 lg:px-24 relative overflow-hidden"
    >
      {/* Repeating Grid/Checkered Overlay (fades out at bottom) */}
      <div 
        id="footer-grid-overlay"
        className="absolute top-0 inset-x-0 h-[400px] bg-[linear-gradient(to_right,rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"
        style={{
          maskImage: "radial-gradient(ellipse at top, black, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at top, black, transparent 75%)"
        }}
      />

      {/* Ambient Yellow/Gold Center Top Glow matching website theme */}
      <div 
        id="footer-glowing-aurora"
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#CCFF00]/5 blur-[100px] pointer-events-none rounded-full" 
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={containerVariants}
        className="max-w-[1200px] mx-auto relative z-10"
      >
        {/* --- Top Section: Centered CTA Block --- */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16 md:mb-24 px-4">

          {/* Heading */}
          <motion.h3 
            id="footer-cta-heading"
            variants={itemVariants}
            className="font-montserrat text-[28px] sm:text-[38px] md:text-[52px] font-black text-white tracking-tight leading-none max-w-[700px] mx-auto mb-4 sm:mb-6 uppercase"
          >
            Ready to Transform<br />Your Routine?
          </motion.h3>

          {/* Subtitle */}
          <motion.p 
            id="footer-cta-subheading"
            variants={itemVariants}
            className="font-opensans text-xs sm:text-sm md:text-base text-[#888888] leading-relaxed max-w-[540px] mx-auto mb-6 sm:mb-8"
          >
            Join thousands of active individuals who have already streamlined their training with our expert guidance and standard-setting zone.
          </motion.p>

          {/* Get Started Yellow Theme Button */}
          <motion.div variants={itemVariants}>
            <a
              id="footer-primary-cta"
              href="#pricing"
              onClick={handleScrollToPricing}
              className="inline-flex items-center gap-2 px-7 sm:px-8 py-3.5 sm:py-4 bg-gradient-to-r from-[#CCFF00] to-[#A3E600] text-black font-montserrat text-xs md:text-sm font-bold uppercase tracking-wider rounded-full shadow-[0_8px_25px_rgba(204,255,0,0.15)] hover:shadow-[0_12px_35px_rgba(204,255,0,0.3)] hover:scale-[1.03] active:scale-95 hover:brightness-110 transition-all duration-300"
            >
              <span>Get Started</span>
              <span className="text-base font-semibold">&rarr;</span>
            </a>
          </motion.div>

        </div>

        {/* --- Bottom Section: Layout Columns --- */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-6 border-t border-white/5 pt-12 sm:pt-16 relative z-10">
          
          {/* Column 1: Brand Info Block & Copyright (Span 5) */}
          <div className="md:col-span-5 flex flex-col justify-between items-start gap-6">
            <div>
              <a id="footer-brand-logo" href="#" className="inline-flex items-center gap-2 select-none group">
                <span className="font-montserrat text-white text-[18px] sm:text-[20px] font-black uppercase tracking-tight">
                  Planet <span className="text-[#CCFF00]">Fitness</span>
                </span>
              </a>
              <p className="font-opensans text-xs sm:text-sm text-[#888888] leading-relaxed mt-3 sm:mt-4 max-w-[320px]">
                A sleek, modern template designed to help emerging athletes and beginners create a premium, uncompromised active routine.
              </p>
            </div>

            {/* Signature Copyright Credits matching the reference style */}
            <div id="footer-signature-credits" className="font-opensans text-xs text-[#555555] mt-2 md:mt-10">
              ©Designed by Planet Fitness. Powered by AI Studio.
            </div>
          </div>

          {/* Columns 2, 3, 4: Dynamic Link Columns (Span 7 Total) */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8 md:pl-6">
            {columns.map((col, idx) => (
              <div key={idx} className="flex flex-col items-start">
                <h4 className="font-montserrat font-bold text-white text-xxs tracking-widest uppercase mb-4 sm:mb-6 opacity-45">
                  {col.title}
                </h4>
                <div className="flex flex-col gap-2.5 sm:gap-3">
                  {col.links.map((link, linkIdx) => (
                    <a
                      id={`footer-dynamic-link-${idx}-${linkIdx}`}
                      key={linkIdx}
                      href={link.href}
                      className="font-opensans text-xs sm:text-sm text-[#888888] hover:text-[#CCFF00] transition-colors duration-200 block py-0.5"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>

      </motion.div>
    </footer>
  );
};
