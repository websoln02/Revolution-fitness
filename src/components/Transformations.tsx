import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Flame, Star, Award, Sparkles, ChevronLeft, ChevronRight, HelpCircle } from "lucide-react";
import { TRANSFORMATIONS } from "../data";

export default function Transformations() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0-100)

  const activeItem = TRANSFORMATIONS[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TRANSFORMATIONS.length);
    setSliderPosition(50); // reset slider
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TRANSFORMATIONS.length) % TRANSFORMATIONS.length);
    setSliderPosition(50); // reset slider
  };

  const stats = [
    { label: "Total Fat Loss Shredded", value: "2,450+ Kg" },
    { label: "Muscle Gain Journeys Completed", value: "380+ Clients" },
    { label: "Average Client Timeline", value: "12-16 Weeks" },
    { label: "Strength Enhancement Index", value: "+80%" }
  ];

  return (
    <section id="transformations" className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Background visual nodes */}
      <div className="absolute top-1/4 right-[5%] w-96 h-96 bg-neon-red/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-[5%] w-96 h-96 bg-electric-blue/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 z-10 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 bg-electric-blue/10 border border-electric-blue/20 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-widest text-electric-blue uppercase mb-4">
            <Sparkles size={12} className="text-electric-blue animate-pulse" />
            PROOF OF TRANSFORMATION
          </div>
          
          <h2 className="font-display font-black text-white text-3xl sm:text-5xl uppercase tracking-tight">
            REAL PEOPLE. <span className="text-neon-red">REAL RESULTS.</span>
          </h2>
          
          <p className="text-gray-400 text-sm sm:text-base mt-4">
            View the mind-blowing progress loops executed by our lifters. Drag the interactive vertical divider back and forth to inspect their physical change.
          </p>
        </div>

        {/* Dynamic Statistics Ribbon */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, sIdx) => (
            <div
              key={sIdx}
              className="bg-neutral-900 border border-white/5 rounded-xl p-5 hover:border-white/10 transition-colors"
            >
              <div className="text-xs text-gray-500 font-mono uppercase tracking-wider">{stat.label}</div>
              <div className="text-xl sm:text-2xl font-display font-black text-white mt-1 uppercase font-mono tracking-wide">
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Carousel + Interactive Slider Box */}
        <div className="grid lg:grid-cols-12 gap-12 items-center bg-neutral-900/60 border border-white/5 rounded-3xl p-6 sm:p-8 xl:p-12 backdrop-blur-sm">
          
          {/* Left Block: Interactive image slider (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-center">
            
            {/* Nav Arrows inside image stage */}
            <div className="w-full flex items-center justify-between gap-4 mb-4">
              <button
                onClick={handlePrev}
                className="bg-neutral-900/90 border border-white/10 text-white p-2.5 rounded-full hover:bg-neon-red transition-all duration-300 hover:scale-110 flex items-center justify-center cursor-pointer"
                aria-label="Previous story"
              >
                <ChevronLeft size={20} />
              </button>
              <span className="font-mono text-xs text-gray-400 font-bold uppercase tracking-widest">
                STORY {currentIndex + 1} OF {TRANSFORMATIONS.length}
              </span>
              <button
                onClick={handleNext}
                className="bg-neutral-900/90 border border-white/10 text-white p-2.5 rounded-full hover:bg-neon-red transition-all duration-300 hover:scale-110 flex items-center justify-center cursor-pointer"
                aria-label="Next story"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Slider Container Screen */}
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 select-none group">
              
              {/* Underneath Frame: FIRST STATE (BEFORE) */}
              <div className="absolute inset-0 z-10 w-full h-full bg-neutral-950">
                <img
                  src={activeItem.beforeImg}
                  alt="Fat Loss Journey BEFORE State"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover pointer-events-none"
                />
                
                {/* Before text label */}
                <span className="absolute top-4 left-4 bg-black/80 text-white border border-white/10 rounded px-3 py-1 text-xs font-mono tracking-widest font-bold uppercase z-30">
                  BEFORE STATE
                </span>
              </div>

              {/* Overlying Frame: AFTER STATE (AFTER) */}
              <div
                className="absolute inset-0 z-20 w-full h-full pointer-events-none"
                style={{
                  clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`
                }}
              >
                <img
                  src={activeItem.afterImg}
                  alt="Fat Loss Journey AFTER State"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                
                {/* After text label */}
                <span className="absolute top-4 right-4 bg-neon-red text-white rounded px-3 py-1 text-xs font-mono tracking-widest font-bold uppercase z-30">
                  SHREDDED METRIC (AFTER)
                </span>
              </div>

              {/* Range Element: controls positioning */}
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPosition}
                onChange={(e) => setSliderPosition(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30 pointer-events-auto"
                aria-label="Compare Before and After pictures"
              />

              {/* Handle Bar line */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-neon-red z-20 pointer-events-none shadow-[0_0_15px_#ff3344]"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Drag Bubble button handle */}
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-neon-red border-2 border-white flex items-center justify-center shadow-lg text-white">
                  <span className="font-mono text-[9px] font-bold select-none text-white tracking-tighter">DRAG</span>
                </div>
              </div>

            </div>

            {/* Instruction tooltip */}
            <div className="mt-4 flex items-center gap-1.5 text-xs text-gray-500">
              <HelpCircle size={13} className="text-electric-blue" />
              <span>Hover anywhere on the box and drag your cursor left-to-right to inspect progress.</span>
            </div>

          </div>

          {/* Right Block: Personal transformation story details (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-center text-left">
            <span className="text-xs bg-neon-red/10 border border-neon-red/20 rounded px-2.5 py-1 text-neon-red w-max font-mono tracking-widest font-bold uppercase">
              {activeItem.category} • Timeline: {activeItem.duration}
            </span>

            <h3 className="font-display font-black text-white text-2xl sm:text-3xl uppercase tracking-wide mt-4">
              {activeItem.name}
            </h3>
            
            <p className="text-gray-400 font-mono text-xs font-bold leading-none mt-1">
              Age: {activeItem.age} Years • Registered in Vadodara
            </p>

            {/* Big highlighting badge */}
            <div className="mt-5 p-4 rounded-xl bg-gradient-to-r from-neon-red/10 to-transparent border-l-4 border-neon-red">
              <div className="text-white font-mono text-sm uppercase tracking-wider font-extrabold flex items-center gap-2">
                <Flame size={16} className="text-neon-red animate-pulse" />
                {activeItem.highlight}
              </div>
              <div className="text-gray-300 text-xs mt-1.5 font-sans leading-relaxed">
                {activeItem.achievement}
              </div>
            </div>

            <p className="text-gray-300 text-xs sm:text-sm mt-6 leading-relaxed bg-white/5 border border-white/5 rounded-xl p-4 italic">
              "{activeItem.story}"
            </p>

            <div className="mt-8 flex items-center gap-4">
              <button
                onClick={handlePrev}
                className="bg-neutral-800 border border-white/5 hover:border-white/15 px-3 py-1.5 rounded text-xs text-white uppercase font-bold tracking-wider hover:bg-neutral-800/80 cursor-pointer"
              >
                Prev Story
              </button>
              
              <button
                onClick={handleNext}
                className="bg-white text-black hover:bg-neon-red hover:text-white px-4 py-1.5 rounded text-xs font-display font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Next Story
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
