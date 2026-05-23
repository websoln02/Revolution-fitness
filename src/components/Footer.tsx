import React from "react";
import { Dumbbell, Phone, Mail, MapPin, Star, Sparkles, Copyright } from "lucide-react";

export default function Footer() {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const topOffset = targetElement.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({
        top: topOffset,
        behavior: "smooth"
      });
    }
  };

  const programsLinks = [
    { name: "Strength Training", href: "#programs" },
    { name: "Weight Loss Programs", href: "#programs" },
    { name: "Muscle Building", href: "#programs" },
    { name: "Personal Training", href: "#programs" },
    { name: "HIIT Sessions", href: "#programs" },
    { name: "CrossFit Training", href: "#programs" }
  ];

  const quickLinks = [
    { name: "Meet Our coaches", href: "#trainers" },
    { name: "Weekly schedules", href: "#schedule" },
    { name: "Calculators dashboard", href: "#calculators" },
    { name: "Membership packages", href: "#pricing" },
    { name: "Inside facility gallery", href: "#gallery" },
    { name: "Frequently asked questions", href: "#faq" }
  ];

  return (
    <footer
      id="main-site-footer"
      className="bg-neutral-950 border-t border-white/5 text-gray-400 text-xs py-16 px-4"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        
        {/* Brand Information Segment (4 cols) */}
        <div className="lg:col-span-4 space-y-6 text-left">
          <a
            href="#hero"
            onClick={(e) => handleScrollTo(e, "#hero")}
            className="flex items-center gap-2 group cursor-pointer w-max"
          >
            <div className="bg-neon-red p-2 rounded-lg text-white glow-red group-hover:scale-110 duration-300">
              <Dumbbell className="h-5 w-5 transform -rotate-45" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-lg tracking-wider text-white uppercase leading-none">
                REVOLUTION <span className="text-neon-red">FITNESS</span>
              </span>
              <span className="font-sans text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">
                રિવોલ્યુશન ફિટનેસ
              </span>
            </div>
          </a>

          <p className="text-gray-400 text-xs leading-relaxed max-w-sm">
            Experience the ultimate training environment in Harni, Vadodara. Our premium facility provides elite plate-loaded machinery, highly certified coaches, and custom macro coaching models built for peak physicality.
          </p>

          <div className="flex items-center gap-1 text-gray-500 font-mono text-[10px]">
            <Star size={11} className="text-yellow-400 fill-yellow-400" />
            <span>4.4 ★ (273 member reviews online)</span>
          </div>
        </div>

        {/* Programs Listing Segment (3 cols) */}
        <div className="lg:col-span-3 text-left space-y-4">
          <h4 className="text-white font-display font-bold text-xs uppercase tracking-widest">
            FITNESS DISCIPLINES
          </h4>
          <ul className="space-y-2.5">
            {programsLinks.map((link, idx) => (
              <li key={idx}>
                <a
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className="hover:text-neon-red transition-colors text-gray-400 hover:underline"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links Segments (2 cols) */}
        <div className="lg:col-span-2 text-left space-y-4">
          <h4 className="text-white font-display font-bold text-xs uppercase tracking-widest">
            TRAINING LINKS
          </h4>
          <ul className="space-y-2.5">
            {quickLinks.map((link, idx) => (
              <li key={idx}>
                <a
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className="hover:text-neon-red transition-colors text-gray-400 uppercase text-[10px] tracking-wider hover:underline"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact details summary (3 cols) */}
        <div className="lg:col-span-3 text-left space-y-4">
          <h4 className="text-white font-display font-bold text-xs uppercase tracking-widest">
            CONTACT HELPDESK
          </h4>
          <ul className="space-y-3 font-sans">
            <li className="flex items-start gap-2.5 leading-relaxed">
              <MapPin size={15} className="text-neon-red shrink-0 mt-0.5" />
              <span>
                Prayosha Square, 2nd Floor, <br />
                Harni - Warasiya Ring Rd, Vadodara, Gujarat 390006
              </span>
            </li>
            
            <li className="flex items-center gap-2.5">
              <Phone size={14} className="text-electric-blue shrink-0" />
              <a href="tel:+918849289434" className="hover:text-neon-red transition-colors font-mono">
                +91 88492 89434
              </a>
            </li>

            <li className="flex items-center gap-2.5">
              <Mail size={14} className="text-gray-500 shrink-0" />
              <a href="mailto:info@revolutionfitness.in" className="hover:text-neon-red transition-colors font-mono">
                info@revolutionfitness.in
              </a>
            </li>
          </ul>

          {/* Social icons */}
          <div className="pt-4 border-t border-white/5 flex items-center gap-3">
            <span className="text-[9px] text-gray-600 font-mono tracking-widest uppercase block mb-1">CONNECT:</span>
            <div className="flex gap-2">
              {["INSTAGRAM", "YOUTUBE", "FACEBOOK"].map((social) => (
                <a
                  key={social}
                  href="#hero"
                  onClick={(e) => handleScrollTo(e, "#hero")}
                  className="bg-neutral-900 hover:bg-neon-red hover:text-white text-gray-400 px-2 py-1 text-[8px] font-mono font-bold tracking-wider rounded border border-white/5 transition-all"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Underbar Copyright notices */}
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-500">
        <div className="flex items-center gap-1 text-[10px]">
          <Copyright size={12} />
          <span>{new Date().getFullYear()} Revolution Fitness (રિવોલ્યુશન ફિટનેસ). All Rights Reserved.</span>
        </div>
        <div className="flex gap-4 text-[10px]">
          <a href="#hero" onClick={(e) => handleScrollTo(e, "#hero")} className="hover:text-white transition-colors">Safety Terms</a>
          <span>•</span>
          <a href="#hero" onClick={(e) => handleScrollTo(e, "#hero")} className="hover:text-white transition-colors">Privacy Charter</a>
          <span>•</span>
          <span className="text-gray-600 font-mono">POWERED BY ELITE PROGRAMMING</span>
        </div>
      </div>
    </footer>
  );
}
