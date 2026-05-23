import React, { useState, useEffect } from "react";
import { Dumbbell, Menu, X, ArrowRight } from "lucide-react";

interface NavbarProps {
  onOpenTrialModal: () => void;
}

export default function Navbar({ onOpenTrialModal }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Programs", href: "#programs" },
    { name: "Why Us", href: "#why-choose-us" },
    { name: "Transformations", href: "#transformations" },
    { name: "Pricing", href: "#pricing" },
    { name: "Timings", href: "#schedule" },
    { name: "Coaches", href: "#trainers" },
    { name: "Tools", href: "#calculators" },
    { name: "Gallery", href: "#gallery" },
    { name: "FAQ", href: "#faq" },
    { name: "Location", href: "#contact" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const topOffset = targetElement.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({
        top: topOffset,
        behavior: "smooth"
      });
    }
  };

  return (
    <header
      id="main-nav-header"
      className={`fixed top-12 left-0 right-0 z-40 transition-all duration-300 px-4 ${
        scrolled
          ? "top-0 py-2.5 bg-neutral-950/90 backdrop-blur-md border-b border-white/5 shadow-lg"
          : "py-4 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo / Title */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, "#hero")}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="bg-neon-red p-2 rounded-none text-white glow-red group-hover:scale-110 transition-transform duration-300">
            <Dumbbell className="h-5 w-5 transform -rotate-45" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-black text-xl md:text-2xl tracking-tighter text-white uppercase italic leading-none">
              REVOLUTION <span className="text-neon-red">FITNESS</span>
            </span>
            <span className="font-sans text-[10px] text-gray-400 font-extrabold tracking-[4px] uppercase leading-none mt-1">
              રિવોલ્યુશન ફિટનેસ
            </span>
          </div>
        </a>

        {/* Desktop menu: Large list because of modular links. We'll show primary ones, or pack them beautifully */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-gray-300 hover:text-white px-2.5 py-1 text-[11px] font-black tracking-widest uppercase transition-colors relative group"
            >
              {link.name}
              <span className="absolute bottom-0 left-2.5 right-2.5 h-0.5 bg-neon-red transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onOpenTrialModal}
            className="border-2 border-white bg-white text-black hover:bg-neon-red hover:text-white hover:border-neon-red px-6 py-2 text-[11px] font-black uppercase transition-all tracking-wider duration-300 cursor-pointer"
          >
            Join Now
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile drawer with slide down */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-neutral-950/95 border-b border-white/10 backdrop-blur-lg shadow-xl max-h-[85vh] overflow-y-auto">
          <nav className="flex flex-col p-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-gray-300 hover:text-white px-4 py-3 text-sm font-bold tracking-wider uppercase rounded-lg hover:bg-white/5 transition-all"
              >
                {link.name}
              </a>
            ))}
            <div className="p-4 border-t border-white/5 flex flex-col gap-2">
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenTrialModal();
                }}
                className="w-full bg-neon-red hover:bg-red-600 text-white font-display text-sm font-bold uppercase py-3 rounded tracking-wider flex items-center justify-center gap-2 shadow-lg"
              >
                JOIN NOW
                <ArrowRight size={16} />
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
