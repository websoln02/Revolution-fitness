import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, Clock, User, X, Flame, Sparkles, Check } from "lucide-react";
import { BLOG_POSTS } from "../data";
import { BlogPost } from "../types";

export default function BlogTips() {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  return (
    <section id="blog-tips" className="py-24 bg-luxury-charcoal relative overflow-hidden">
      {/* Subtle decorations */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-electric-blue/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 bg-neon-red/10 border border-neon-red/20 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-widest text-neon-red uppercase mb-4">
            <BookOpen size={11} className="text-neon-red" />
            EVOLUTION ACADEMY
          </div>
          
          <h2 className="font-display font-black text-white text-3xl sm:text-5xl uppercase tracking-tight">
            WORKOUT TIPS & <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-red to-white">SCIENCE</span>
          </h2>
          
          <p className="text-gray-400 text-sm sm:text-base mt-4">
            We reject gym-lore superstitions. Learn the direct clinical physics of muscle tension, optimal hormone peaking, and sustainable metabolic shredding.
          </p>
        </div>

        {/* Blog Post cards list */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              className="bg-neutral-900 border border-white/5 rounded-2xl overflow-hidden hover:border-electric-blue/30 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                {/* Image Stage */}
                <div className="relative aspect-[16/9] overflow-hidden bg-neutral-950">
                  <img
                    src={post.imgUrl}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-neutral-950 text-white text-[10px] font-mono font-bold uppercase rounded px-2.5 py-1 border border-white/10">
                    {post.category}
                  </span>
                </div>

                {/* Body Details */}
                <div className="p-6 text-left">
                  <div className="flex items-center gap-3 text-[10px] text-gray-500 font-mono">
                    <span className="flex items-center gap-1">
                      <Clock size={11} />
                      {post.readTime}
                    </span>
                    <span>•</span>
                    <span>{post.date}</span>
                  </div>

                  <h3 className="font-display font-black text-white text-base uppercase tracking-normal leading-snug mt-3 group-hover:text-electric-blue transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-gray-400 text-xs mt-3 leading-relaxed">
                    {post.summary}
                  </p>
                </div>
              </div>

              {/* Action read more */}
              <div className="p-6 pt-0 text-left border-t border-white/5 mt-4">
                <button
                  onClick={() => setActivePost(post)}
                  className="mt-4 text-xs font-mono font-bold text-white group-hover:text-neon-red hover:underline uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                >
                  READ ARTICLES DETAILS
                  <span>→</span>
                </button>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Detailed Modal Reader */}
        <AnimatePresence>
          {activePost && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-neutral-900 border border-white/10 rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 text-left relative shadow-2xl relative"
              >
                {/* Close Button */}
                <button
                  onClick={() => setActivePost(null)}
                  className="absolute top-4 right-4 bg-black/45 hover:bg-neon-red border border-white/10 hover:border-transparent rounded-full p-2 text-gray-400 hover:text-white transition-colors cursor-pointer"
                  aria-label="Close article"
                >
                  <X size={18} />
                </button>

                {/* Tag / Meta */}
                <span className="text-[10px] bg-electric-blue text-white font-mono font-bold uppercase rounded px-2.5 py-1">
                  {activePost.category}
                </span>

                <div className="flex items-center gap-3 text-xs text-gray-400 font-mono mt-4">
                  <span>Date: {activePost.date}</span>
                  <span>•</span>
                  <span>Read Time: {activePost.readTime}</span>
                </div>

                {/* Article Image cover */}
                <div className="relative aspect-[16/9] rounded-lg overflow-hidden border border-white/5 my-5 bg-neutral-950">
                  <img
                    src={activePost.imgUrl}
                    alt={activePost.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Title */}
                <h3 className="font-display font-black text-white text-xl sm:text-2xl uppercase tracking-wide leading-tight">
                  {activePost.title}
                </h3>

                {/* Content body formatted */}
                <p className="text-gray-300 text-sm mt-5 leading-relaxed bg-white/5 border border-white/5 rounded-xl p-4 sm:p-6 font-normal">
                  {activePost.content}
                </p>

                {/* Core Action points banner summary */}
                <div className="mt-6 p-4 rounded-xl border border-neon-red/20 bg-neon-red/5">
                  <div className="text-white text-xs font-mono font-extrabold uppercase flex items-center gap-1.5 mb-2.5">
                    <Flame size={13} className="text-neon-red animate-pulse" />
                    ACADEMY ACTION TAKEAWAY
                  </div>
                  <ul className="space-y-2 text-xs text-gray-300">
                    <li className="flex items-start gap-2">
                      <Check size={13} className="text-green-400 mt-0.5 shrink-0" />
                      <span>Respect the biological rest intervals; muscles heal during deep sleep.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check size={13} className="text-green-400 mt-0.5 shrink-0" />
                      <span>Track every set, weight weight ratio, and hydration quantity.</span>
                    </li>
                  </ul>
                </div>

                {/* Back button */}
                <div className="mt-8 flex justify-end">
                  <button
                    onClick={() => setActivePost(null)}
                    className="bg-white hover:bg-neon-red hover:text-white text-black font-display text-xs font-bold uppercase tracking-widest px-6 py-2.5 rounded transition-all cursor-pointer"
                  >
                    CLOSE WINDOW
                  </button>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
