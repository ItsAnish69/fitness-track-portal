import React from "react";

export const MarqueeStrip: React.FC = () => {
  const images = [
    "https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?w=600",
    "https://images.pexels.com/photos/703016/pexels-photo-703016.jpeg?w=600",
    "https://images.pexels.com/photos/2261485/pexels-photo-2261485.jpeg?w=600",
    "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?w=600",
    "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?w=600",
    "https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?w=600",
    "https://images.pexels.com/photos/2827392/pexels-photo-2827392.jpeg?w=600",
    "https://images.pexels.com/photos/4164761/pexels-photo-4164761.jpeg?w=600",
  ];

  // Duplicate for a completely seamless continuous infinite scroll loop
  const duplicatedImages = [...images, ...images];

  return (
    <div id="marquee-section" className="overflow-hidden py-6 sm:py-10 bg-[#090A0B] select-none relative w-full">
      {/* Decorative gradients on left and right for fade out visual effects */}
      <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-24 md:w-40 bg-gradient-to-r from-[#090A0B] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-24 md:w-40 bg-gradient-to-l from-[#090A0B] to-transparent z-10 pointer-events-none" />

      {/* Marquee track wrapper */}
      <div className="flex w-max">
        <div id="marquee-track" className="flex animate-marquee-right">
          {duplicatedImages.map((src, idx) => (
            <div
              key={idx}
              className="h-[180px] sm:h-[240px] md:h-[320px] w-[240px] sm:w-[320px] md:w-[440px] px-1.5 sm:px-2 flex-shrink-0"
            >
              <img
                className="h-full w-full object-cover rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] border border-white/5 hover:border-[#CCFF00]/30 transition-colors duration-300"
                src={src}
                alt={`Gym view ${idx + 1}`}
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
