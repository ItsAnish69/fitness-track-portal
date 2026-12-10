import React, { useRef } from "react";
import { useInViewAnimation } from "../hooks/useInViewAnimation";
import { useCountUp } from "../hooks/useCountUp";
import { motion } from "motion/react";

export const StatsBar: React.FC = () => {
  // Use our real hook to check when the stats bar intersects
  const { ref, isInView } = useInViewAnimation<HTMLDivElement>();

  // Count ups driven by the intersection state
  const membersCount = useCountUp(18, 1500, isInView);
  const locationsCount = useCountUp(2400, 1500, isInView);
  const yearsCount = useCountUp(30, 1500, isInView);

  const stats = [
    {
      id: "stat-members",
      value: membersCount,
      suffix: "M+",
      label: "Active members worldwide",
    },
    {
      id: "stat-locations",
      value: locationsCount,
      suffix: "+",
      label: "Clubs across the globe",
      formatWithComma: true,
    },
    {
      id: "stat-[#years]",
      value: yearsCount,
      suffix: "+",
      label: "Years of excellence",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <div id="stats-wrapper" className="bg-[#090A0B] border-t border-b border-white/5 py-10 sm:py-12 md:py-16">
      <motion.div
        ref={ref}
        id="stats-bar"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-white/10"
      >
        {stats.map((stat, i) => {
          const displayValue = stat.formatWithComma
            ? stat.value.toLocaleString()
            : stat.value;

          return (
            <motion.div
              id={stat.id}
              key={stat.id}
              variants={itemVariants}
              className="py-5 sm:py-6 md:py-4 flex flex-col items-center justify-center text-center first:pt-0 last:pb-0 md:first:pt-4 md:last:pb-4 transition-transform hover:scale-[1.03] duration-300"
            >
              <div className="font-oswald text-[40px] sm:text-[48px] md:text-[56px] font-bold text-[#CCFF00] leading-none select-none tracking-tight uppercase">
                {displayValue}
                {stat.suffix}
              </div>
              <div className="font-opensans text-xs text-[#888888] font-medium tracking-wider uppercase mt-2 max-w-[200px] mx-auto">
                {stat.label}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};
