import React from "react";
import { motion } from "motion/react";
import { Star, MessageSquareCode, Award, ShieldCheck } from "lucide-react";
import { REVIEWS } from "../data";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Background overlay details */}
      <div className="absolute top-1/4 right-[2%] w-80 h-80 bg-neon-red/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Title information header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 bg-neon-red/10 border border-neon-red/20 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-widest text-neon-red uppercase mb-4">
            <MessageSquareCode size={11} className="text-neon-red" />
            273+ VERIFIED USER TESTIMONIALS
          </div>
          
          <h2 className="font-display font-black text-white text-3xl sm:text-5xl uppercase tracking-tight">
            TRUSTED BY <span className="text-electric-blue">VADODARA POWER LIFTERS</span>
          </h2>
          
          <p className="text-gray-400 text-sm sm:text-base mt-4">
            Don't trust self-praised marketing lines. Check how active business professionals, medical personnel, and student lifters transformed their strength profiles right here.
          </p>
        </div>

        {/* Masonry-style Grid of Reviews */}
        <div className="grid md:grid-cols-2 gap-6">
          {REVIEWS.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.4 }}
              className="bg-neutral-900 border border-white/5 rounded-2xl p-6 sm:p-8 hover:bg-neutral-900/80 hover:border-neon-red/20 duration-300 flex flex-col justify-between relative overflow-hidden group"
            >
              {/* Graphic background quote */}
              <div className="absolute -right-4 -bottom-6 text-white/5 font-serif text-[120px] leading-none select-none pointer-events-none font-black italic">
                ”
              </div>

              <div>
                {/* Stars and Rating */}
                <div className="flex items-center justify-between gap-4 mb-5 pb-4 border-b border-white/5">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, sIdx) => (
                      <Star
                        key={sIdx}
                        size={15}
                        className={
                          sIdx < review.rating
                            ? "text-yellow-400 fill-yellow-400"
                            : "text-gray-600"
                        }
                      />
                    ))}
                  </div>

                  <span className="text-[10px] text-gray-500 font-mono">
                    {review.date}
                  </span>
                </div>

                {/* Review Review Text */}
                <p className="text-gray-300 text-xs sm:text-sm italic leading-relaxed text-left">
                  "{review.text}"
                </p>
              </div>

              {/* User Bio and specific achievement card */}
              <div className="mt-8 flex items-center justify-between gap-4 pt-4 border-t border-white/5 relative z-10 bg-neutral-950/40 rounded-xl p-3">
                <div className="flex items-center gap-3">
                  <img
                    src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${review.avatarSeed}`}
                    alt={review.name}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full bg-neutral-900 border border-white/10"
                  />
                  <div className="text-left">
                    <div className="text-white text-xs font-bold font-sans uppercase">
                      {review.name}
                    </div>
                    <div className="text-[10px] text-gray-500 font-mono uppercase tracking-wide">
                      Verified Member
                    </div>
                  </div>
                </div>

                {/* Achievement label */}
                <div className="text-right">
                  <span className="inline-flex items-center gap-1 bg-neon-red/10 border border-neon-red/20 rounded px-2 py-0.5 text-[10px] font-mono text-neon-red uppercase font-semibold">
                    <ShieldCheck size={10} className="text-neon-red" />
                    {review.achievement}
                  </span>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Global rating callout summary */}
        <div className="mt-12 bg-neutral-900/40 border border-white/5 rounded-2xl p-6 max-w-xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-6">
          <div className="text-center font-mono">
            <div className="text-4xl font-black text-white">4.4 ★</div>
            <div className="text-[10px] text-gray-500 font-bold uppercase mt-1">273 Verified reviews</div>
          </div>
          <div className="h-[1px] sm:h-12 w-12 sm:w-[1px] bg-white/10" />
          <p className="text-xs text-gray-400 text-center sm:text-left leading-relaxed max-w-sm">
            Our overall rating is compiled honestly across Google Business listings and registered member questionnaires. We represent uncompromising authenticity.
          </p>
        </div>

      </div>
    </section>
  );
}
