import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, Clock, User, Zap, Sparkles, AlertCircle } from "lucide-react";
import { SCHEDULE } from "../data";

export default function Schedule() {
  const [activeTabIdx, setActiveTabIdx] = useState(0);

  const activeDay = SCHEDULE[activeTabIdx];

  const getIntensityBadge = (intensity: "High" | "Medium" | "Low") => {
    switch (intensity) {
      case "High":
        return "bg-red-500/10 border border-red-500/30 text-neon-red font-bold";
      case "Medium":
        return "bg-blue-500/10 border border-blue-500/30 text-electric-blue font-bold";
      case "Low":
        return "bg-neutral-800 text-gray-300";
      default:
        return "bg-neutral-800 text-gray-300";
    }
  };

  return (
    <section id="schedule" className="py-24 bg-luxury-charcoal relative overflow-hidden">
      {/* Background neon grid effect */}
      <div className="absolute inset-0 bg-grid-white/[0.01] pointer-events-none" />
      <div className="absolute bottom-1/4 right-[10%] w-84 h-84 bg-electric-blue/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 bg-electric-blue/10 border border-electric-blue/20 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-widest text-electric-blue uppercase mb-4">
            <Calendar size={11} className="text-electric-blue" />
            LIVE TRAINING TIMETABLE
          </div>
          
          <h2 className="font-display font-black text-white text-3xl sm:text-5xl uppercase tracking-tight">
            WORKOUT <span className="text-neon-red">SCHEDULES</span>
          </h2>
          
          <p className="text-gray-400 text-sm sm:text-base mt-4">
            Pick your training window. We coordinate continuous group training, posture assessments, and heavy strength slots daily across both schedules.
          </p>

          {/* Interactive Toggle Tabs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-10">
            {SCHEDULE.map((sched, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTabIdx(idx)}
                className={`w-full sm:w-auto px-6 py-3.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 border cursor-pointer ${
                  activeTabIdx === idx
                    ? "bg-neon-red border-transparent text-white glow-red"
                    : "bg-neutral-900 border-white/5 text-gray-400 hover:border-white/10 hover:text-white"
                }`}
              >
                {sched.day}
              </button>
            ))}
          </div>
        </div>

        {/* Schedule Grid Box */}
        <div className="bg-neutral-900/60 border border-white/5 rounded-2xl p-6 md:p-8 backdrop-blur-sm">
          
          {/* Note overlay */}
          <div className="mb-6 bg-white/5 px-4 py-3 rounded-lg flex items-center gap-2.5 text-xs text-gray-300">
            <AlertCircle size={15} className="text-neon-red shrink-0" />
            <span>Open floor training is active from 6:00 AM to 10:00 PM outside specific group session hours.</span>
          </div>

          {/* Events Listings with animation */}
          <motion.div
            layout
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {activeDay.events.map((event) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="bg-neutral-950/70 border border-white/5 rounded-xl p-6 hover:border-white/10 transition-colors flex flex-col justify-between group"
                >
                  
                  {/* Timing Box header */}
                  <div>
                    <div className="flex items-center justify-between gap-4 border-b border-white/5 pb-4 mb-4">
                      <div className="flex items-center gap-1.5 text-gray-400 font-mono text-xs">
                        <Clock size={13} className="text-neon-red group-hover:animate-spin" />
                        <span>{event.time}</span>
                      </div>
                      <span className="text-[10px] text-gray-500 font-mono font-bold uppercase">
                        {event.duration}
                      </span>
                    </div>

                    {/* Event Title */}
                    <h3 className="font-display font-bold text-white text-base tracking-wide uppercase group-hover:text-neon-red transition-all">
                      {event.activity}
                    </h3>
                  </div>

                  {/* Visual badges for intensity / trainer */}
                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/5 pt-4">
                    <div className="flex items-center gap-1.5 text-gray-300">
                      <div className="bg-white/5 p-1 rounded-md text-gray-400">
                        <User size={12} />
                      </div>
                      <span className="text-xs font-semibold">{event.trainer}</span>
                    </div>

                    <span className={`text-[9px] font-mono font-bold uppercase py-0.5 px-2.5 rounded ${getIntensityBadge(event.intensity)}`}>
                      {event.intensity} Burn
                    </span>
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>

        {/* Disclaimer timings */}
        <div className="text-center mt-10">
          <p className="text-xs text-gray-500 font-mono">
            * Timing coordinates may adjust marginally matching public holidays. Custom timetables for personal rehabilitation are crafted privately.
          </p>
        </div>

      </div>
    </section>
  );
}
