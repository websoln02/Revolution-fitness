import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Phone, MessageSquare, Send, CheckCircle2, Navigation, Clock } from "lucide-react";

export default function Contact() {
  const [formName, setFormName] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formProgram, setFormProgram] = useState("Strength Training");
  const [formNote, setFormNote] = useState("");
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formPhone) return;

    setIsSubmitting(true);

    // Simulate server side lead processing
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Save inquiry to localStorage to mimic real data handling
      const inquiries = JSON.parse(localStorage.getItem("gym_inquiries") || "[]");
      inquiries.push({
        name: formName,
        phone: formPhone,
        program: formProgram,
        note: formNote,
        date: new Date().toISOString()
      });
      localStorage.setItem("gym_inquiries", JSON.stringify(inquiries));

      // Reset fields
      setFormName("");
      setFormPhone("");
      setFormNote("");
    }, 1500);
  };

  const programsOptions = [
    "Strength Training",
    "Weight Loss Programs",
    "Muscle Building",
    "Personal Training",
    "Functional Training",
    "Cardio Workouts",
    "CrossFit Training",
    "HIIT Sessions",
    "Women’s Fitness",
    "Nutrition Guidance",
    "Body Transformation",
    "Group Workout Classes"
  ];

  return (
    <section id="contact" className="py-24 bg-luxury-charcoal relative overflow-hidden text-left">
      {/* Absolute visuals */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-neon-red/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-electric-blue/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Title elements */}
        <div className="max-w-3xl mb-16">
          <span className="font-mono text-xs font-bold tracking-widest text-neon-red uppercase">
            SECURE YOUR HEALTH BLUEPRINT
          </span>
          <h2 className="font-display font-black text-white text-3xl sm:text-5xl uppercase tracking-tight mt-3">
            START YOUR <span className="text-electric-blue">REVOLUTION TODAY</span>
          </h2>
          <p className="text-gray-400 text-sm mt-3">
            Fill out the rapid lead card below. Our team coordinates passes, assigns baseline screening schedules, and reserves your training slot within 3 hours.
          </p>
        </div>

        {/* Dual grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Block: Lead capture inquiry sheet (7 cols) */}
          <div className="lg:col-span-7 bg-neutral-900 border border-white/5 rounded-2xl p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                /* Interactive Form Screen */
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <h3 className="font-display font-bold text-white text-base sm:text-lg uppercase tracking-wider flex items-center gap-2">
                    <Send size={16} className="text-neon-red" />
                    Revolution VIP Inquiry Form
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {/* Name input */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-[10px] text-gray-400 font-mono font-bold uppercase tracking-widest">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        placeholder="e.g. Parth Patel"
                        className="w-full bg-neutral-950 text-white text-xs border border-white/5 rounded-lg p-3 focus:border-neon-red focus:ring-1 focus:ring-neon-red outline-none transition-colors"
                      />
                    </div>

                    {/* Phone input */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-[10px] text-gray-400 font-mono font-bold uppercase tracking-widest">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formPhone}
                        onChange={(e) => setFormPhone(e.target.value)}
                        placeholder="e.g. +91 88492 XXXXX"
                        className="w-full bg-neutral-950 text-white text-xs border border-white/5 rounded-lg p-3 focus:border-neon-red focus:ring-1 focus:ring-neon-red outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Program select options */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] text-gray-400 font-mono font-bold uppercase tracking-widest">
                      Desired Fitness Program
                    </label>
                    <select
                      value={formProgram}
                      onChange={(e) => setFormProgram(e.target.value)}
                      className="w-full bg-neutral-950 text-white text-xs border border-white/5 rounded-lg p-3 focus:border-neon-red focus:ring-1 focus:ring-neon-red outline-none transition-all"
                    >
                      {programsOptions.map((opt, idx) => (
                        <option key={idx} value={opt} className="bg-neutral-950 text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Special requests/Notes */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] text-gray-400 font-mono font-bold uppercase tracking-widest">
                      Your Physical Goals & Health Conditions
                    </label>
                    <textarea
                      rows={4}
                      value={formNote}
                      onChange={(e) => setFormNote(e.target.value)}
                      placeholder="e.g. Need to shred 15kg for medical wellness and increase absolute strength safely."
                      className="w-full bg-neutral-950 text-white text-xs border border-white/5 rounded-lg p-3 focus:border-neon-red focus:ring-1 focus:ring-neon-red outline-none transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-neon-red hover:bg-neutral-950 hover:text-white border border-transparent hover:border-white/10 text-white font-display text-xs font-black uppercase tracking-widest py-4 rounded-lg transition-all duration-300 glow-red disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="animate-spin rounded-full h-3.5 w-3.5 border-b-2 border-white" />
                        SUBMITTING BLUEPRINT...
                      </>
                    ) : (
                      <>
                        ACTIVATE MY FREE VADODARA PASS
                        <Send size={13} />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                /* Success screen */
                <motion.div
                  key="success-form"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-12 space-y-6"
                >
                  <div className="bg-green-500/10 border border-green-500/20 text-green-400 p-4 rounded-full animate-bounce">
                    <CheckCircle2 size={44} />
                  </div>

                  <div>
                    <h3 className="font-display font-black text-white text-xl sm:text-2xl uppercase tracking-wide">
                      YOUR FREE VIP PASS IS ACTIVE!
                    </h3>
                    <p className="text-gray-300 text-xs sm:text-sm mt-2 max-w-sm mx-auto leading-relaxed">
                      Congratulations. We have recorded your parameters under active lead registries. A training specialist is assigning your baseline schedule.
                    </p>
                  </div>

                  <div className="bg-neutral-950 border border-white/5 rounded-xl p-4 w-full max-w-sm text-left text-xs font-mono space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-2">
                      <span className="text-gray-500">Inquiry Registry ID:</span>
                      <strong className="text-white">#REV-{Math.floor(1000 + Math.random() * 9000)}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Scheduled Desk Location:</span>
                      <strong className="text-white">Prayosha Square, Vadodara</strong>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="bg-white hover:bg-neon-red hover:text-white text-black text-xs font-display font-bold uppercase tracking-wider px-6 py-3 rounded transition-all cursor-pointer"
                  >
                    SUBMIT ANOTHER DISCIPLINE
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Block: Google Maps Iframe + Address Details (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Map Frame Card */}
            <div className="bg-neutral-900 border border-white/5 rounded-2xl p-4 flex-grow flex flex-col justify-between">
              
              {/* Iframe Stage */}
              <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-white/5 relative bg-neutral-950">
                <iframe
                  title="Revolution Fitness location on Google Maps in Prayosha Square Harni Vadodara"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3690.6276251212877!2d73.2131976!3d22.3308889!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc5e6b12f6945%3A0xeebd12ef90f9c2d!2sPrayosha%20Square!5e0!3m2!1sen!2sin!4v1703215902047!5m2!1sen!2sin"
                  className="w-full h-full grayscale opacity-80 contrast-125"
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Driving Directions command */}
              <div className="mt-4">
                <a
                  href="https://maps.google.com/?q=Prayosha+Square+Harni+Warasiya+Vadodara"
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  className="bg-white/5 hover:bg-electric-blue text-white hover:text-white border border-white/10 hover:border-transparent text-xs font-mono font-bold uppercase py-2.5 px-4 rounded-lg block text-center transition-all flex items-center justify-center gap-1.5"
                >
                  <Navigation size={13} />
                  GET DRIVING DIRECTIONS
                </a>
              </div>

            </div>

            {/* Structured Address details Card */}
            <div className="bg-neutral-900 border border-white/5 rounded-2xl p-6 text-left space-y-4">
              
              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-neon-red/10 border border-neon-red/20 text-neon-red rounded-lg mt-0.5 shrink-0">
                  <MapPin size={16} />
                </div>
                <div>
                  <h4 className="text-white text-xs font-mono font-bold uppercase tracking-widest">
                    PHYSICAL VENUE
                  </h4>
                  <p className="text-gray-300 text-xs mt-1.5 leading-relaxed font-sans">
                    2nd Floor, Prayosha Square, Dhaval Char Rasta, <br />
                    Harni - Warasiya Ring Rd, Opp. Dhaval Nursing Home, <br />
                    Vadodara, Gujarat 390006
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
                <div className="flex items-start gap-2.5">
                  <div className="p-2 bg-white/5 text-gray-400 rounded-lg shrink-0 mt-0.5">
                    <Clock size={13} />
                  </div>
                  <div>
                    <span className="text-[9px] text-gray-500 font-mono font-bold uppercase block">
                      WORKING HOURS
                    </span>
                    <strong className="text-white text-xs block mt-1">
                      Mon-Sat: 6am - 10pm
                    </strong>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="p-2 bg-white/5 text-gray-400 rounded-lg shrink-0 mt-0.5">
                    <Phone size={13} />
                  </div>
                  <div>
                    <span className="text-[9px] text-gray-500 font-mono font-bold uppercase block">
                      TELEPHONE HELPLINE
                    </span>
                    <a
                      href="tel:+918849289434"
                      className="text-white text-xs block mt-1 hover:text-neon-red transition-all font-mono"
                    >
                      +91 88492 89434
                    </a>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
