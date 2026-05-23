import React from "react";
import { motion } from "motion/react";
import { Landmark, Trophy, Users, HeartPulse, Sparkles, Check, ArrowRight } from "lucide-react";

interface AboutProps {
  onOpenTrialModal: () => void;
}

export default function About({ onOpenTrialModal }: AboutProps) {
  const pillars = [
    {
      id: "p-1",
      icon: Trophy,
      title: "Results-Driven Culture",
      description: "We focus on real metrics — fat composition, lift volume, and cardiac markers. No generic templates.",
      color: "border-neon-red/20 hover:border-neon-red text-neon-red"
    },
    {
      id: "p-2",
      icon: Users,
      title: "Active Local Community",
      description: "Build relationships and compete with Vadodara's top athletes, bodybuilders, and fitness lovers.",
      color: "border-electric-blue/20 hover:border-electric-blue text-electric-blue"
    },
    {
      id: "p-3",
      icon: HeartPulse,
      title: "Complete Body Wellness",
      description: "Tailored recovery, sustainable macronutrient guides, and movement coaching for injury-free longevity.",
      color: "border-white/15 hover:border-white text-white"
    }
  ];

  const highlights = [
    "Located on Harni - Warasiya Ring Rd for ultimate accessibility",
    "Featuring imported plate-loaded mechanical fitness machines",
    "Vibrant high-contrast lighting to maintain extreme training focus",
    "Continuous clinical supervision by ACSM & K11 qualified fitness coaches",
    "Uncompromising hygiene standards and premium locker/shower space",
    "Fully air-conditioned workout deck with active fresh air ventilation"
  ];

  return (
    <section id="about" className="py-24 bg-luxury-charcoal relative overflow-hidden">
      {/* Background shapes */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[300px] h-[300px] bg-electric-blue/5 rounded-full filter blur-[120px]" />
      <div className="absolute right-0 bottom-0 w-[200px] h-[300px] bg-neon-red/5 rounded-full filter blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          {/* Left panel: Visual collage */}
          <div className="lg:col-span-5 grid grid-cols-12 gap-4 relative">
            <div className="absolute -top-10 -left-10 text-white/5 font-display text-9xl font-black select-none pointer-events-none">
              EST. 2018
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="col-span-12 rounded-2xl overflow-hidden shadow-2xl border border-white/5 relative group"
            >
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800"
                alt="Gym Elite Rig Setup"
                referrerPolicy="no-referrer"
                className="w-full h-[280px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[10px] bg-neon-red font-mono text-white px-2 py-0.5 rounded tracking-widest font-bold uppercase">
                  DELUXE FACILITY
                </span>
                <p className="text-white font-bold text-sm uppercase mt-1">Prayosha Square Floor View</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="col-span-6 rounded-2xl overflow-hidden shadow-2xl border border-white/5 relative group"
            >
              <img
                src="https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=400"
                alt="Squat Platforms"
                referrerPolicy="no-referrer"
                className="w-full h-[180px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/85 to-transparent" />
              <div className="absolute bottom-3 left-3 text-white">
                <p className="font-semibold text-xs uppercase">Power Platforms</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="col-span-6 rounded-2xl overflow-hidden shadow-2xl border border-white/5 relative group"
            >
              <img
                src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=400"
                alt="Cardio Zone"
                referrerPolicy="no-referrer"
                className="w-full h-[180px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/85 to-transparent" />
              <div className="absolute bottom-3 left-3 text-white">
                <p className="font-semibold text-xs uppercase">Cable Isolators</p>
              </div>
            </motion.div>
          </div>

          {/* Right panel: Content block */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            <div className="flex items-center gap-2 mb-3">
              <div className="w-4 h-[2px] bg-neon-red"></div>
              <span className="label-caps text-neon-red">
                DISCOVER OUR ETHOS
              </span>
            </div>

            <h2 className="font-display font-black text-white text-3xl sm:text-5xl uppercase tracking-tighter leading-none italic">
              A PREMIUM SANCTUARY <br />
              IN THE HEART OF <span className="text-stroke-white not-italic">VADODARA</span>.
            </h2>

            <p className="text-gray-300 text-sm sm:text-base mt-6 leading-relaxed">
              At **Revolution Fitness (રિવોલ્યુશન ફિટનેસ)**, we believe a physical transformation goes far beyond dropping weight or loading barbells. It is about restructuring your neurological capability, raising daily vitality, and building absolute self-confidence. 
            </p>

            <p className="text-gray-400 text-xs sm:text-sm mt-3 leading-relaxed">
              Serving hundreds of fitness enthusiasts, corporate professionals, and sports athletes across Harni, Warasiya, and greater Vadodara, we have designed an uncompromising environment equipped with high-performance imported equipment, custom clean air ventilation loops, and expert coaching models designed to force physical success.
            </p>

            {/* Micro Checkmarks */}
            <div className="grid sm:grid-cols-2 gap-3.5 mt-8">
              {highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <div className="mt-1 bg-neon-red/10 border border-neon-red px-0.5 py-0.5 rounded-none text-neon-red">
                    <Check size={12} strokeWidth={3} />
                  </div>
                  <span className="text-xs sm:text-sm text-gray-300 font-bold uppercase tracking-wider leading-tight">
                    {highlight}
                  </span>
                </div>
              ))}
            </div>

            {/* Core Pillars */}
            <div className="grid md:grid-cols-3 gap-4 mt-8 pt-8 border-t border-white/5">
              {pillars.map((pillar) => (
                <div
                  key={pillar.id}
                  className={`bg-neutral-900 border ${pillar.color} rounded-none p-4 transition-all duration-300 flex flex-col items-start`}
                >
                  <pillar.icon size={20} className="mb-2" />
                  <h4 className="text-white text-xs font-black uppercase tracking-widest">
                    {pillar.title}
                  </h4>
                  <p className="text-gray-400 text-[11px] mt-1.5 leading-snug font-medium">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
              <button
                onClick={onOpenTrialModal}
                className="w-full sm:w-auto bg-white hover:bg-neon-red hover:text-white hover:border-transparent text-black font-display text-[11px] font-black uppercase tracking-widest px-6 py-4 rounded-none border border-white/10 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                REQUEST FREE VADODARA PASS
                <ArrowRight size={14} />
              </button>
              
              <div className="text-center sm:text-left">
                <p className="text-[10px] text-gray-500 font-mono font-bold uppercase tracking-widest">
                  DIRECT HELPLINE
                </p>
                <a
                  href="tel:+918849289434"
                  className="text-white font-mono text-sm font-black hover:text-neon-red transition-colors"
                >
                  +91 88492 89434
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
