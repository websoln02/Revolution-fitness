import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HelpCircle, ChevronDown, ChevronUp, Sparkles, MessageSquare } from "lucide-react";
import { FAQS } from "../data";

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0); // open first item by default

  const toggleFAQ = (idx: number) => {
    if (openIdx === idx) {
      setOpenIdx(null);
    } else {
      setOpenIdx(idx);
    }
  };

  return (
    <section id="faq" className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Background visual highlight */}
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-electric-blue/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 bg-neon-red/10 border border-neon-red/20 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-widest text-neon-red uppercase mb-4">
            <HelpCircle size={11} className="text-neon-red" />
            FREQUENTLY ANSWERED QUESTIONS
          </div>
          
          <h2 className="font-display font-black text-white text-3xl sm:text-5xl uppercase tracking-tight">
            QUESTIONS? <span className="text-electric-blue">ASK US FEED</span>
          </h2>
          
          <p className="text-gray-400 text-sm mt-3">
            Check the general operational checklist below. If you have unique physical requirements, reach out directly at the Prayosha Square desk.
          </p>
        </div>

        {/* Accordions Container */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-neutral-900 border border-white/5 hover:border-white/10 rounded-xl overflow-hidden transition-all duration-300"
              >
                
                {/* Accordion clickable header bar */}
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full py-5 px-6 flex items-center justify-between text-left text-white hover:text-neon-red transition-colors focus:outline-none gap-4 cursor-pointer"
                >
                  <span className="font-display font-bold text-sm sm:text-base tracking-wide uppercase">
                    {faq.question}
                  </span>
                  
                  <div className={`p-1.5 rounded-lg bg-neutral-950 text-gray-500 transition-transform duration-300 ${isOpen ? "rotate-180 text-neon-red" : ""}`}>
                    <ChevronDown size={14} />
                  </div>
                </button>

                {/* Animated content expansion */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-gray-300 leading-relaxed border-t border-white/5 bg-neutral-950/40 text-left">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            );
          })}
        </div>

        {/* Global inquiry support banner */}
        <div className="mt-12 text-center p-6 bg-neutral-900 border border-white/5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3.5 text-left">
            <div className="bg-neon-red/10 border border-neon-red/20 p-2.5 rounded-xl text-neon-red shrink-0">
              <MessageSquare size={18} />
            </div>
            <div>
              <h4 className="text-white text-xs sm:text-sm font-bold uppercase tracking-wider">
                Still have operational queries?
              </h4>
              <p className="text-gray-400 text-[11px] sm:text-xs mt-0.5">
                Our support desk coordinates responses within 3 hours. Shoot us a ping on WhatsApp!
              </p>
            </div>
          </div>

          <a
            href="https://wa.me/918849289434"
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
            className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white font-display text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-lg transition-colors inline-flex items-center justify-center gap-1.5 shadow-lg shadow-green-500/10 cursor-pointer"
          >
            PING ON WHATSAPP
          </a>
        </div>

      </div>
    </section>
  );
}
