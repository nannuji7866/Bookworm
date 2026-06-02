import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ZoomIn, X, ChevronRight, CornerDownRight } from 'lucide-react';
import { GALLERY_IMAGES } from '../data';
import { GalleryImage } from '../types';

interface GalleryProps {
  darkMode: boolean;
}

export default function Gallery({ darkMode }: GalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'workspace' | 'terrace'>('all');
  const [activeLightbox, setActiveLightbox] = useState<GalleryImage | null>(null);

  const categories = [
    { label: 'All Zones', value: 'all' as const },
    { label: 'Aspirants Workspace', value: 'workspace' as const },
    { label: 'Mountain View Terrace', value: 'terrace' as const },
  ];

  const filteredImages = selectedCategory === 'all'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter(img => img.category === selectedCategory);

  return (
    <section id="gallery" className={`py-20 md:py-28 relative ${
      darkMode ? 'bg-neutral-900/20' : 'bg-neutral-50/50'
    }`}>
      <div className="absolute bottom-0 right-1/4 w-[350px] h-[350px] bg-sun-gold/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Gallery Title Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16">
          <div className="max-w-xl">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-sun-gold mb-3">
              Explore Our Environment
            </h2>
            <p className={`font-display font-extrabold text-3xl sm:text-4xl tracking-tight leading-tight ${
              darkMode ? 'text-white' : 'text-neutral-900'
            }`}>
              A Glimpse into Chamba's Premium Study Temple
            </p>
            <p className="text-xs sm:text-sm text-neutral-400 mt-3 font-sans leading-relaxed">
              Slide and tap to preview real-time captures of our quiet individual desk units, curated reference shelves, and mountain balcony.
            </p>
          </div>

          {/* Filtering Categories */}
          <div className="flex items-center flex-wrap gap-2 mt-6 md:mt-0 font-display">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`py-2 px-4.5 text-xs font-semibold rounded-full border transition-all ${
                  selectedCategory === cat.value
                    ? 'bg-sun-gold border-sun-gold text-sun-dark shadow-md shadow-sun-gold/15'
                    : darkMode
                      ? 'border-neutral-800 bg-neutral-900/60 text-neutral-300 hover:border-neutral-700 hover:text-white'
                      : 'border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300 hover:text-neutral-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Dynamic Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4 }}
                onClick={() => setActiveLightbox(image)}
                className={`rounded-2xl border overflow-hidden group cursor-pointer transition-all duration-300 relative ${
                  darkMode
                    ? 'border-neutral-800/80 bg-[#333333]/30 hover:border-sun-gold/30'
                    : 'border-neutral-200 bg-white hover:border-sun-gold/30'
                }`}
              >
                {/* Image Aspect Box */}
                <div className="aspect-[4/3] overflow-hidden bg-neutral-900 relative">
                  <img
                    src={image.imageUrl}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-[0.88] group-hover:brightness-100"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle Premium Blur Hover Layer */}
                  <div className="absolute inset-0 bg-neutral-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="p-3.5 rounded-full bg-sun-gold text-sun-dark shadow-md scale-75 group-hover:scale-100 transition-transform duration-300">
                      <ZoomIn size={18} />
                    </div>
                  </div>

                  <span className="absolute top-3.5 left-3.5 bg-neutral-900/90 border border-neutral-800 text-[10px] text-sun-bright font-mono px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {image.category === 'workspace' ? 'Workspace' : 'Mountain Terrace'}
                  </span>
                </div>

                {/* Info block */}
                <div className="p-5">
                  <h3 className={`font-display font-semibold text-base mb-1.5 ${
                    darkMode ? 'text-white' : 'text-neutral-900'
                  }`}>
                    {image.title}
                  </h3>
                  <p className="text-xs text-neutral-400 font-sans leading-relaxed">
                    {image.description}
                  </p>
                  <div className="mt-3.5 flex items-center text-xs font-semibold text-sun-gold group-hover:text-sun-bright font-display space-x-1">
                    <span>Enlarge Overview</span>
                    <ChevronRight size={13} className="transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic Lightbox Modal Popup */}
        <AnimatePresence>
          {activeLightbox && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-100 bg-neutral-950/95 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setActiveLightbox(null)}
            >
              <button
                className="absolute top-6 right-6 p-2 rounded-full bg-neutral-800 text-white hover:bg-neutral-700 transition-all border border-neutral-700"
                onClick={() => setActiveLightbox(null)}
                aria-label="Close Lightbox"
              >
                <X size={20} />
              </button>

              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="bg-neutral-900 border border-neutral-800 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl relative"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="grid grid-cols-1 md:grid-cols-12">
                  <div className="md:col-span-8 aspect-video md:aspect-auto md:h-[500px] bg-neutral-950">
                    <img
                      src={activeLightbox.imageUrl}
                      alt={activeLightbox.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="md:col-span-4 p-6 flex flex-col justify-between bg-[#202020]">
                    <div>
                      <span className="font-mono text-[10px] text-sun-bright uppercase tracking-widest border border-sun-bright/30 bg-sun-bright/5 px-2.5 py-1 rounded">
                        {activeLightbox.category === 'workspace' ? 'Indoor Cabins' : 'Mountain Patio'}
                      </span>
                      <h3 className="font-display font-extrabold text-xl text-white mt-4 mb-3 leading-snug">
                        {activeLightbox.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-sans mb-4">
                        {activeLightbox.description}
                      </p>
                      
                      <div className="border-t border-neutral-800/80 pt-4 mt-4 text-[11px] text-neutral-400 space-y-2 font-sans">
                        <div className="flex items-center space-x-2">
                          <CornerDownRight size={12} className="text-sun-gold" />
                          <span>Strictly Monitored & Managed</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CornerDownRight size={12} className="text-sun-gold" />
                          <span>Dedicated Clean Desk Policy</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CornerDownRight size={12} className="text-sun-gold" />
                          <span>24×7 Active In Sultanpur</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-neutral-800/80">
                      <button
                        onClick={() => {
                          setActiveLightbox(null);
                          const el = document.getElementById('reserve');
                          if (el) el.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="w-full py-3 bg-sun-gold hover:bg-sun-bright text-sun-dark font-display font-bold text-xs tracking-wider uppercase rounded-xl transition-all shadow-md"
                      >
                        Reserve Cabin Now
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
