import React from "react";
import { Button } from "./Button";
import { ArrowUpRight, Star } from "lucide-react";
import { motion } from "motion/react";

export const HeroSection: React.FC = () => {
  const avatars = [
    "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=80",
    "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?w=80",
    "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?w=80",
    "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?w=80",
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const rightCardVariants = {
    hidden: { opacity: 0, scale: 0.95, x: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: {
        duration: 0.9,
        ease: [0.16, 1, 0.3, 1],
        delay: 0.4,
      },
    },
  };

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen lg:h-screen lg:min-h-[720px] xl:min-h-[780px] flex items-center justify-center bg-[#090A0B] overflow-hidden"
    >
      {/* Background Hero Image - Full Width & h-screen */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <img
          src="https://i.pinimg.com/736x/cb/b2/6a/cbb26a4adf8da5ebcffcda13d432eb63.jpg"
          alt="Athlete Training Background"
          className="w-full h-full object-cover object-center block"
          referrerPolicy="no-referrer"
        />
        {/* Extreme High-Contrast Dark Gradient Overlays */}
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 bg-[#090A0B]/20 backdrop-blur-[0.5px]" />
        
        {/* Horizontal Gradient Shield for Text Legibility */}
        <div className="absolute inset-y-0 left-0 w-full md:w-[70%] bg-gradient-to-r from-[#090A0B]/85 via-[#090A0B]/50 to-transparent" />
        {/* Bottom Fade to blend seamlessly with the stats bar below */}
        <div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-[#090A0B] to-transparent" />
 
        {/* Dynamic Yellow Theme Highlight glow in the top-right and left center */}
        <div className="absolute top-[30%] right-[15%] w-[400px] h-[400px] bg-[#CCFF00]/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute -left-[5%] top-[50%] w-[350px] h-[350px] bg-[#CCFF00]/5 blur-[100px] rounded-full pointer-events-none" />
      </div>

      {/* Main Content Area */}
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24 relative z-10 pt-28 pb-16 sm:pb-20 lg:py-0">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          
          {/* LEFT-SIDE CONTENT PANEL (Width 8 spans for better breathing space) */}
          <motion.div
            className="lg:col-span-8 flex flex-col items-start text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Header Title with Custom Visual Inline-Pill exactly like reference image */}
            <motion.h1
              id="hero-main-title"
              variants={itemVariants}
              className="font-montserrat text-[#FFFFFF] text-[32px] sm:text-[46px] md:text-[60px] lg:text-[70px] xl:text-[76px] font-black uppercase leading-[1.05] tracking-tight text-left select-none mb-5 sm:mb-6"
            >
              UNLEASH THE <span className="text-[#CCFF00]">STRONGEST</span> <br />
              VERSION OF YOU
            </motion.h1>

            {/* Structured Subheading Description */}
            <motion.p
              id="hero-subtitle"
              variants={itemVariants}
              className="font-opensans text-sm sm:text-base md:text-lg text-gray-300 leading-relaxed max-w-[560px] mb-6 sm:mb-8"
            >
              Whether you're just starting or pushing limits, we've got the space, coaches, and uncompromised level of energy to power your fitness journey.
            </motion.p>

            {/* Custom Interactive Action Triggers Row */}
            <motion.div
              id="hero-cta-group"
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 w-full sm:w-auto"
            >
              <Button
                id="hero-cta-primary"
                variant="primary"
                onClick={() => handleScrollToSection("pricing")}
                className="px-8 py-3.5 sm:py-4 bg-gradient-to-r from-[#CCFF00] to-[#B8E600] text-black font-bold text-xs sm:text-sm tracking-wide uppercase transition-all duration-300 shadow-[0_8px_30px_rgba(204,255,0,0.25)] hover:shadow-[0_12px_40px_rgba(204,255,0,0.4)] text-center justify-center"
              >
                Start Your Journey
              </Button>
 
              {/* Advanced up-right arrow button from reference layout */}
              <button
                id="hero-cta-secondary"
                onClick={() => handleScrollToSection("pricing")}
                className="flex items-center justify-center sm:justify-start gap-3 text-white hover:text-[#CCFF00] font-montserrat text-xs font-black uppercase tracking-widest transition-all duration-300 group py-2"
              >
                <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#CCFF00] text-black flex items-center justify-center transition-all duration-300 group-hover:bg-white group-hover:scale-105 shadow-[0_4px_15px_rgba(204,255,0,0.15)] shrink-0">
                  <ArrowUpRight size={18} className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                </span>
                <span>Explore Memberships</span>
              </button>
            </motion.div>

            {/* Multi-avatar feedback ratings strip matching bottom-left reference block */}
            <motion.div
              id="hero-testimonials-badge"
              variants={itemVariants}
              className="flex items-center gap-3 sm:gap-4 mt-8 sm:mt-12 bg-white/[0.02] border border-white/5 p-2.5 sm:p-3 rounded-2xl backdrop-blur-sm shadow-[0_10px_35px_rgba(0,0,0,0.2)] max-w-full"
            >
              <div className="flex -space-x-3.5 shrink-0">
                {avatars.map((url, i) => (
                  <img
                    key={i}
                    className="h-7 w-7 sm:h-8 sm:w-8 rounded-full border-2 border-[#090A0B] object-cover shadow-sm bg-gray-800"
                    src={url}
                    alt="Active gym member"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <div className="flex flex-col text-left min-w-0">
                <span className="font-montserrat font-extrabold text-[11px] sm:text-[12px] uppercase tracking-wide text-white truncate">12k+ Global Reviews</span>
                <div className="flex items-center gap-0.5 mt-0.5">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} size={11} className="fill-[#CCFF00] text-[#CCFF00] shrink-0" />
                  ))}
                  <span className="font-opensans text-[10px] text-gray-400 font-bold ml-1">5.0 Out of 5</span>
                </div>
              </div>
            </motion.div>

          </motion.div>

        </div>

        {/* RIGHT-SIDE FLOATING PREMIUM GLASS CARD (Smaller & positioned in bottom right) */}
        <div className="mt-8 lg:mt-0 flex justify-center lg:block lg:absolute lg:bottom-10 xl:bottom-14 lg:right-6 xl:right-16 2xl:right-24 z-20 w-full lg:w-fit">
          <motion.div
            id="hero-premium-stat-card"
            variants={rightCardVariants}
            initial="hidden"
            animate="visible"
            className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[20px] p-5 sm:p-5.5 max-w-full sm:max-w-[340px] md:max-w-[360px] w-full shadow-[0_20px_45px_rgba(0,0,0,0.5)] relative overflow-hidden group hover:border-[#CCFF00]/25 transition-all duration-300"
          >
            {/* Internal glow dot */}
            <div className="absolute -top-12 -right-12 w-24 h-24 bg-[#CCFF00]/10 blur-2xl rounded-full pointer-events-none group-hover:bg-[#CCFF00]/15" />
            
            <div className="flex items-baseline gap-2 mb-1.5">
              <span className="font-montserrat font-black text-3xl sm:text-4xl text-white tracking-tighter leading-none">200K+</span>
              <span className="text-white/40 font-bold text-[10px] uppercase tracking-widest font-montserrat">Gym Hours</span>
            </div>
            
            <h4 className="font-montserrat text-xs md:text-sm font-bold uppercase tracking-wide text-white mb-2">
              Workouts that deliver real results.
            </h4>

            <p className="font-opensans text-[12px] text-gray-300 leading-relaxed">
              Commit to a premium uncompromised routines inside our custom-guided, state-of-the-art zones with guaranteed success.
            </p>

            {/* Bottom detailed badge bar */}
            <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between">
              <div className="flex -space-x-1.5">
                <img className="w-6 h-6 rounded-full border border-[#090A0B] object-cover bg-gray-800" src="https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?w=50" alt="Active" />
                <img className="w-6 h-6 rounded-full border border-[#090A0B] object-cover bg-gray-800" src="https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?w=50" alt="Active" />
                <img className="w-6 h-6 rounded-full border border-[#090A0B] object-cover bg-gray-800" src="https://images.pexels.com/photos/4164761/pexels-photo-4164761.jpeg?w=50" alt="Active" />
              </div>

              {/* Rotating abstract clean grid emblem shape matching the reference box */}
              <div className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#CCFF00] group-hover:bg-[#CCFF00] group-hover:text-black transition-all duration-300">
                <svg className="w-3.5 h-3.5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};
