import React, { useState, useEffect } from "react";
import { Phone, MessageCircle, Zap, ShieldAlert, X } from "lucide-react";

interface FloatingCTAProps {
  onOpenTrialModal: () => void;
}

export default function FloatingCTA({ onOpenTrialModal }: FloatingCTAProps) {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show a helpful chat tooltip after 4 seconds to grab attention
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const handleMobileScrollToJoin = (e: React.MouseEvent) => {
    e.preventDefault();
    const contact = document.querySelector("#contact");
    if (contact) {
      const topOffset = contact.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: topOffset, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* 1. DESKTOP FLOATING WHATSAPP CHAT BULLET */}
      <div className="hidden md:block fixed bottom-6 right-6 z-40 select-none">
        
        {/* Chat Bouncing Tooltip balloon */}
        {showTooltip && (
          <div className="absolute bottom-16 right-0 bg-neutral-900 border border-white/10 rounded-xl p-3.5 shadow-2xl w-60 animate-fade-in text-left text-white relative">
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-white p-1"
              aria-label="Close message"
            >
              <X size={12} />
            </button>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <strong className="text-[10px] font-mono font-bold uppercase tracking-widest text-green-400">
                Vikram Rathod • Head Coach
              </strong>
            </div>
            <p className="text-[11px] text-gray-300 leading-snug font-sans">
              "Hey there! Need macro charts, membership details, or a trial schedule? Chat with me here."
            </p>
          </div>
        )}

        {/* Green WhatsApp Action Bubble */}
        <a
          href="https://wa.me/918849289434"
          target="_blank"
          rel="noopener noreferrer"
          referrerPolicy="no-referrer"
          className="bg-green-500 hover:bg-green-600 text-white p-3.5 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 relative border-2 border-white/20 glow-blue animate-bounce"
          aria-label="Chat with Gym on WhatsApp"
        >
          <MessageCircle size={26} className="fill-white/10" />
        </a>
      </div>

      {/* 2. MOBILE BOTTOM ACTION BAR (Minimum touch target 44px height) */}
      <div className="md:hidden fixed bottom-1.5 left-2 right-2 z-40 select-none bg-neutral-950/95 border border-white/10 rounded-full shadow-2.5xl backdrop-blur-md p-1.5">
        <div className="grid grid-cols-3 gap-1 px-1">
          
          {/* Action A: Call Dial */}
          <a
            href="tel:+918849289434"
            className="flex flex-col items-center justify-center p-2 rounded-full text-gray-300 bg-white/5 active:bg-neon-red/10 active:text-neon-red hover:text-white transition-colors duration-200 h-11"
            aria-label="Call Gymn Helpline"
          >
            <Phone size={16} />
            <span className="text-[8px] font-mono font-bold uppercase mt-1 tracking-wider leading-none">CALL DESK</span>
          </a>

          {/* Action B: WhatsApp Messaging */}
          <a
            href="https://wa.me/918849289434"
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
            className="flex flex-col items-center justify-center p-2 rounded-full text-green-400 bg-white/5 active:bg-green-500/10 transition-colors duration-200 h-11"
            aria-label="Chat on WhatsApp"
          >
            <MessageCircle size={16} />
            <span className="text-[8px] font-mono font-bold uppercase mt-1 tracking-wider leading-none">WHATSAPP</span>
          </a>

          {/* Action C: Instant Join */}
          <button
            onClick={onOpenTrialModal}
            className="flex flex-col items-center justify-center p-2 rounded-full bg-neon-red text-white glow-red active:bg-white active:text-black transition-colors duration-200 h-11 cursor-pointer"
            aria-label="Join Gym or Free trial pass"
          >
            <Zap size={15} className="fill-white" />
            <span className="text-[8px] font-mono font-bold uppercase mt-1 tracking-widest leading-none">JOIN NOW</span>
          </button>

        </div>
      </div>
    </>
  );
}
