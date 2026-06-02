import React from 'react';
import { motion } from 'motion/react';
import * as LucideIcons from 'lucide-react';
import { FACILITIES } from '../data';

interface FacilitiesProps {
  darkMode: boolean;
}

// Compact, student-friendly one-line supporting subtitles
const shortSubtitles: Record<string, string> = {
  wifi: 'Ultra-fast internet',
  ac: 'Comfortable all day',
  cabins: 'Quiet study desk',
  silent: 'Distraction-free learning',
  seating: 'Ergonomic lumbar support',
  backup: 'Uninterrupted power supply',
  lounge: 'Scenic relaxation deck',
  exams: 'Ideal for UPSC & NEET',
  canteen: 'Tea, Coffee & Desk Snacks',
};

export default function Facilities({ darkMode }: FacilitiesProps) {
  return (
    <section id="facilities" className={`py-16 md:py-20 relative border-t ${
      darkMode ? 'bg-[#06151B] border-[#137A9C]/15' : 'bg-[#F2F5F6] border-neutral-200/60'
    }`}>
      {/* Decorative ambient background with soft academic calm feel */}
      <div className={`absolute top-0 right-1/4 w-[350px] h-[350px] rounded-full filter blur-[100px] pointer-events-none ${
        darkMode ? 'bg-[#0A5D78]/10' : 'bg-[#2F9FC4]/10'
      }`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header - Warm, Academic, Inviting */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
          <span className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full ${
            darkMode 
              ? 'bg-[#137A9C]/15 text-[#2F9FC4]' 
              : 'bg-[#0A5D78]/10 text-[#0A5D78]'
          }`}>
            STUDY AMENITIES
          </span>
          <h2 className={`font-display font-extrabold text-2xl sm:text-3xl md:text-4xl tracking-tight mt-3 mb-3 ${
            darkMode ? 'text-white' : 'text-[#1E293B]'
          }`}>
            A Space Designed for Absolute Concentration
          </h2>
          <p className={`text-xs sm:text-sm max-w-lg mx-auto leading-relaxed ${
            darkMode ? 'text-neutral-400' : 'text-neutral-600'
          }`}>
            Every amenity is optimized to keep your mind calm, your focus sharp, and your study sessions highly productive.
          </p>
        </div>

        {/* Facilities Grid: Compact 2-column mobile grid, 4-column on desktop */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {FACILITIES.map((facility, index) => {
            // Dynamically select Lucide icon
            const IconComponent = (LucideIcons as any)[facility.iconName] || LucideIcons.BookOpen;

            return (
              <motion.div
                key={facility.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className={`flex items-center space-x-2.5 sm:space-x-3 px-3 py-2.5 sm:px-4 sm:py-3.5 h-[76px] sm:h-[84px] rounded-[18px] border transition-all duration-300 ${
                  darkMode
                    ? 'bg-[#0E2831] border-[#137A9C]/15 hover:border-[#2F9FC4]/40 hover:bg-[#11323D]'
                    : 'bg-white border-neutral-200/80 hover:border-[#137A9C]/40 hover:bg-neutral-50 hover:shadow-sm shadow-neutral-100/50'
                }`}
              >
                {/* Left side: Small icon inside soft teal circular container */}
                <div className={`flex-shrink-0 w-8.5 h-8.5 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${
                  darkMode 
                    ? 'bg-[#137A9C]/20 text-[#2F9FC4]' 
                    : 'bg-[#0A5D78]/10 text-[#0a5d78]'
                }`}>
                  <IconComponent size={16} className="sm:w-[18px] sm:h-[18px] stroke-current" strokeWidth={2} />
                </div>

                {/* Right side: Name and Compact supporting text */}
                <div className="flex-1 min-w-0 text-left">
                  <h3 className={`font-sans font-bold text-[12px] sm:text-[14px] leading-tight truncate ${
                    darkMode ? 'text-white' : 'text-[#1E293B]'
                  }`}>
                    {facility.name}
                  </h3>
                  <p className={`text-[10px] sm:text-[11px] font-medium leading-normal mt-0.5 sm:mt-1 truncate ${
                    darkMode ? 'text-neutral-450' : 'text-neutral-505 text-neutral-500'
                  }`}>
                    {shortSubtitles[facility.id] || facility.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
