import React, { useState } from "react";
import { motion } from "motion/react";
import { Sparkles, Calculator, CheckCircle, Flame, Dumbbell, TrendingUp, Info } from "lucide-react";

export default function BmiCalorieCalculator() {
  const [activeTab, setActiveTab] = useState<"bmi" | "calorie">("bmi");

  // BMI States
  const [heightCm, setHeightCm] = useState<number>(170);
  const [weightKg, setWeightKg] = useState<number>(70);

  // Calorie States
  const [age, setAge] = useState<number>(26);
  const [gender, setGender] = useState<"m" | "f">("m");
  const [activity, setActivity] = useState<number>(1.55); // 1.2 = Sedentary, 1.375 = Light, 1.55 = Moderate, 1.725 = High, 1.9 = Pro

  // Calculate BMI
  const heightM = heightCm / 100;
  const bmiRaw = weightKg / (heightM * heightM);
  const bmi = Math.round(bmiRaw * 10) / 10;

  const getBmiCategory = (score: number) => {
    if (score < 18.5) {
      return {
        label: "Underweight / Lean",
        color: "text-amber-400 border-amber-400",
        barColor: "bg-amber-400",
        advice: "Recommend our 'Muscle Building' Hypertrophy plans + dedicated Nutrition coaching. Focus on heavy relative weights and structured surpluses."
      };
    } else if (score >= 18.5 && score <= 24.9) {
      return {
        label: "Optimal / Normal Range",
        color: "text-green-400 border-green-400",
        barColor: "bg-green-400",
        advice: "Phenomenal! Select our 'CrossFit Training' or 'Strength Training' modules to sustain agility and peak your athletic output."
      };
    } else if (score >= 25.0 && score <= 29.9) {
      return {
        label: "Overweight / Sturdy",
        color: "text-orange-400 border-orange-400",
        barColor: "bg-orange-400",
        advice: "Optimal zone to begin 'HIIT Sessions' and 'Weight Loss Programs'. Pairing lifting with caloric deficits will reconstruct lean muscle."
      };
    } else {
      return {
        label: "High Mass (Obese)",
        color: "text-neon-red border-neon-red",
        barColor: "bg-neon-red",
        advice: "We highly recommend 'Personal Training' and supervised cardio cycles. Start slowly, protect your knees, and build daily consistency."
      };
    }
  };

  const bmiMeta = getBmiCategory(bmi);

  // Calculate Calorie (BMR / TDEE)
  // Mifflin-St Jeor equation:
  // Male: BMR = 10 * weight (kg) + 6.25 * height (cm) - 5 * age (y) + 5
  // Female: BMR = 10 * weight (kg) + 6.25 * height (cm) - 5 * age (y) - 161
  const bmrBase =
    gender === "m"
      ? 10 * weightKg + 6.25 * heightCm - 5 * age + 5
      : 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
  const bmr = Math.round(bmrBase);
  const tdee = Math.round(bmr * activity);

  return (
    <section id="calculators" className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Background neon dots */}
      <div className="absolute top-1/4 right-[15%] w-72 h-72 bg-neon-red/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 bg-neon-red/10 border border-neon-red/20 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-widest text-neon-red uppercase mb-4">
            <Calculator size={11} className="text-neon-red" />
            INDIVIDUAL BIO-ENGINEERING
          </div>
          
          <h2 className="font-display font-black text-white text-3xl sm:text-5xl uppercase tracking-tight">
            INTERACTIVE <span className="text-electric-blue">FITNESS CALCULATORS</span>
          </h2>
          
          <p className="text-gray-400 text-sm mt-3">
            Unlock your metrics immediately. Understand your structural mass ratios and caloric blueprints to choose the exact path that fits your goals.
          </p>

          {/* Toggle buttons */}
          <div className="flex items-center justify-center gap-1.5 bg-neutral-900 border border-white/5 p-1 rounded-lg mt-8 w-max mx-auto">
            <button
              onClick={() => setActiveTab("bmi")}
              className={`px-5 py-2.5 rounded-md text-xs font-mono font-black uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "bmi"
                  ? "bg-neon-red text-white"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              BMI Mass index
            </button>
            <button
              onClick={() => setActiveTab("calorie")}
              className={`px-5 py-2.5 rounded-md text-xs font-mono font-black uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "calorie"
                  ? "bg-neon-red text-white"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              Caloric needs TDEE
            </button>
          </div>
        </div>

        {/* Calculator Widget Box */}
        <div className="bg-neutral-900 border border-white/5 rounded-2xl p-6 sm:p-10 backdrop-blur-sm shadow-xl">
          {activeTab === "bmi" ? (
            /* BMI UI Grid */
            <div className="grid md:grid-cols-12 gap-8 items-center text-left">
              
              {/* Inputs Column (7 cols) */}
              <div className="md:col-span-7 space-y-6">
                <div>
                  <h3 className="font-display font-extrabold text-white text-base uppercase tracking-wider mb-2">
                    Body Mass Index Tracker
                  </h3>
                  <p className="text-xs text-gray-500 leading-snug">
                    Provide your primary height and mass parameters to see your BMI standing.
                  </p>
                </div>

                {/* Height Input slider */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between font-mono text-xs font-bold uppercase text-gray-300">
                    <span>Height: <span className="text-white">{heightCm} cm</span></span>
                    <span className="text-gray-500">{(heightCm / 30.48).toFixed(1)} Feet</span>
                  </div>
                  <input
                    type="range"
                    min="120"
                    max="220"
                    value={heightCm}
                    onChange={(e) => setHeightCm(Number(e.target.value))}
                    className="w-full accent-neon-red bg-neutral-950 h-1.5 rounded-lg appearance-none cursor-ew-resize"
                  />
                  <div className="flex justify-between text-[10px] text-gray-600 font-mono">
                    <span>120 cm</span>
                    <span>170 cm</span>
                    <span>220 cm</span>
                  </div>
                </div>

                {/* Weight Input slider */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between font-mono text-xs font-bold uppercase text-gray-300">
                    <span>Weight: <span className="text-white">{weightKg} kg</span></span>
                    <span className="text-gray-500">{Math.round(weightKg * 2.204)} Lbs</span>
                  </div>
                  <input
                    type="range"
                    min="40"
                    max="150"
                    value={weightKg}
                    onChange={(e) => setWeightKg(Number(e.target.value))}
                    className="w-full accent-neon-red bg-neutral-950 h-1.5 rounded-lg appearance-none cursor-ew-resize"
                  />
                  <div className="flex justify-between text-[10px] text-gray-600 font-mono">
                    <span>40 kg</span>
                    <span>95 kg</span>
                    <span>150 kg</span>
                  </div>
                </div>
              </div>

              {/* Dynamic Output Column (5 cols) */}
              <div className="md:col-span-5 bg-neutral-950 border border-white/5 rounded-xl p-6 text-center space-y-4">
                <span className="text-[10px] text-gray-500 font-mono font-bold uppercase tracking-widest block">
                  YOUR INDIVIDUAL SCORE
                </span>
                
                {/* Giant Metric Display */}
                <div className="relative inline-flex items-center justify-center">
                  <div className="text-4xl sm:text-5xl font-display font-black text-white font-mono tracking-tighter">
                    {bmi}
                  </div>
                </div>

                {/* Category output label */}
                <div className={`border-2 rounded px-3 py-1 font-mono font-extrabold text-xs uppercase tracking-wide inline-block ${bmiMeta.color}`}>
                  {bmiMeta.label}
                </div>

                {/* Progress bar line representation */}
                <div className="w-full bg-neutral-900 rounded-full h-2 relative overflow-hidden mt-3">
                  <div
                    className={`h-full ${bmiMeta.barColor} transition-all duration-300`}
                    style={{ width: `${Math.min(100, Math.max(10, ((bmi - 15) / 25) * 100))}%` }}
                  />
                </div>
                <div className="flex justify-between text-[8px] text-gray-500 font-mono uppercase mt-1">
                  <span>Under (18.5)</span>
                  <span>Normal (22)</span>
                  <span>Over (25)</span>
                  <span>Obese (30)</span>
                </div>

                {/* Tactical Advice Box */}
                <div className="pt-4 border-t border-white/5 text-left text-xs text-gray-400 leading-snug">
                  <span className="font-bold text-white uppercase tracking-wider block mb-1">Revolution Action Plan:</span>
                  {bmiMeta.advice}
                </div>
              </div>

            </div>
          ) : (
            /* Calorie Needs (TDEE/BMR) UI Grid */
            <div className="grid md:grid-cols-12 gap-8 items-center text-left">
              
              {/* Inputs block (7 cols) */}
              <div className="md:col-span-7 space-y-5">
                <div>
                  <h3 className="font-display font-extrabold text-white text-base uppercase tracking-wider mb-2">
                    Daily Calorie Target Calculator
                  </h3>
                  <p className="text-xs text-gray-500 leading-snug">
                    Define your physiological specifications to isolate your Basal Metabolic speed.
                  </p>
                </div>

                {/* Gender and Age split row */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-gray-400 font-mono font-bold uppercase tracking-widest block">GENDER</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setGender("m")}
                        className={`flex-1 py-2 text-xs font-mono font-bold uppercase rounded border transition-colors cursor-pointer ${
                          gender === "m"
                            ? "bg-electric-blue border-transparent text-white"
                            : "border-white/5 hover:border-white/10 text-gray-400"
                        }`}
                      >
                        MALE
                      </button>
                      <button
                        onClick={() => setGender("f")}
                        className={`flex-1 py-2 text-xs font-mono font-bold uppercase rounded border transition-colors cursor-pointer ${
                          gender === "f"
                            ? "bg-electric-blue border-transparent text-white"
                            : "border-white/5 hover:border-white/10 text-gray-400"
                        }`}
                      >
                        FEMALE
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[10px] text-gray-400 font-mono font-bold uppercase tracking-widest block">AGE ({age} YEARS)</span>
                    <input
                      type="range"
                      min="15"
                      max="75"
                      value={age}
                      onChange={(e) => setAge(Number(e.target.value))}
                      className="w-full accent-electric-blue bg-neutral-950 h-1.5 rounded-lg appearance-none cursor-ew-resize mt-2"
                    />
                  </div>
                </div>

                {/* Active Activity split setting */}
                <div className="space-y-1.5">
                  <span className="text-[10px] text-gray-400 font-mono font-bold uppercase tracking-widest block">WEEKLY EXERCISE INTENSITY</span>
                  <select
                    value={activity}
                    onChange={(e) => setActivity(Number(e.target.value))}
                    className="w-full bg-neutral-950 text-xs text-gray-300 font-sans border border-white/5 rounded p-2.5 focus:border-neon-red outline-none"
                  >
                    <option value={1.2}>Sedentary (Office duty, zero structured gym workouts)</option>
                    <option value={1.375}>Light Active (1-2 days/week simple jogs or yoga)</option>
                    <option value={1.55}>Moderately Active (3-4 days/week hard heavy gym reps)</option>
                    <option value={1.725}>Very Active (5-6 days/week intense weights + continuous HIIT)</option>
                    <option value={1.9}>Elite Athlete / Pro (Double sessions daily or heavy manual duty)</option>
                  </select>
                </div>

                {/* Height/Weight inputs for reference */}
                <div className="p-3 bg-white/5 rounded-lg text-[10px] text-gray-400 flex items-center justify-between">
                  <span>Based on: Height <strong className="text-white font-mono">{heightCm} cm</strong></span>
                  <span>Weight <strong className="text-white font-mono">{weightKg} kg</strong></span>
                  <span>(Configure height/weight using the BMI sliders if needed)</span>
                </div>
              </div>

              {/* Dynamic Output block (5 cols) */}
              <div className="md:col-span-5 bg-neutral-950 border border-white/5 rounded-xl p-6 text-center space-y-4">
                <div>
                  <span className="text-[10px] text-gray-500 font-mono font-bold uppercase tracking-widest block">
                    BASAL METABOLIC SPEED (BMR)
                  </span>
                  <div className="text-2xl font-mono font-black text-white mt-1">
                    {bmr} <span className="text-xs text-gray-500">Kcal/day</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5">
                  <span className="text-[10px] text-gray-500 font-mono font-bold uppercase tracking-widest block">
                    TOTAL EXPEDITION (TDEE)
                  </span>
                  <div className="text-3xl font-mono font-black text-neon-red mt-1">
                    {tdee} <span className="text-xs text-gray-500">Kcal/day</span>
                  </div>
                  <p className="text-[10px] text-gray-400 leading-snug mt-1 max-w-[200px] mx-auto">
                    This represents the calories needed to sustain current weight.
                  </p>
                </div>

                {/* Bulking & Shredding indicators split */}
                <div className="pt-4 border-t border-white/5 text-left space-y-2">
                  <div className="flex justify-between text-xs items-center">
                    <span className="text-gray-400 font-medium">To Melt Belly Fat (Deficit):</span>
                    <strong className="text-green-400 font-mono">{Math.round(tdee - 450)} Kcal</strong>
                  </div>
                  <div className="flex justify-between text-xs items-center">
                    <span className="text-gray-400 font-medium">To Build Muscle (Surplus):</span>
                    <strong className="text-electric-blue font-mono">{Math.round(tdee + 350)} Kcal</strong>
                  </div>
                </div>
              </div>

            </div>
          )}
        </div>

      </div>
    </section>
  );
}
