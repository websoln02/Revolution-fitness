import React from "react";
import { Phone, Clock, Star, Zap } from "lucide-react";

export default function AnnouncementBar() {
  return (
    <div
      id="announcement-bar"
      className="bg-neon-red text-black text-[10px] sm:text-[11px] font-black py-2 px-4 sticky top-0 z-50 uppercase tracking-widest shadow-lg"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
        {/* Left Side: Highlight with text styling */}
        <div className="flex items-center gap-2 font-black">
          <Zap size={11} className="fill-black animate-bounce" />
          <span>Transform Your Body Today &mdash; Vadodara's Elite Training Ground</span>
        </div>

        {/* Right Side: Quick Specs & Actions */}
        <div className="flex flex-wrap justify-center items-center gap-4 text-black font-black">
          <div className="flex items-center gap-1">
            <span>Open Till 10 PM</span>
          </div>

          <div className="hidden sm:flex items-center gap-1">
            <span>Call: +91 88492 89434</span>
          </div>

          <div className="flex items-center gap-1">
            <span>273+ Member Reviews ★★★★☆</span>
          </div>
        </div>
      </div>
    </div>
  );
}
