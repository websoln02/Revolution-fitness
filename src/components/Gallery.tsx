import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Image, Maximize2, X, Sparkles } from "lucide-react";
import { GALLERY } from "../data";
import { GalleryItem } from "../types";

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  const categories = ["All", "Equipments", "Gym Floor", "Strength", "Cardio", "Clients"];

  const filteredPhotos = activeFilter === "All"
    ? GALLERY
    : GALLERY.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" className="py-24 bg-luxury-charcoal relative overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-neon-red/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 bg-electric-blue/10 border border-electric-blue/20 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-widest text-electric-blue uppercase mb-4">
            <Image size={11} className="text-electric-blue" />
            VISUAL FACILITY PREVIEW
          </div>
          
          <h2 className="font-display font-black text-white text-3xl sm:text-5xl uppercase tracking-tight">
            INSIDE <span className="text-neon-red">REVOLUTION FITNESS</span>
          </h2>
          
          <p className="text-gray-400 text-sm sm:text-base mt-4">
            Experience the luxury dark aesthetic of our training deck. Filter below to inspect specific strength zones, cardio rigs, or active coaching sessions.
          </p>

          {/* Interactive filter tabs */}
          <div className="flex flex-wrap justify-center gap-1.5 mt-8 w-max mx-auto max-w-full">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-3.5 py-1.5 rounded-md text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  activeFilter === cat
                    ? "bg-electric-blue text-white"
                    : "bg-neutral-900 text-gray-400 hover:text-white hover:bg-neutral-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery grid of photos */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={photo.id}
                onClick={() => setSelectedPhoto(photo)}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/5 bg-neutral-950 cursor-pointer shadow-lg"
              >
                {/* Image element */}
                <img
                  src={photo.imgUrl}
                  alt={photo.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 duration-500 transition-transform"
                />

                {/* Dark Hover overlay frame */}
                <div className="absolute inset-0 bg-neutral-950/80 opacity-0 group-hover:opacity-100 duration-300 transition-opacity flex flex-col justify-between p-6 z-10 text-left">
                  
                  {/* Top expand tag icon */}
                  <div className="flex justify-end">
                    <div className="bg-electric-blue text-white p-2.5 rounded-xl glow-blue">
                      <Maximize2 size={15} />
                    </div>
                  </div>

                  {/* Bottom title info */}
                  <div>
                    <span className="text-neon-red font-mono text-[9px] font-bold uppercase tracking-widest block">
                      {photo.category} • PREVIEW
                    </span>
                    <h3 className="font-display font-black text-white text-base tracking-wide uppercase mt-1">
                      {photo.title}
                    </h3>
                  </div>

                </div>

                {/* Always-on subtitle label on mobile screens */}
                <div className="absolute bottom-3 left-3 bg-black/75 px-3 py-1 rounded text-[9px] font-mono text-gray-300 pointer-events-none group-hover:opacity-0 transition-opacity uppercase z-5">
                  {photo.category}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Photorealistic Dark Lightbox zoom Modal */}
        <AnimatePresence>
          {selectedPhoto && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-neutral-900 border border-white/10 rounded-2xl max-w-3xl w-full p-4 text-left relative shadow-2xl overflow-hidden"
              >
                
                {/* Close Button element */}
                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="absolute top-4 right-4 bg-black/75 hover:bg-neon-red text-white font-bold rounded-full p-2.5 transition-colors z-20 cursor-pointer"
                  aria-label="Close Lightbox"
                >
                  <X size={18} />
                </button>

                {/* Heavy display image stage */}
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-neutral-950 border border-white/5">
                  <img
                    src={selectedPhoto.imgUrl}
                    alt={selectedPhoto.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Label context details */}
                <div className="mt-4 pt-2 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-neon-red font-mono text-[10px] font-extrabold uppercase tracking-widest block">
                      {selectedPhoto.category} VIEW CATEGORY
                    </span>
                    <h4 className="font-display font-bold text-white text-lg tracking-wide uppercase mt-0.5">
                      {selectedPhoto.title}
                    </h4>
                  </div>

                  <a
                    href="#contact"
                    onClick={() => setSelectedPhoto(null)}
                    className="bg-white text-black hover:bg-neon-red hover:text-white text-xs font-display font-bold uppercase tracking-wider px-5 py-2.5 rounded transition-all cursor-pointer"
                  >
                    INQUIRE ABOUT EQUIPMENTS
                  </a>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
