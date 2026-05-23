import React, { useState } from "react";
import { motion } from "motion/react";
import { Play, Calendar, Dumbbell, Award, ArrowRight, ShieldCheck, Video, Image } from "lucide-react";

interface HeroProps {
  onOpenTrialModal: () => void;
}

export default function Hero({ onOpenTrialModal }: HeroProps) {
  const [isVideoMode, setIsVideoMode] = useState(false);

  const stats = [
    { value: "4.4 ★", label: "273+ Reviews", icon: Award, color: "text-amber-400" },
    { value: "50kg+", label: "Heavy Dumbbells", icon: Dumbbell, color: "text-neon-red" },
    { value: "6am - 10pm", label: "Open Daily", icon: Calendar, color: "text-electric-blue" },
    { value: "100%", label: "Driven Results", icon: ShieldCheck, color: "text-green-400" },
  ];

  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const offset = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: offset, behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 bg-luxury-black overflow-hidden"
    >
      {/* Background Graphic Overlays */}
      <div className="absolute inset-0 z-0">
        {!isVideoMode ? (
          <>
            <img
              src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1920"
              alt="Revolution Fitness Gym Interior"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center opacity-30 transform scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/70 to-neutral-950/40" />
            <div className="absolute inset-0 bg-gradient-to-r from-luxury-black via-transparent to-luxury-black/60" />
          </>
        ) : (
          <div className="w-full h-full bg-neutral-950 relative">
            {/* Real gym loop simulation using an animated CSS layout to preserve bandwidth while fulfilling video intent */}
            <div className="absolute inset-0 opacity-40 overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_20%,_#080809_80%)] z-10" />
              <iframe
                className="w-full h-full scale-135 pointer-events-none"
                src="https://www.youtube.com/embed/g_TSt4uSj3M?autoplay=1&mute=1&controls=0&loop=1&playlist=g_TSt4uSj3M&showinfo=0&rel=0&modestbranding=1"
                title="Cinematic Workout Video Background"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        )}

        {/* Ambient Color Nodes */}
        <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-neon-red/10 rounded-full filter blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-electric-blue/10 rounded-full filter blur-[120px] animate-pulse" />
      </div>

      {/* Hero Core Workspace */}
      <div className="max-w-7xl mx-auto w-full px-4 z-10 relative">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Text columns */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Top Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="label-caps mb-4 flex items-center gap-2 text-neon-red"
            >
              <div className="w-8 h-[2.5px] bg-sky-500 bg-neon-red"></div>
              <span>ESTABLISHED IN VADODARA • ELITE DIVISION</span>
            </motion.div>

            {/* Display Headings */}
            <motion.h1
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="hero-text mb-6 text-white"
            >
              TRAIN HARD.<br />
              TRANSFORM <span className="text-stroke-white italic">COMPLETELY.</span>
            </motion.h1>

            {/* Premium Subtitle */}
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-gray-400 text-sm md:text-base mt-2 leading-relaxed max-w-xl font-normal mb-8"
            >
              Join <span className="font-extrabold text-white uppercase tracking-wide">Revolution Fitness</span> and experience elite physical training, modern luxury equipment, certified specialist trainers, and a highly motivating fitness community constructed around Vadodara's hardlifters.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 w-full sm:w-auto mt-2"
            >
              <button
                onClick={onOpenTrialModal}
                className="w-full sm:w-auto bg-neon-red hover:bg-[#050505] hover:text-white hover:border-white/40 text-black border-2 border-neon-red font-display text-xs font-black uppercase px-8 py-4 tracking-widest transition-all duration-300 glow-red flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
              >
                JOIN NOW
                <ArrowRight size={14} />
              </button>

              <button
                onClick={onOpenTrialModal}
                className="w-full sm:w-auto bg-white/5 hover:bg-white/10 text-white font-display text-xs font-black uppercase px-8 py-4 tracking-widest border border-white/20 hover:border-white/40 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                BOOK FREE TRIAL
              </button>

              <button
                onClick={() => handleScrollTo("#programs")}
                className="w-full sm:w-auto text-gray-400 hover:text-white font-display text-xs font-bold uppercase tracking-widest py-2.5 transition-colors flex items-center justify-center gap-1.5 group"
              >
                EXPLORE PROGRAMS
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </motion.div>

            {/* Video-Background Simulation Toggle */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-6 flex items-center gap-3 text-xs text-gray-400"
            >
              <span>Vibe Settings:</span>
              <button
                onClick={() => setIsVideoMode(!isVideoMode)}
                className="flex items-center gap-1.5 bg-neutral-900 border border-white/5 hover:border-neon-red/30 px-3 py-1 rounded-md text-white font-mono text-[11px] transition-all"
              >
                {isVideoMode ? (
                  <>
                    <Image size={12} className="text-neon-red animate-pulse" />
                    SWITCH TO CINEMATIC STATIC
                  </>
                ) : (
                  <>
                    <Video size={12} className="text-electric-blue animate-pulse" />
                    PLAY WORKOUT LOOP
                  </>
                )}
              </button>
            </motion.div>
          </div>

          {/* Graphical column/Badge clusters */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end mt-8 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-[420px] aspect-square rounded-2xl border border-white/10 overflow-hidden bg-neutral-900/40 p-4 backdrop-blur-sm"
            >
              {/* Overlay graphics */}
              <div className="absolute inset-0 bg-neutral-950/20" />
              <img
                src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600"
                alt="Gym Dynamic Shot"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-xl"
              />

              {/* Float Card A: 4.4 rating */}
              <div className="absolute top-8 -left-6 bg-neutral-950/90 border border-white/10 rounded-xl p-3 shadow-2xl flex items-center gap-3 backdrop-blur max-w-[180px] hover:scale-105 transition-transform duration-300">
                <div className="bg-amber-400/20 p-2.5 rounded-lg text-amber-400">
                  <Award size={20} />
                </div>
                <div>
                  <div className="font-mono text-base font-extrabold text-white leading-none">4.4 ★</div>
                  <div className="text-[10px] text-gray-400 font-bold mt-1 uppercase">273 Member Reviews</div>
                </div>
              </div>

              {/* Float Card B: Specialized strength */}
              <div className="absolute bottom-12 -right-6 bg-neutral-950/90 border border-white/10 rounded-xl p-3 shadow-2xl flex items-center gap-3 backdrop-blur max-w-[190px] hover:scale-105 transition-transform duration-300">
                <div className="bg-neon-red/20 p-2.5 rounded-lg text-neon-red">
                  <Dumbbell size={20} />
                </div>
                <div>
                  <div className="font-mono text-sm font-extrabold text-white uppercase leading-none">Elite Strength</div>
                  <div className="text-[10px] text-gray-400 font-bold mt-1 uppercase">Squad Power & Lift</div>
                </div>
              </div>

              {/* Brand stamp overlay */}
              <div className="absolute top-4 right-4 bg-neon-red text-white text-[9px] font-mono font-bold tracking-widest px-2.5 py-1 rounded bg-opacity-95 uppercase">
                રિવોલ્યુશન
              </div>
            </motion.div>
          </div>
        </div>

        {/* Dynamic Horizontal Stats Deck */}
        <div id="stats-deck" className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 pt-8 border-t border-white/5">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              className="bg-neutral-900/45 border border-white/5 rounded-xl p-5 hover:border-white/10 hover:bg-neutral-900/60 transition-all duration-300 group flex items-start gap-4"
            >
              <div className={`p-2 rounded-lg bg-white/5 group-hover:scale-110 transition-transform ${stat.color}`}>
                <stat.icon size={20} />
              </div>
              <div>
                <dt className="text-2xl font-display font-extrabold text-white tracking-wider font-mono uppercase">
                  {stat.value}
                </dt>
                <dd className="text-xs text-gray-400 mt-1 uppercase font-semibold tracking-wider">
                  {stat.label}
                </dd>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
