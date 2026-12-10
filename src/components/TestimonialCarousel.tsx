import React from "react";
import { Star } from "lucide-react";
import { motion } from "motion/react";

interface Testimonial {
  name: string;
  role: string;
  quote: string;
  avatarUrl: string;
}

export const TestimonialCarousel: React.FC = () => {
  const row1: Testimonial[] = [
    {
      name: "Sarah Thompson",
      role: "Project Manager",
      quote: "This training facility has transformed the way I manage my daily workouts. It's premium, fast, state-of-the-art, and incredibly clean!",
      avatarUrl: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=80",
    },
    {
      name: "Michael Chen",
      role: "Software Developer",
      quote: "I was skeptical at first, but this community saved me hours of planning. The customized training plans are an absolute game-changer.",
      avatarUrl: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?w=80",
    },
    {
      name: "Emily Rodriguez",
      role: "Data Analyst",
      quote: "The ability of coaches to provide insights on posture and intensity is unmatched. It's like having a premium personal trainer 24/7.",
      avatarUrl: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?w=80",
    },
    {
      name: "David Patel",
      role: "IT Consultant",
      quote: "Best membership investment I've made in years. The black card VIP recovery lounge is second to none.",
      avatarUrl: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?w=80",
    },
  ];

  const row2: Testimonial[] = [
    {
      name: "Jessica Vance",
      role: "Business Owner",
      quote: "I love how the staff listens to our needs. The dynamic HIIT classes have integrated seamlessly into my active life from day one.",
      avatarUrl: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?w=80",
    },
    {
      name: "Olivia Harper",
      role: "Marketing Specialist",
      quote: "This program has boosted my stamina and focus tenfold. The heart-rate active coaching zones are spot-on and so helpful!",
      avatarUrl: "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?w=80",
    },
    {
      name: "James Carter",
      role: "Operations Manager",
      quote: "The coaching support and strength zone are phenomenal. The app makes reserving zones so simple and delivers real results.",
      avatarUrl: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?w=80",
    },
    {
      name: "William Brooks",
      role: "Creative Director",
      quote: "Whether you're just starting or pushing limits, they've got the space, coaches, and uncompromised level of real-time support.",
      avatarUrl: "https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?w=80",
    },
  ];

  // Double the rows for smooth seamless scrolling loop
  const duplicatedRow1 = [...row1, ...row1, ...row1];
  const duplicatedRow2 = [...row2, ...row2, ...row2];

  return (
    <section id="reviews" className="bg-[#090A0B] py-16 sm:py-20 md:py-24 px-4 sm:px-6 relative overflow-hidden">
      
      {/* Background radial highlight - voltage lime */}
      <div 
        id="reviews-ambient-glow"
        className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-[#CCFF00]/5 blur-[120px] rounded-full pointer-events-none"
      />
      <div 
        id="reviews-top-glow"
        className="absolute top-[-5%] left-[10%] w-[400px] h-[300px] bg-[#CCFF00]/3 blur-[100px] rounded-full pointer-events-none"
      />

      <div className="max-w-[1440px] mx-auto px-0 sm:px-4 md:px-8 lg:px-12 xl:px-20 relative z-10 mb-12 sm:mb-16">
        {/* Header Block matching the Starvy style */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center justify-center text-center max-w-2xl mx-auto px-4"
        >
          <span className="font-opensans text-[11px] font-bold tracking-[0.25em] text-[#090A0B] bg-[#CCFF00] px-4 py-1.5 rounded-full uppercase mb-4 shadow-sm">
            TESTIMONIALS
          </span>
          <h2 className="font-montserrat text-[28px] sm:text-[38px] md:text-[52px] text-white leading-tight font-black tracking-tight mb-3 sm:mb-4 uppercase">
            Loved By Our Members
          </h2>
          <p className="font-opensans text-xs sm:text-sm md:text-base text-gray-400">
            Join thousands of active individuals who have already streamlined their fitness journey with our expert guidance.
          </p>
        </motion.div>
      </div>

      {/* Testimonials Rows Wrapper */}
      <div className="relative flex flex-col gap-4 sm:gap-6 overflow-hidden py-2 sm:py-4">
        
        {/* Row 1 - Direct flow (scroll left) */}
        <div className="flex w-max gap-4 sm:gap-6 animate-marquee-left hover:[animation-play-state:paused] cursor-grab active:cursor-grabbing">
          {duplicatedRow1.map((item, idx) => (
            <motion.div
              id={`review-card-r1-${idx}`}
              key={`r1-${idx}`}
              whileHover={{ y: -6, borderColor: "rgba(204, 255, 0, 0.4)" }}
              className="w-[270px] xs:w-[300px] sm:w-[350px] flex-shrink-0 bg-[#121212] border border-white/5 rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 shadow-[0_10px_35px_rgba(0,0,0,0.4)]"
            >
              <div>
                {/* 5-star rating bar */}
                <div className="flex items-center gap-0.5 mb-3 sm:mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} className="fill-[#CCFF00] text-[#CCFF00]" />
                  ))}
                </div>
                <p className="font-opensans text-xs sm:text-[14px] text-gray-300 leading-relaxed mb-5 sm:mb-6">
                  "{item.quote}"
                </p>
              </div>

              {/* Profile Block */}
              <div className="flex items-center gap-3 pt-3.5 sm:pt-4 border-t border-white/5 mt-auto">
                <img
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover border border-[#CCFF00]/30 shadow-md"
                  src={item.avatarUrl}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-montserrat font-bold text-xs sm:text-sm text-white">{item.name}</h4>
                  <p className="font-opensans text-[10px] sm:text-xs text-gray-500 mt-0.5">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Row 2 - Alternate flow (scroll right) */}
        <div className="flex w-max gap-4 sm:gap-6 animate-marquee-right hover:[animation-play-state:paused] cursor-grab active:cursor-grabbing">
          {duplicatedRow2.map((item, idx) => (
            <motion.div
              id={`review-card-r2-${idx}`}
              key={`r2-${idx}`}
              whileHover={{ y: -6, borderColor: "rgba(204, 255, 0, 0.4)" }}
              className="w-[270px] xs:w-[300px] sm:w-[350px] flex-shrink-0 bg-[#121212] border border-white/5 rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 shadow-[0_10px_35px_rgba(0,0,0,0.4)]"
            >
              <div>
                {/* 5-star rating bar */}
                <div className="flex items-center gap-0.5 mb-3 sm:mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} className="fill-[#CCFF00] text-[#CCFF00]" />
                  ))}
                </div>
                <p className="font-opensans text-xs sm:text-[14px] text-gray-300 leading-relaxed mb-5 sm:mb-6">
                  "{item.quote}"
                </p>
              </div>

              {/* Profile Block */}
              <div className="flex items-center gap-3 pt-3.5 sm:pt-4 border-t border-white/5 mt-auto">
                <img
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover border border-[#CCFF00]/30 shadow-md"
                  src={item.avatarUrl}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-montserrat font-bold text-xs sm:text-sm text-white">{item.name}</h4>
                  <p className="font-opensans text-[10px] sm:text-xs text-gray-500 mt-0.5">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

    </section>
  );
};
