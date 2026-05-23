import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import * as Icons from "lucide-react";
import { PROGRAMS } from "../data";
import { Program } from "../types";

export default function Programs() {
  const [activeIntensity, setActiveIntensity] = useState<string>("All");

  const intensities = ["All", "All Levels", "Moderate", "High", "Pro"];

  const filteredPrograms = activeIntensity === "All"
    ? PROGRAMS
    : PROGRAMS.filter(p => p.intensity === activeIntensity);

  // Dynamically resolve icon components from Lucide
  const renderIcon = (iconName: string, className: string) => {
    // Falls back if icon is not found or is named custom
    const IconComp = (Icons as any)[iconName] || Icons.Dumbbell;
    return <IconComp className={className} size={24} />;
  };

  return (
    <section id="programs" className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Background Graphic Lines */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      <div className="absolute top-10 right-1/4 w-80 h-80 bg-neon-red/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-6 h-[2.5px] bg-[#ff1f1f]"></div>
            <span className="label-caps text-[#ff1f1f]">ELITE FITNESS CURRICULUM</span>
          </div>
          
          <h2 className="font-display font-black text-white text-3xl sm:text-5xl uppercase tracking-tighter leading-none italic mb-4">
            ENGINEERED TO BUILD <span className="text-stroke-white not-italic text-transparent">PEAK PHYSICALITY</span>
          </h2>
          
          <p className="text-gray-400 text-sm sm:text-base">
            Select your discipline. Each program is layered with modern biomechanics, customized hydration parameters, and high-energy expert motivation.
          </p>

          {/* Interactive Tags Filter / Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {intensities.map((intensity) => (
              <button
                key={intensity}
                onClick={() => setActiveIntensity(intensity)}
                className={`px-5 py-2.5 rounded-none text-xs font-mono font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                  activeIntensity === intensity
                    ? "bg-neon-red text-black font-black"
                    : "bg-neutral-900 text-gray-400 border border-white/5 hover:border-white/10 hover:text-white"
                }`}
              >
                {intensity === "All" ? "SHOW ALL PROGRAMS" : `${intensity} Intensity`}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Interactive Grid */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 min-h-[400px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredPrograms.map((program, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.4 }}
                key={program.id}
                className="bg-[#0c0c0e] border border-white/5 hover:border-neon-red/30 rounded-none p-6 transition-all duration-300 hover:shadow-[0_4px_30px_rgba(255,31,31,0.15)] group flex flex-col justify-between"
              >
                <div>
                  {/* Icon and Intensity Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-neon-red bg-neon-red/10 border border-neon-red/20 p-3 rounded-none group-hover:bg-neon-red group-hover:text-black transition-all duration-300 group-hover:rotate-6">
                      {renderIcon(program.iconName, "h-6 w-6")}
                    </div>
                    <span className={`text-[9px] font-mono font-bold px-2.5 py-1 rounded-none uppercase tracking-wider ${
                      program.intensity === "Pro"
                        ? "bg-purple-950/40 text-purple-300 border border-purple-850"
                        : program.intensity === "High"
                        ? "bg-red-950/40 text-red-300 border border-red-850"
                        : program.intensity === "Moderate"
                        ? "bg-blue-950/40 text-blue-300 border border-blue-850"
                        : "bg-neutral-800 text-gray-300"
                    }`}>
                      {program.intensity}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-display font-black text-white text-lg tracking-wide uppercase group-hover:text-neon-red transition-all duration-300">
                    {program.name}
                  </h3>
                  
                  <p className="text-gray-400 text-xs mt-3 leading-relaxed">
                    {program.description}
                  </p>

                  {/* Micro Benefits Checkmarks */}
                  <ul className="mt-5 space-y-2.5 border-t border-white/5 pt-5">
                    {program.benefits.map((benefit, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2 text-[11px] text-gray-300 leading-snug font-bold uppercase tracking-wider">
                        <Icons.CheckCircle size={12} className="text-electric-blue shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer anchor */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[10px] text-gray-500 font-mono tracking-widest font-bold">REVOLUTION FITNESS</span>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1 text-[11px] font-black text-white group-hover:text-neon-red transition-all uppercase tracking-widest"
                  >
                    INQUIRE
                    <Icons.ArrowUpRight size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic count notice */}
        <div className="text-center mt-12">
          <p className="text-xs text-gray-500 font-mono">
            Showing {filteredPrograms.length} premium programs. Not sure which is optimal? Try our free consultation pass.
          </p>
        </div>

      </div>
    </section>
  );
}
