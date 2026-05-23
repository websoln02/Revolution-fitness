import React, { useState } from "react";
import { motion } from "motion/react";
import { Check, Flame, ShieldAlert, Sparkles, HelpCircle, Layers, X } from "lucide-react";
import { PRICING_PLANS } from "../data";

interface MembershipPlansProps {
  onOpenTrialModal: () => void;
}

export default function MembershipPlans({ onOpenTrialModal }: MembershipPlansProps) {
  const [showComparison, setShowComparison] = useState(false);

  // Features comparison dataset
  const matrix = [
    { name: "Gym Floor & Cardio Access", monthly: "Yes", quarterly: "Yes", annual: "Yes", pt: "Yes", transform: "Yes" },
    { name: "Personal induction session", monthly: "Yes", quarterly: "Yes", annual: "Yes", pt: "Yes", transform: "Yes" },
    { name: "InBody Composition Analytics", monthly: "No", quarterly: "Yes", annual: "Yes", pt: "Yes", transform: "Yes" },
    { name: "Locker & Shower usage", monthly: "Yes", quarterly: "Yes", annual: "Yes", pt: "Yes", transform: "Yes" },
    { name: "Nutrition plan & meal logs", monthly: "No", quarterly: "General", annual: "Structured", pt: "Daily Audited", transform: "Daily Audited" },
    { name: "1-on-1 Fitness Coach", monthly: "No", quarterly: "No", annual: "3 Sessions", pt: "Yes (Daily)", transform: "Yes (Daily)" },
    { name: "Free membership frozen days", monthly: "No", quarterly: "No", annual: "30 Days", pt: "No", transform: "30 Days" },
    { name: "Supplement advice tracker", monthly: "No", quarterly: "No", annual: "No", pt: "Yes", transform: "Yes" },
    { name: "Merchandise gift (Hoodie/Shaker)", monthly: "No", quarterly: "No", annual: "Yes", pt: "Yes", transform: "Yes" },
  ];

  const getAccentClass = (color: string | undefined, isPopular: boolean | undefined) => {
    if (isPopular) return "border-neon-red shadow-[0_0_20px_rgba(255,51,68,0.25)] ring-2 ring-neon-red/30";
    if (color === "blue") return "border-electric-blue/20 hover:border-electric-blue/50";
    if (color === "red") return "border-neon-red/20 hover:border-neon-red/50";
    return "border-white/5 hover:border-white/20";
  };

  return (
    <section id="pricing" className="py-24 bg-luxury-charcoal relative overflow-hidden">
      {/* Visual embellishments */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-electric-blue/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-neon-red/5 rounded-full filter blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-6 h-[2.5px] bg-[#ff1f1f]"></div>
            <span className="label-caps text-[#ff1f1f]">REGISTRATION RATES</span>
          </div>
          
          <h2 className="font-display font-black text-white text-3xl sm:text-5xl uppercase tracking-tighter leading-none italic">
            SELECT YOUR <span className="text-stroke-white text-transparent not-italic font-black">REVOLUTION TIER</span>
          </h2>
          
          <p className="text-gray-400 text-sm sm:text-base mt-4 font-medium">
            Clear, upfront pricing structure with no registration fees or lock-in pressure. Select the duration that syncs safely with your physical targets.
          </p>

          <button
            onClick={() => setShowComparison(!showComparison)}
            className="mt-6 bg-white/5 hover:bg-white/10 text-white font-mono text-xs font-black uppercase py-3 px-6 rounded-none border border-white/10 transition-all cursor-pointer tracking-widest"
          >
            {showComparison ? "CLOSE COMPARISON SYSTEM" : "VIEW DETAILED PLAN MATRIX"}
          </button>
        </div>

        {/* Detailed Comparison Modal/Drawer Block */}
        {showComparison && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16 bg-neutral-900 border border-white/10 rounded-2xl p-4 sm:p-8 overflow-x-auto shadow-2xl relative"
          >
            <button
              onClick={() => setShowComparison(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-white p-2"
              aria-label="Close comparison table"
            >
              <X size={18} />
            </button>
            <h3 className="font-display font-bold text-white text-lg uppercase tracking-wide mb-6 flex items-center gap-2">
              <Sparkles size={16} className="text-neon-red" />
              Inclusions Comparison Matrix
            </h3>
            <table className="w-full text-left border-collapse text-xs select-none min-w-[700px]">
              <thead>
                <tr className="border-b border-white/10 text-gray-400 font-mono uppercase tracking-wider">
                  <th className="py-4">FACILITY FEATURES & INCLUSIONS</th>
                  <th className="py-4">STARTER MONTHLY</th>
                  <th className="py-4 text-neon-red">QUARTERLY PROGRESSIVE</th>
                  <th className="py-4 text-electric-blue">ANNUAL ELITE</th>
                  <th className="py-4">VIP COACHING PT</th>
                  <th className="py-4 text-red-500">TRANSFORMATION PACK</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-gray-300">
                {matrix.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition-all">
                    <td className="py-4 font-semibold text-white">{row.name}</td>
                    <td className="py-4">{row.monthly}</td>
                    <td className="py-4 font-semibold text-neon-red">{row.quarterly}</td>
                    <td className="py-4 font-semibold text-electric-blue">{row.annual}</td>
                    <td className="py-4">{row.pt}</td>
                    <td className="py-4 font-semibold text-white bg-red-600/5">{row.transform}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}

        {/* Pricing Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 items-stretch">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`bg-neutral-900 rounded-none p-6 relative flex flex-col justify-between border transition-all duration-300 hover:-translate-y-1.5 ${getAccentClass(
                plan.accentColor,
                plan.isPopular
              )} group`}
            >
              {/* Popular Glow Tag */}
              {plan.isPopular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-neon-red text-white text-[9px] font-mono font-bold uppercase tracking-widest px-4 py-1 rounded-full glow-red flex items-center gap-1">
                  <Flame size={10} className="fill-white" />
                  MOST POPULAR PLAN
                </div>
              )}

              {/* Top Details */}
              <div>
                <span className="text-gray-500 font-mono text-[10px] font-semibold uppercase tracking-widest leading-none">
                  REVOLUTION PACKAGE
                </span>
                <h3 className="font-display font-black text-white text-lg sm:text-xl uppercase tracking-wider mt-1 group-hover:text-neon-red transition-colors">
                  {plan.name}
                </h3>
                
                <p className="text-gray-400 text-[10px] mt-1.5 leading-snug">
                  {plan.tagline}
                </p>

                {/* Pricing Box */}
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight">{plan.price}</span>
                  <span className="text-gray-500 text-xs font-mono">/ {plan.duration}</span>
                </div>

                {/* Savings Notice */}
                {plan.savings ? (
                  <span className="inline-block mt-1 bg-green-500/10 border border-green-500/20 rounded px-2 py-0.5 text-[10px] font-mono font-bold text-green-400">
                    {plan.savings}
                  </span>
                ) : (
                  <div className="h-6" /> // spacer
                )}

                {/* Feature Bullet Points */}
                <ul className="mt-6 pt-6 border-t border-white/5 space-y-3">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2 text-xs text-gray-300 leading-snug">
                      <Check size={14} className="text-neon-red shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Subscribe CTA block */}
              <div className="mt-8 pt-6 border-t border-white/5">
                <button
                  onClick={onOpenTrialModal}
                  className={`w-full font-display text-xs font-bold uppercase tracking-widest py-3.5 rounded transition-all duration-300 cursor-pointer ${
                    plan.isPopular
                      ? "bg-neon-red text-white hover:bg-neutral-950 hover:text-white border border-transparent hover:border-white/10 shadow-lg hover:shadow-xl"
                      : "bg-white/5 hover:bg-neon-red hover:text-white text-white border border-white/5 hover:border-transparent"
                  }`}
                >
                  SECURE PASS
                </button>
                <p className="text-center text-[10px] text-gray-500 font-mono mt-3 uppercase tracking-wider">
                  No hidden tax terms
                </p>
              </div>

            </div>
          ))}
        </div>

        {/* Disclaimer / Additional Note */}
        <div className="text-center mt-12">
          <p className="text-xs text-gray-500 leading-relaxed max-w-xl mx-auto">
            VIP PT and 3-Month Transformation packages include high-tier dietary charts under full professional supervision. Couples and student discounts are available explicitly at the Prayosha Square counter.
          </p>
        </div>

      </div>
    </section>
  );
}
