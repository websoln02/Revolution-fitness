import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, CheckCircle, Ticket, Calendar, Clock, Phone, User, Smartphone, Sparkles, UserCheck } from "lucide-react";

interface TrialModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TrialModal({ isOpen, onClose }: TrialModalProps) {
  const [userName, setUserName] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [slot, setSlot] = useState("Morning (6:30 AM - 10:00 AM)");
  const [sessionType, setSessionType] = useState("General Gym Floor Trial");
  const [isReserving, setIsReserving] = useState(false);
  const [isReserved, setIsReserved] = useState(false);
  const [ticketId, setTicketId] = useState("");

  const slotsOptions = [
    "Morning (6:30 AM - 10:00 AM)",
    "Noon/Mid-day (11:00 AM - 3:00 PM)",
    "Evening (4:00 PM - 7:30 PM)",
    "Night (8:00 PM - 9:45 PM)"
  ];

  const sessionOptions = [
    "General Gym Floor Trial",
    "Strength & Powerlifting Induction",
    "Fat-burning HIIT circuit trial",
    "CrossFit session entry",
    "1-on-1 Trainer physical assessment"
  ];

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName || !userPhone) return;

    setIsReserving(true);

    setTimeout(() => {
      setIsReserving(false);
      setIsReserved(true);
      // Generate standard random hash pass tag
      const randomCode = "REV-" + Math.floor(100000 + Math.random() * 900000);
      setTicketId(randomCode);

      // Save to localStorage as model records
      const passes = JSON.parse(localStorage.getItem("gym_trial_passes") || "[]");
      passes.push({
        code: randomCode,
        name: userName,
        phone: userPhone,
        slot: slot,
        type: sessionType,
        timestamp: new Date().toISOString()
      });
      localStorage.setItem("gym_trial_passes", JSON.stringify(passes));
    }, 1500);
  };

  const resetModalState = () => {
    setUserName("");
    setUserPhone("");
    setIsReserved(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          {/* Backdrop closer click hook */}
          <div className="absolute inset-0" onClick={onClose} />

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-neutral-900 border border-white/10 rounded-2xl max-w-md w-full overflow-hidden shadow-2xl relative z-10"
          >
            {/* Close trigger button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-black/45 hover:bg-neon-red/20 text-gray-400 hover:text-white p-2 rounded-full border border-white/10 transition-colors cursor-pointer"
              aria-label="Close dialogue"
            >
              <X size={16} />
            </button>

            {!isReserved ? (
              /* Reserve Form View */
              <form onSubmit={handleBooking} className="p-6 sm:p-8 space-y-5 text-left">
                <div className="flex items-center gap-2">
                  <Ticket size={20} className="text-neon-red" />
                  <h3 className="font-display font-black text-white text-lg uppercase tracking-wide">
                    CLAIM FREE TRIAL PASS
                  </h3>
                </div>
                
                <p className="text-gray-400 text-xs leading-relaxed">
                  Enter your contact details to generate your digital barcode admission voucher. Present this pass at the Dhaval Char Rasta desk for immediate floor entry.
                </p>

                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-gray-500 font-mono font-bold uppercase tracking-widest">
                    Your Name
                  </label>
                  <div className="relative">
                    <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input
                      type="text"
                      required
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      placeholder="e.g. Parth Patel"
                      className="w-full bg-neutral-950 text-white text-xs border border-white/5 rounded-lg pl-10 pr-4 py-3 focus:border-neon-red outline-none"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-gray-500 font-mono font-bold uppercase tracking-widest">
                    Mobile Phone *
                  </label>
                  <div className="relative">
                    <Smartphone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input
                      type="tel"
                      required
                      value={userPhone}
                      onChange={(e) => setUserPhone(e.target.value)}
                      placeholder="e.g. +91 88492 89434"
                      className="w-full bg-neutral-950 text-white text-xs border border-white/5 rounded-lg pl-10 pr-4 py-3 focus:border-neon-red outline-none"
                    />
                  </div>
                </div>

                {/* Slot Selection */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-gray-500 font-mono font-bold uppercase tracking-widest">
                    Preferred Timing Window
                  </label>
                  <select
                    value={slot}
                    onChange={(e) => setSlot(e.target.value)}
                    className="w-full bg-neutral-950 text-white text-xs border border-white/5 rounded-lg p-3 focus:border-neon-red outline-none"
                  >
                    {slotsOptions.map((opt, i) => (
                      <option key={i} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Session Type */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-gray-500 font-mono font-bold uppercase tracking-widest">
                    Session Discipline Choice
                  </label>
                  <select
                    value={sessionType}
                    onChange={(e) => setSessionType(e.target.value)}
                    className="w-full bg-neutral-950 text-white text-xs border border-white/5 rounded-lg p-3 focus:border-neon-red outline-none"
                  >
                    {sessionOptions.map((opt, i) => (
                      <option key={i} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Button Submit */}
                <button
                  type="submit"
                  disabled={isReserving}
                  className="w-full bg-neon-red hover:bg-neutral-950 hover:text-white border border-transparent hover:border-white/10 text-white font-display text-xs font-black uppercase tracking-widest py-3.5 rounded-lg transition-all duration-300 glow-red disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isReserving ? (
                    <>
                      <span className="animate-spin rounded-full h-3.5 w-3.5 border-b-2 border-white" />
                      GENERATING VOUCHER BARCODE...
                    </>
                  ) : (
                    <>
                      RESERVE ADMISSION TICKET
                      <Sparkles size={13} className="fill-white/10" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* Dynamic Generated neon ticket view */
              <div className="p-6 sm:p-8 space-y-6 text-center">
                <div className="bg-green-500/10 border border-green-500/20 text-green-400 p-2 px-3 rounded-full inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider mb-2">
                  <CheckCircle size={13} />
                  PASS RESERVED SECURELY
                </div>

                <div className="border border-neon-red/30 bg-neutral-950 rounded-2xl overflow-hidden relative shadow-[0_0_20px_rgba(255,51,68,0.15)]">
                  {/* Neon stamp card body */}
                  <div className="bg-gradient-to-r from-neon-red to-red-600 px-4 py-2 text-white font-display text-[10px] font-bold uppercase tracking-widest flex items-center justify-between">
                    <span>REVOLUTION FITNES PASS</span>
                    <span className="font-mono text-[9px] bg-black/20 rounded px-1.5 py-0.5">VADODARA VIP</span>
                  </div>

                  <div className="p-5 text-left space-y-4">
                    <div>
                      <span className="text-[8px] text-gray-500 font-mono font-bold uppercase tracking-widest block">PASS HOLDER</span>
                      <strong className="text-white text-sm uppercase block font-display tracking-tight mt-0.5">{userName}</strong>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-[8px] text-gray-500 font-mono font-bold uppercase tracking-widest block">SLOT ASSIGNED</span>
                        <span className="text-gray-300 text-xs block font-semibold mt-0.5">{slot.split(" ")[0]}</span>
                      </div>
                      <div>
                        <span className="text-[8px] text-gray-500 font-mono font-bold uppercase tracking-widest block">DISCIPLINE TYPE</span>
                        <span className="text-gray-300 text-xs block font-semibold mt-0.5 max-w-[120px] truncate">{sessionType.split(" ")[0]}</span>
                      </div>
                    </div>

                    {/* Simulated barcode */}
                    <div className="pt-4 border-t border-dashed border-white/10 flex flex-col items-center">
                      <div className="h-10 flex gap-0.5 items-end px-4 w-full justify-center select-none bg-white p-1 rounded-sm">
                        {Array.from({ length: 44 }).map((_, bIdx) => {
                          const heights = [8, 10, 6, 9];
                          const heightClass = heights[bIdx % heights.length];
                          const width = bIdx % 3 === 0 ? "w-0.5" : bIdx % 5 === 0 ? "w-1" : "w-[1px]";
                          return (
                            <span
                              key={bIdx}
                              className={`bg-black h-${heightClass} ${width} shrink-0 block`}
                            />
                          );
                        })}
                      </div>
                      <span className="text-[9px] text-gray-400 font-mono tracking-[0.25em] font-bold mt-2 uppercase">
                        {ticketId}
                      </span>
                    </div>

                  </div>

                </div>

                <p className="text-gray-400 text-[10px] leading-snug">
                  * Take an active screenshot of this voucher ticket or save your ID code to represent at the reception desk relative to your timing window. Passes expire in 48 hours. Let's grow!
                </p>

                <button
                  onClick={resetModalState}
                  className="w-full bg-white text-black hover:bg-neon-red hover:text-white font-display text-xs font-bold uppercase tracking-widest py-3 rounded-lg transition-all cursor-pointer"
                >
                  GOT IT, FINISH
                </button>
              </div>
            )}

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
