import React, { useState } from "react";
import { Facebook, Twitter, Calendar, Sparkles, X, Check } from "lucide-react";
import { Button } from "./Button";
import { motion, AnimatePresence } from "motion/react";
import jamesCarterPhoto from "../assets/images/james_carter_coach_1796894375721.jpg";
import { createTrainerBooking } from "../lib/api";
import type { MemberUser } from "../lib/api";

interface Trainer {
  id: string;
  name: string;
  specialty: string;
  photo: string;
  roleshort: string;
}

interface TrainersSectionProps {
  authUser?: MemberUser | null;
}

export const TrainersSection: React.FC<TrainersSectionProps> = ({ authUser }) => {
  const [activeModal, setActiveModal] = useState<{
    type: string;
    title: string;
    trainerId: string;
  } | null>(null);
  const [selectedTrainerId, setSelectedTrainerId] = useState<string | null>(null);
  const [bookingName, setBookingName] = useState("");
  const [bookingEmail, setBookingEmail] = useState("");
  const [preferredTime, setPreferredTime] = useState("Morning (6 AM - 11 AM)");
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [bookingSaved, setBookingSaved] = useState(false);
  const [isSubmittingBooking, setIsSubmittingBooking] = useState(false);

  const openModal = (type: string, title: string, trainerId: string) => {
    setActiveModal({ type, title, trainerId });
    setBookingError(null);
    setBookingSaved(false);
    setBookingName(authUser?.name || "");
    setBookingEmail(authUser?.email || "");
    setPreferredTime("Morning (6 AM - 11 AM)");
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeModal) return;

    const trimmedName = bookingName.trim();
    const trimmedEmail = bookingEmail.trim();
    if (trimmedName.length < 2) {
      setBookingError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setBookingError("Please enter a valid email address.");
      return;
    }

    setBookingError(null);
    setIsSubmittingBooking(true);
    try {
      await createTrainerBooking({
        trainerId: activeModal.trainerId,
        trainerName: activeModal.title,
        requestType: activeModal.type,
        fullName: trimmedName,
        email: trimmedEmail,
        preferredTime,
      });
      setBookingSaved(true);
    } catch (err: unknown) {
      setBookingError(
        err instanceof Error ? err.message : "Unable to save booking right now."
      );
    } finally {
      setIsSubmittingBooking(false);
    }
  };

  const trainers: Trainer[] = [
    {
      id: "trainer-marcus",
      name: "Marcus Rivera",
      specialty: "Founder & Head Coach",
      photo: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?w=600",
      roleshort: "Founder",
    },
    {
      id: "trainer-priya",
      name: "Priya Singh",
      specialty: "HIIT & Cardio Specialist",
      photo: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?w=400",
      roleshort: "Lead HIIT Trainer",
    },
    {
      id: "trainer-james",
      name: "James Carter",
      specialty: "Olympic Powerlifting",
      photo: jamesCarterPhoto,
      roleshort: "Strength Coach",
    },
    {
      id: "trainer-sofia",
      name: "Sofia Chen",
      specialty: "Yoga & Mindfulness",
      photo: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?w=400",
      roleshort: "Mind-Body Director",
    },
    {
      id: "trainer-daniel",
      name: "Daniel Osei",
      specialty: "Nutrition & Weight Loss",
      photo: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?w=400",
      roleshort: "Nutrition Head",
    },
  ];

  const toggleTrainerSelection = (id: string) => {
    setSelectedTrainerId((prev) => (prev === id ? null : id));
  };

  const renderTrainerCard = (trainer: Trainer, idx: number) => {
    const isSelected = selectedTrainerId === trainer.id;

    return (
      <motion.div
        id={trainer.id}
        key={trainer.id}
        role="button"
        tabIndex={0}
        aria-pressed={isSelected}
        onClick={() => toggleTrainerSelection(trainer.id)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleTrainerSelection(trainer.id);
          }
        }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.6, delay: idx * 0.08 }}
        className="flex flex-col items-center text-center group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CCFF00]/60 rounded-2xl p-2 -m-2"
      >
        {/* Photo Element with Arch Frame and segment yellow strip (for mobile fallback rendering) */}
        <div className="relative w-full flex justify-center mb-5 sm:mb-6">
          {/* Local Mobile Backing Yellow Bar (shows when columns stack, hidden on md) */}
          <div className="md:hidden absolute top-[50px] left-0 right-0 h-[100px] bg-[#CCFF00] pointer-events-none z-0 rounded-xl" />

          {/* Arched Picture frame */}
          <div
            className={`relative z-10 w-[150px] sm:w-[170px] h-[220px] sm:h-[240px] rounded-t-full overflow-hidden border-[5px] sm:border-[6px] shadow-[0_12px_32px_rgba(0,0,0,0.6)] bg-[#1F1F1F] flex items-end justify-center transform transition-all duration-300 ${
              isSelected
                ? "border-[#CCFF00] scale-[1.04] shadow-[0_0_28px_rgba(204,255,0,0.28)]"
                : "border-[#090A0B] group-hover:scale-[1.04]"
            }`}
          >
            <img
              className={`w-full h-full object-cover object-top filter transition-all duration-500 ${
                isSelected ? "grayscale-0" : "grayscale group-hover:grayscale-0"
              }`}
              src={trainer.photo}
              alt={trainer.name}
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Trainer Text Details */}
        <h4
          className={`font-montserrat text-lg md:text-[21px] font-extrabold uppercase tracking-wide transition-colors duration-300 ${
            isSelected ? "text-[#CCFF00]" : "text-white group-hover:text-[#CCFF00]"
          }`}
        >
          {trainer.name}
        </h4>

        <p className="font-opensans text-xs sm:text-sm md:text-base text-gray-400 font-semibold mt-1">
          {trainer.roleshort}
        </p>

        {/* Accent mini yellow line */}
        <div className="w-10 h-[3px] bg-[#CCFF00] my-3 rounded-full" />

        {/* Custom Action Circles matching the grey circles from reference */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            id={`btn-trainer-${idx}-facebook`}
            onClick={(e) => {
              e.stopPropagation();
              openModal("booking", trainer.name, trainer.id);
            }}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/5 hover:bg-[#CCFF00] text-gray-400 hover:text-[#090A0B] flex items-center justify-center transition-all duration-200 cursor-pointer border border-white/10"
            title="Book custom physical program session"
          >
            <Facebook size={14} className="fill-current" />
          </button>

          <button
            type="button"
            id={`btn-trainer-${idx}-twitter`}
            onClick={(e) => {
              e.stopPropagation();
              openModal("booking", trainer.name, trainer.id);
            }}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/5 hover:bg-[#CCFF00] text-gray-400 hover:text-[#090A0B] flex items-center justify-center transition-all duration-200 cursor-pointer border border-white/10"
            title="Schedule diagnostic consultation details"
          >
            <Twitter size={13} className="fill-current" />
          </button>

          <button
            type="button"
            id={`btn-trainer-${idx}-calendar`}
            onClick={(e) => {
              e.stopPropagation();
              openModal(
                trainer.id === "trainer-marcus" ? "story" : "booking",
                trainer.name,
                trainer.id
              );
            }}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/5 hover:bg-[#CCFF00] text-gray-400 hover:text-[#090A0B] flex items-center justify-center transition-all duration-200 cursor-pointer border border-white/10"
            title={
              trainer.id === "trainer-marcus"
                ? "Read full biography booklet"
                : "Reserve appointment"
            }
          >
            {trainer.id === "trainer-marcus" ? <Sparkles size={14} /> : <Calendar size={14} />}
          </button>
        </div>
      </motion.div>
    );
  };

  return (
    <section
      id="members"
      className="bg-[#090A0B] py-16 sm:py-20 md:py-24 px-4 sm:px-6 relative border-t border-b border-white/5 overflow-hidden scroll-mt-16"
    >
      
      {/* Background Subtle Elements */}
      <div className="absolute top-[10%] left-1/4 w-[500px] h-[500px] bg-[#CCFF00]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-0 sm:px-4 md:px-8 lg:px-12 xl:px-20 relative z-10">
        
        {/* Section Header styled after the crisp clean header style */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center max-w-xl mx-auto mb-12 sm:mb-16 px-4"
        >
          <span className="font-opensans text-[11px] font-bold tracking-[0.25em] text-[#090A0B] bg-[#CCFF00] px-4 py-1.5 rounded-full uppercase mb-4 shadow-sm">
            MEET THE CREW
          </span>
          <h2 className="font-montserrat text-[28px] sm:text-[38px] md:text-[52px] text-white leading-none font-black tracking-tight mb-3 uppercase">
            Team Awesome
          </h2>
          <p className="font-opensans text-xs sm:text-sm md:text-base text-gray-400 leading-relaxed">
            Our certified, premium world-class performance instructors are here to guide your transformative journey.
          </p>
        </motion.div>

        {/* Unified Yellow Stripe Board Section split into Two Designer Rows */}
        <div className="flex flex-col gap-16 md:gap-24 mt-12 sm:mt-16 md:mt-20">
          
          {/* Row 1 — 3 Members */}
          <div className="relative">
            {/* Continuous wide Yellow Stripe Background behind Row 1 portraits */}
            <div className="hidden md:block absolute top-[80px] left-0 right-0 h-[110px] bg-[#CCFF00] pointer-events-none z-0 rounded-2xl shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)]" />

            {/* Grid Layout of Row 1 (3 column layout on desktop centered) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-y-12 sm:gap-y-16 gap-x-8 lg:gap-x-12 relative z-10 max-w-[1000px] mx-auto">
              {trainers.slice(0, 3).map((trainer, idx) => renderTrainerCard(trainer, idx))}
            </div>
          </div>

          {/* Row 2 — 2 Members */}
          <div className="relative">
            {/* Continuous wide Yellow Stripe Background behind Row 2 portraits */}
            <div className="hidden md:block absolute top-[80px] left-0 right-0 h-[110px] bg-[#CCFF00] pointer-events-none z-0 rounded-2xl shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)]" />

            {/* Grid Layout of Row 2 (2 column layout on desktop centered) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-12 sm:gap-y-16 gap-x-8 lg:gap-x-12 relative z-10 max-w-[660px] mx-auto">
              {trainers.slice(3, 5).map((trainer, subIdx) => renderTrainerCard(trainer, subIdx + 3))}
            </div>
          </div>

        </div>

      </div>

      {/* Dynamic Booking & Story Modal Layout */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#090A0B]/70 backdrop-blur-sm"
              onClick={() => setActiveModal(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#111111] border border-white/10 rounded-3xl p-6 sm:p-8 max-w-md w-full relative z-10 shadow-[0_24px_50px_rgba(0,0,0,0.5)] text-white"
            >
              <button
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                onClick={() => setActiveModal(null)}
              >
                <X size={20} />
              </button>

              {activeModal.type === "booking" && (
                bookingSaved ? (
                  <div className="text-center">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#CCFF00] text-[#090A0B] flex items-center justify-center mx-auto mb-4 sm:mb-5">
                      <Check size={24} className="stroke-[3]" />
                    </div>
                    <h3 className="font-montserrat text-lg sm:text-xl font-extrabold text-white uppercase mb-2">
                      Session Requested
                    </h3>
                    <p className="font-opensans text-xs sm:text-sm text-gray-400 mb-5 sm:mb-6 leading-relaxed">
                      Your request with <span className="text-[#CCFF00] font-semibold">{activeModal.title}</span> ({preferredTime}) has been saved. Our team will reach out to <span className="text-white">{bookingEmail}</span> shortly.
                    </p>
                    <Button
                      id="trainer-modal-close"
                      variant="primary"
                      className="w-full font-montserrat bg-[#CCFF00] hover:bg-[#B8E600] text-black border-none"
                      onClick={() => setActiveModal(null)}
                    >
                      Done
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleBookingSubmit} className="text-left space-y-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-11 h-11 rounded-full bg-[#CCFF00]/10 text-[#CCFF00] flex items-center justify-center shrink-0">
                        <Calendar size={20} />
                      </div>
                      <div>
                        <h3 className="font-montserrat text-lg sm:text-xl font-extrabold text-white uppercase leading-tight">
                          Book with {activeModal.title}
                        </h3>
                        <p className="font-opensans text-xs text-gray-400">
                          Reserve a custom training consultation.
                        </p>
                      </div>
                    </div>

                    {bookingError && (
                      <div
                        role="alert"
                        className="px-3.5 py-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300"
                      >
                        {bookingError}
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block font-montserrat text-[11px] font-bold uppercase tracking-wider text-gray-300 mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={bookingName}
                        onChange={(e) => setBookingName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="w-full bg-[#090A0B] border border-white/10 focus:border-[#CCFF00] rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block font-montserrat text-[11px] font-bold uppercase tracking-wider text-gray-300 mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        value={bookingEmail}
                        onChange={(e) => setBookingEmail(e.target.value)}
                        placeholder="alex@example.com"
                        className="w-full bg-[#090A0B] border border-white/10 focus:border-[#CCFF00] rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-time"
                        className="block font-montserrat text-[11px] font-bold uppercase tracking-wider text-gray-300 mb-1.5"
                      >
                        Preferred Window
                      </label>
                      <select
                        id="booking-time"
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="w-full bg-[#090A0B] border border-white/10 focus:border-[#CCFF00] rounded-xl px-4 py-3 text-sm text-white focus:outline-none"
                      >
                        <option value="Morning (6 AM - 11 AM)">Morning (6 AM - 11 AM)</option>
                        <option value="Midday (11 AM - 4 PM)">Midday (11 AM - 4 PM)</option>
                        <option value="Evening (4 PM - 9 PM)">Evening (4 PM - 9 PM)</option>
                      </select>
                    </div>

                    <Button
                      id="trainer-modal-submit"
                      type="submit"
                      variant="primary"
                      disabled={isSubmittingBooking}
                      className="w-full font-montserrat bg-[#CCFF00] hover:bg-[#B8E600] text-black border-none disabled:opacity-70"
                    >
                      {isSubmittingBooking ? "Saving..." : "Confirm Booking"}
                    </Button>
                  </form>
                )
              )}

              {activeModal.type === "story" && (
                <div>
                  <h3 className="font-montserrat text-lg sm:text-xl font-extrabold text-[#CCFF00] uppercase mb-3 sm:mb-4">
                    Marcus Rivera's Story
                  </h3>
                  <p className="font-opensans text-xs sm:text-sm text-gray-300 leading-relaxed mb-3 sm:mb-4 font-normal">
                    "I started my fitness journey in a small commercial basement gym. It was intimidating, elite, and exclusive. I wanted to design a completely opposite universe."
                  </p>
                  <p className="font-opensans text-xs sm:text-sm text-gray-300 leading-relaxed mb-5 sm:mb-6 font-medium">
                    Over the last 15 years, Marcus has helped hundreds commit to sustainable lifestyle transformations. No shortcuts, just steady improvement.
                  </p>
                  <Button
                    id="trainer-modal-close"
                    variant="secondary"
                    className="w-full font-montserrat bg-white/10 hover:bg-white/20 text-white border-white/20"
                    onClick={() => setActiveModal(null)}
                  >
                    Done Reading
                  </Button>
                </div>
              )}

              {activeModal.type === "apply" && (
                <div className="text-center">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#CCFF00]/10 text-[#CCFF00] flex items-center justify-center mx-auto mb-4 sm:mb-5">
                    <Sparkles size={24} />
                  </div>
                  <h3 className="font-montserrat text-lg sm:text-xl font-extrabold text-white uppercase mb-2">
                    Intake Initiated
                  </h3>
                  <p className="font-opensans text-xs sm:text-sm text-gray-400 mb-5 sm:mb-6 leading-relaxed">
                    Thank you for applying to Planet Fitness! Our senior training assessment directors will review your coaching credentials promptly.
                  </p>
                  <Button
                    id="trainer-modal-close"
                    variant="primary"
                    className="w-full font-montserrat bg-[#CCFF00] hover:bg-[#B8E600] text-black border-none"
                    onClick={() => setActiveModal(null)}
                  >
                    Finish Application
                  </Button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
