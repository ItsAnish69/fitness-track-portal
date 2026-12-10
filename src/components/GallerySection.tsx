import React, { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const GallerySection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const galleryItems = [
    { src: "https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?w=600", title: "Cardio Deck", tag: "Endurance" },
    { src: "https://images.pexels.com/photos/703016/pexels-photo-703016.jpeg?w=600", title: "Strength Hub", tag: "Power" },
    { src: "https://images.pexels.com/photos/2261485/pexels-photo-2261485.jpeg?w=600", title: "Dynamic Turf", tag: "Agility" },
    { src: "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?w=600", title: "Power Platform", tag: "Athletic" },
    { src: "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?w=600", title: "Free Weights", tag: "Precision" },
    { src: "https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?w=600", title: "Kettlebell Zone", tag: "Functional" },
    { src: "https://images.pexels.com/photos/2827392/pexels-photo-2827392.jpeg?w=600", title: "Modern Selectorized", tag: "Guidance" },
    { src: "https://images.pexels.com/photos/4164761/pexels-photo-4164761.jpeg?w=600", title: "Mind-Body Studio", tag: "Zen & Flexibility" },
    { src: "https://images.pexels.com/photos/4162491/pexels-photo-4162491.jpeg?w=600", title: "Cable Cross Training", tag: "Conditioning" },
    { src: "https://images.pexels.com/photos/3253501/pexels-photo-3253501.jpeg?w=600", title: "Treadmill Rows", tag: "VO2 Max" },
    { src: "https://images.pexels.com/photos/2204196/pexels-photo-2204196.jpeg?w=600", title: "Coaching Area", tag: "Transformation" },
    { src: "https://images.pexels.com/photos/1547248/pexels-photo-1547248.jpeg?w=600", title: "Black Card Lounge", tag: "Recovery" },
  ];

  const images = galleryItems.map(item => item.src);

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (activeIndex === null) return;
    setActiveIndex(activeIndex === 0 ? images.length - 1 : activeIndex - 1);
  };

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (activeIndex === null) return;
    setActiveIndex(activeIndex === images.length - 1 ? 0 : activeIndex + 1);
  };

  const handleClose = () => {
    setActiveIndex(null);
  };

  // Keyboard navigation for power users
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex]);

  return (
    <section id="gallery" className="bg-[#090A0B] py-16 sm:py-20 md:py-24 px-4 sm:px-6 relative border-t border-white/5">
      <div className="max-w-[1440px] mx-auto px-0 sm:px-4 md:px-8 lg:px-12 xl:px-20">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center max-w-xl mx-auto mb-12 sm:mb-16 px-4"
        >
          <span className="font-opensans text-xs font-semibold tracking-[0.2em] text-[#888888] uppercase mb-3 sm:mb-4">
            OUR SPACE
          </span>
          <h2 className="font-montserrat text-[28px] sm:text-[36px] md:text-[44px] text-white leading-tight font-extrabold uppercase">
            See the <span className="text-[#CCFF00]">vibe</span> for yourself.
          </h2>
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-1 xs:columns-2 md:columns-3 lg:columns-4 gap-4 mt-8 sm:mt-12">
          {galleryItems.map((item, idx) => (
            <motion.div
              id={`gallery-item-${idx}`}
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: (idx % 4) * 0.1 }}
              className="break-inside-avoid mb-4 rounded-xl overflow-hidden cursor-pointer group relative bg-[#111111] border border-white/5 hover:border-[#CCFF00]/40 transition-all duration-300 shadow-md hover:shadow-[0_12px_24px_rgba(204,255,0,0.05)]"
              onClick={() => setActiveIndex(idx)}
            >
              <img
                className="w-full h-auto object-cover transform group-hover:scale-[1.04] transition-transform duration-500 rounded-xl"
                src={item.src}
                alt={item.title}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#090A0B]/95 via-[#090A0B]/40 to-transparent py-4 sm:py-5 px-3 sm:px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end">
                <span className="text-[#CCFF00] font-montserrat text-[9px] font-extrabold uppercase tracking-widest mb-1">
                  {item.tag}
                </span>
                <h4 className="text-white font-montserrat text-xs md:text-sm font-bold uppercase tracking-tight">
                  {item.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            id="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-3 sm:p-6 cursor-default select-none"
            onClick={handleClose}
          >
            {/* Close Button top-right */}
            <button
              id="lightbox-close"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 hover:scale-105 active:scale-95 transition-all cursor-pointer z-50 border border-white/10"
              onClick={handleClose}
              aria-label="Close lightbox"
            >
              <X size={18} />
            </button>

            {/* Nav Left */}
            <button
              id="lightbox-prev"
              className="absolute left-2 sm:left-6 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 sm:bg-white/5 border border-white/10 text-white flex items-center justify-center hover:bg-white/10 hover:scale-105 active:scale-95 transition-all cursor-pointer z-50"
              onClick={handlePrev}
              aria-label="Previous image"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Click Protected Content Container */}
            <motion.div
              id="lightbox-content-wrapper"
              initial={{ scale: 0.9, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 15 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-xl sm:rounded-2xl border border-white/10 bg-[#090A0B]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                id="lightbox-image"
                className="w-full h-auto max-h-[80vh] sm:max-h-[85vh] object-contain rounded-xl sm:rounded-2xl"
                src={images[activeIndex]}
                alt={`Gym atmosphere enlarged view`}
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-3 left-4 sm:bottom-4 sm:left-6 bg-black/70 backdrop-blur-md border border-white/10 py-1 px-3 sm:py-1.5 sm:px-4 rounded-full text-[10px] sm:text-xs text-white/80 font-opensans">
                Image {activeIndex + 1} of {images.length}
              </div>
            </motion.div>

            {/* Nav Right */}
            <button
              id="lightbox-next"
              className="absolute right-2 sm:right-6 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 sm:bg-white/5 border border-white/10 text-white flex items-center justify-center hover:bg-white/10 hover:scale-105 active:scale-95 transition-all cursor-pointer z-50"
              onClick={handleNext}
              aria-label="Next image"
            >
              <ChevronRight size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
