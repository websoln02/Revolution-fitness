import React from "react";
import { motion } from "motion/react";
import { Award, Dumbbell, TrendingUp, Sparkles, Layers, Maximize, HeartPulse, ThumbsUp, CheckCircle } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      id: "wc-1",
      icon: Award,
      title: "Certified Trainers",
      description: "Train under elite internationally certified coaches (K11, ACE, GGA) dedicated to pristine formatting, injury mitigation, and power progression.",
      color: "border-neon-red/10 group-hover:border-neon-red/40"
    },
    {
      id: "wc-2",
      icon: Dumbbell,
      title: "Modern Equipment",
      description: "State-of-the-art plate-loaded mechanical cages, custom heavy dumbbells reaching 50kg, and dedicated multi-angle cable stations.",
      color: "border-electric-blue/10 group-hover:border-electric-blue/40"
    },
    {
      id: "wc-3",
      icon: TrendingUp,
      title: "Personalized Workout Plans",
      description: "Personalized structures custom matching your physical metrics, age limits, hormone parameters, and daily schedule demands.",
      color: "border-white/5 group-hover:border-white/20"
    },
    {
      id: "wc-4",
      icon: Sparkles,
      title: "Motivating Gym Environment",
      description: "Fueled by high-energy surround sound systems, clean red and blue active lighting offsets, and a powerful community atmosphere.",
      color: "border-neon-red/10 group-hover:border-neon-red/40"
    },
    {
      id: "wc-5",
      icon: Layers,
      title: "Flexible Membership Plans",
      description: "Select fluidly between flat monthly passes, value-staged quarterly tiers, or the permanent-transformation elite annual memberships.",
      color: "border-electric-blue/10 group-hover:border-electric-blue/40"
    },
    {
      id: "wc-6",
      icon: Maximize,
      title: "Spacious Workout Area",
      description: "Generous floor spacing at Prayosha Square with dedicated zones for powerlifting, cardio, turf sprints, and comfortable static stretching.",
      color: "border-white/5 group-hover:border-white/20"
    },
    {
      id: "wc-7",
      icon: HeartPulse,
      title: "Transformation Support",
      description: "Dedicated daily checkups, bi-weekly health composition audits, calorie adjustment coaching, and personal lifestyle tracking guides.",
      color: "border-neon-red/10 group-hover:border-neon-red/40"
    },
    {
      id: "wc-8",
      icon: ThumbsUp,
      title: "Trusted by Vadodara Enthusiasts",
      description: "Voted #1 gym in sub-urban Vadodara, averaging an incredible 4.4 ★ across 273+ active registered user reviews online.",
      color: "border-electric-blue/10 group-hover:border-electric-blue/40"
    }
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-luxury-charcoal relative overflow-hidden">
      {/* Background decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-electric-blue/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Title and subtext */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl text-left">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-[2.5px] bg-[#00d4ff]"></div>
              <span className="label-caps text-[#00d4ff]">THE ULTIMATE TRAINING ADVANTAGE</span>
            </div>
            <h2 className="font-display font-black text-white text-3xl sm:text-5xl uppercase tracking-tighter leading-none italic mt-3">
              PREFER <span className="text-stroke-white text-transparent not-italic">REVOLUTION</span>
            </h2>
          </div>
          <div className="max-w-lg text-left md:text-right">
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
              We understand you have choices. That's why we have removed all the limitations, providing high-caliber machinery, expert clinical guidance, and an absolute commitment to your physical transformation.
            </p>
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.4 }}
              className={`bg-neutral-900 border ${feature.color} rounded-none p-6 hover:bg-neutral-900/80 transition-all duration-300 hover:scale-[1.02] group relative overflow-hidden flex flex-col justify-between`}
            >
              {/* Highlight vector block */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-white/5 to-transparent pointer-events-none rounded-none transition-all group-hover:scale-110" />
              
              <div>
                <div className="p-3 bg-white/5 text-neon-red h-12 w-12 rounded-none flex items-center justify-center mb-6 group-hover:bg-neon-red group-hover:text-black transition-all duration-300">
                  <feature.icon size={20} />
                </div>
                
                <h3 className="font-display font-black text-white text-base tracking-wide uppercase group-hover:text-electric-blue transition-colors duration-300">
                  {feature.title}
                </h3>
                
                <p className="text-gray-400 text-xs mt-3 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Status overlay */}
              <div className="mt-6 flex items-center gap-1 text-[10px] font-mono font-bold text-gray-500 uppercase tracking-widest">
                <CheckCircle size={10} className="text-neon-red" />
                VERIFIED BENEFIT
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Vibe Stats Quote */}
        <div className="mt-16 bg-neutral-900 border border-white/5 rounded-none p-8 relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 opacity-5">
            <Dumbbell size={180} />
          </div>
          <div className="relative z-10 grid md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8">
              <h4 className="font-display font-black text-white text-xl uppercase tracking-wider italic">
                EXPERIENCE THE UNCOMPROMISING ZONE IN HARNI, VADODARA
              </h4>
              <p className="text-gray-400 text-xs sm:text-sm mt-2 leading-relaxed font-medium">
                Looking for a premium environment that matches your workout intensity? Stop delay and book an active test workout pass today. Check how elite lifters build power.
              </p>
            </div>
            <div className="md:col-span-4 flex justify-start md:justify-end">
              <a
                href="#contact"
                className="bg-white hover:bg-neon-red hover:text-white text-black font-display font-black text-xs uppercase tracking-widest px-8 py-4 rounded-none transition-all duration-300 text-center w-full md:w-auto hover:shadow-lg"
              >
                BOOK TEST SESSION
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
