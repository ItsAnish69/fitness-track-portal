import React, { useState } from "react";
import { Dumbbell, Users, Clock, Zap, MapPin, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

export const FeaturesSection: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const features = [
    {
      id: "feat-hours",
      icon: Clock,
      title: "Open 24/7 Access",
      description: "Train absolutely whenever fits your active life — early mornings, late nights, or peaceful weekends without limits.",
      x: 50,
      y: 17,
      textPosition: "top",
    },
    {
      id: "feat-classes",
      icon: Zap,
      title: "Dynamic Group Classes",
      description: "High-energy classes led by fully certified training instructors, composed to fit right into your active schedule.",
      x: 78,
      y: 29,
      textPosition: "right",
    },
    {
      id: "feat-trainers",
      icon: ShieldCheck,
      title: "Expert Coaching",
      description: "Personalized guidance from actual elite professional trainers who deeply care about pushing and monitoring your daily growth.",
      x: 78,
      y: 69,
      textPosition: "right",
    },
    {
      id: "feat-judgment",
      icon: Users,
      title: "Judgment Free Zone®",
      description: "A welcoming, warm space built specifically for all fitness levels, backgrounds, and personal milestones.",
      x: 50,
      y: 87,
      textPosition: "bottom",
    },
    {
      id: "feat-locations",
      icon: MapPin,
      title: "2,400+ Global Clubs",
      description: "One single active membership grants premium access to high-end affiliate clubs across the entire country.",
      x: 22,
      y: 69,
      textPosition: "left",
    },
    {
      id: "feat-equipment",
      icon: Dumbbell,
      title: "State-of-the-Art Equipment",
      description: "Hundreds of cardio and strength machines, updated every single season to ensure absolute safety and flawless function.",
      x: 22,
      y: 29,
      textPosition: "left",
    },
  ];

  return (
    <section id="features" className="bg-[#090A0B] py-16 sm:py-20 md:py-28 px-4 sm:px-6 relative overflow-hidden border-b border-white/5">
      
      {/* Background Subtle Yellow Accent Ambient Blur */}
      <div className="absolute top-[30%] left-[10%] w-[350px] h-[350px] bg-[#CCFF00]/3 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] right-[5%] w-[450px] h-[450px] bg-[#CCFF00]/2 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-0 sm:px-4 md:px-8 lg:px-12 xl:px-20 relative z-10 w-full">
        
        {/* Section Header styled specifically after high-end brand layout */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 sm:mb-24 md:mb-32 lg:mb-[140px] xl:mb-[160px] px-4">
          <motion.span 
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-montserrat text-[10px] font-bold tracking-[0.25em] text-[#CCFF00] bg-[#CCFF00]/10 border border-[#CCFF00]/20 px-4 py-1.5 rounded-full uppercase mb-5"
          >
            Features
          </motion.span>
          
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-montserrat text-[28px] sm:text-[38px] md:text-[46px] lg:text-[52px] text-white leading-tight font-black tracking-tight uppercase"
          >
            A comprehensive overview <br className="hidden sm:inline" /> of <span className="text-[#CCFF00]">our features</span>
          </motion.h2>
        </div>

        {/* ========================================== */}
        {/* DESKTOP HEXAGON RADIAL VIEW (lg and above) */}
        {/* ========================================== */}
        <div className="hidden lg:block relative w-full h-[580px] xl:h-[620px] mt-[40px] xl:mt-[64px] mb-6">
          
          {/* SVG Dotted Line Connectors */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" viewBox="0 0 100 100" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            {features.map((feat, index) => {
              const active = hoveredIndex === index;
              return (
                <line
                  key={feat.id}
                  x1={feat.x}
                  y1={feat.y}
                  x2={50}
                  y2={49}
                  stroke={active ? "#CCFF00" : "rgba(255, 255, 255, 0.55)"}
                  strokeWidth={active ? 0.52 : 0.34}
                  strokeDasharray="0.9 0.9"
                  strokeLinecap="round"
                  className="animate-dash-flow transition-colors duration-300"
                />
              );
            })}
          </svg>

          {/* Central Circular Image Holder */}
          <div 
            className="absolute left-1/2 top-[49%] -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-44 h-44 xl:w-52 xl:h-52 rounded-full p-2 bg-[#090A0B] border-[4px] border-white/5 shadow-[0_0_50px_rgba(0,0,0,0.8)] group"
            >
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#CCFF00]/65 animate-[spin_28s_linear_infinite]" />
              <div className="w-full h-full rounded-full overflow-hidden relative z-10 border-4 border-[#CCFF00]">
                <img 
                  src="https://i.pinimg.com/736x/11/61/e6/1161e679d0057522d3eb884bd629aa99.jpg" 
                  alt="Elite Fitness Training Frame"
                  className="w-full h-full object-cover object-center filter grayscale group-hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>

          {/* Feature Highlight Containers */}
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            const isHovered = hoveredIndex === index;

            return (
              <div
                key={feature.id}
                style={{ left: `${feature.x}%`, top: `${feature.y}%` }}
                className="absolute w-0 h-0 z-30 group cursor-pointer"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Rounded Icon absolute centered on (x, y) */}
                <div 
                  className={`w-11 h-11 xl:w-12 xl:h-12 rounded-full flex items-center justify-center absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-300 border z-20 ${
                    isHovered 
                      ? "bg-[#CCFF00] text-[#090A0B] border-[#CCFF00] scale-110 shadow-[0_0_20px_rgba(204,255,0,0.4)]" 
                      : "bg-[#111] text-white border-white/10"
                  }`}
                >
                  <IconComponent size={18} />
                </div>

                {/* Text block positioned based on textPosition direction */}
                <div 
                  className={`absolute w-[210px] xl:w-[260px] 2xl:w-[280px] pointer-events-none transition-all duration-300 ${
                    feature.textPosition === "top"
                      ? "bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-center pb-1"
                      : feature.textPosition === "bottom"
                        ? "top-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-center pt-1"
                        : feature.textPosition === "right"
                          ? "left-7 xl:left-8 top-1/2 -translate-y-1/2 flex flex-col items-start text-left pl-1"
                          : "right-7 xl:right-8 top-1/2 -translate-y-1/2 flex flex-col items-end text-right pr-1"
                  }`}
                >
                  {/* Feature Title */}
                  <h3 
                    className={`font-montserrat text-[15px] xl:text-[18px] 2xl:text-[20px] font-extrabold uppercase tracking-wider mb-1 transition-colors duration-300 ${
                      isHovered ? "text-[#CCFF00]" : "text-white"
                    }`}
                  >
                    {feature.title}
                  </h3>

                  {/* Feature Description */}
                  <p 
                    className={`font-opensans text-[13px] xl:text-[15px] 2xl:text-[16px] leading-relaxed transition-colors duration-300 ${
                      isHovered ? "text-gray-100" : "text-gray-400"
                    }`}
                  >
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* ========================================== */}
        {/* MOBILE GRID VIEW (Medium and below screens) */}
        {/* ========================================== */}
        <div className="lg:hidden flex flex-col gap-10 mt-8 px-2 sm:px-4">
          {/* Central image at top */}
          <div className="flex justify-center mb-4">
            <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full p-1 bg-[#111] border-2 border-white/10 shadow-[0_10px_35px_rgba(0,0,0,0.5)]">
              <div className="w-full h-full rounded-full overflow-hidden border-2 border-[#CCFF00]">
                <img 
                  src="https://i.pinimg.com/736x/11/61/e6/1161e679d0057522d3eb884bd629aa99.jpg" 
                  alt="Elite Fitness Training Frame"
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 md:gap-8">
            {features.map((feature, i) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  viewport={{ once: true }}
                  className="flex flex-col items-center text-center p-5 sm:p-6 bg-white/[0.02] border border-white/5 rounded-2xl group hover:border-[#CCFF00]/25 transition-all duration-300"
                >
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#111] border border-white/10 text-[#CCFF00] flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-[#CCFF00] group-hover:text-[#090A0B] transition-colors duration-300">
                    <IconComponent size={20} />
                  </div>
                  <h3 className="font-montserrat text-[17px] sm:text-[19px] md:text-[21px] font-bold uppercase tracking-wider text-white mb-2 group-hover:text-[#CCFF00] transition-colors">
                    {feature.title}
                  </h3>
                  <p className="font-opensans text-xs sm:text-sm md:text-[15px] text-gray-400 leading-relaxed max-w-[320px]">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
