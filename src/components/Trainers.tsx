import React from "react";
import { motion } from "motion/react";
import { Award, ShieldCheck, Flame, Star, StarOff, Phone, Trophy, Check } from "lucide-react";
import { TRAINERS } from "../data";

export default function Trainers() {
  return (
    <section id="trainers" className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-neon-red/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 bg-neon-red/10 border border-neon-red/20 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-widest text-neon-red uppercase mb-4">
            <Trophy size={11} className="text-neon-red" />
            ELITE TRANSFORMATION TEAM
          </div>
          
          <h2 className="font-display font-black text-white text-3xl sm:text-5xl uppercase tracking-tight">
            MEET YOUR <span className="text-electric-blue">COACHES</span>
          </h2>
          
          <p className="text-gray-400 text-sm sm:text-base mt-4">
            Train with elite certified athletic professionals in Vadodara. Our mentors combine biochemical science, strict form discipline, and relentless high-energy drive.
          </p>
        </div>

        {/* Coaches Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TRAINERS.map((trainer, idx) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-neutral-900 border border-white/5 rounded-2xl overflow-hidden hover:border-neon-red/30 hover:shadow-[0_4px_30px_rgba(255,51,68,0.15)] transition-all duration-300 group flex flex-col justify-between"
            >
              
              {/* Image box with dark hover overlays */}
              <div className="relative aspect-[4/5] overflow-hidden bg-neutral-950">
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent z-15" />
                
                {/* Accent neon red stamp */}
                <span className="absolute top-4 left-4 bg-neon-red text-white text-[9px] font-mono font-bold uppercase py-0.5 px-2.5 rounded tracking-widest z-20 glow-red">
                  {trainer.experience}
                </span>

                <img
                  src={trainer.imgUrl}
                  alt={trainer.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />

                {/* Slogan Quote overlay on image */}
                <div className="absolute bottom-4 left-4 right-4 z-20 text-left">
                  <div className="text-[11px] font-mono italic text-gray-300 bg-black/75 border border-white/5 rounded-lg p-3 leading-relaxed">
                    "{trainer.quote}"
                  </div>
                </div>
              </div>

              {/* Informative description panel */}
              <div className="p-6 text-left flex-grow flex flex-col justify-between">
                
                {/* Title & Role */}
                <div>
                  <h3 className="font-display font-extrabold text-white text-lg tracking-wide uppercase leading-tight">
                    {trainer.name}
                  </h3>
                  <p className="text-neon-red font-mono text-[11px] font-bold uppercase tracking-wider mt-1">
                    {trainer.role}
                  </p>

                  {/* Specialties List */}
                  <div className="mt-5">
                    <h4 className="text-[10px] text-gray-400 font-mono font-bold uppercase tracking-widest select-none">
                      FOCUS SPECIALTIES
                    </h4>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {trainer.specialties.map((specialty, sIdx) => (
                        <span
                          key={sIdx}
                          className="bg-neutral-800 text-gray-200 text-[10px] font-medium py-1 px-2.5 rounded-md border border-white/5"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Certifications verification checklist */}
                  <div className="mt-5 pt-4 border-t border-white/5">
                    <h4 className="text-[10px] text-gray-400 font-mono font-bold uppercase tracking-widest select-none mb-2">
                      VERIFIED CREDENTIALS
                    </h4>
                    <ul className="space-y-1.5">
                      {trainer.certifications.map((cert, cIdx) => (
                        <li key={cIdx} className="flex items-center gap-2 text-[10px] text-gray-300">
                          <Check size={11} className="text-green-400 font-extrabold" />
                          <span>{cert}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Secure coaching anchor */}
                <div className="mt-8 pt-4 border-t border-white/5">
                  <a
                    href="#contact"
                    className="w-full bg-white/5 hover:bg-neon-red hover:text-white border border-white/10 hover:border-transparent text-white font-mono text-[10px] font-bold uppercase py-2.5 rounded tracking-widest block text-center transition-all"
                  >
                    PLAN FREE induction SESSION
                  </a>
                </div>

              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
