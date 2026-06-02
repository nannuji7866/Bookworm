import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote, Award } from 'lucide-react';
import { TESTIMONIALS } from '../data';

interface TestimonialsProps {
  darkMode: boolean;
}

export default function Testimonials({ darkMode }: TestimonialsProps) {
  return (
    <section id="testimonials" className={`py-20 md:py-28 relative ${
      darkMode ? 'bg-neutral-900/10' : 'bg-neutral-50/20'
    }`}>
      {/* Background elegant circles */}
      <div className="absolute top-1/2 left-1/3 w-[300px] h-[300px] bg-sun-gold/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-sun-gold mb-3">
            Aspirant Success Stories
          </h2>
          <p className={`font-display font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight ${
            darkMode ? 'text-white' : 'text-neutral-900'
          }`}>
            Empowering Journeys in Himanchal
          </p>
          <div className="h-1.5 w-16 bg-gradient-to-r from-sun-bright to-sun-gold mx-auto mt-6 rounded-full" />
          <p className="text-xs sm:text-sm text-neutral-400 mt-4 leading-relaxed font-sans">
            Read transparent reviews from successful candidates who logged long focus slots inside Sultanpur to achieve their career breakthroughs.
          </p>
        </div>

        {/* Cards Flow Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`p-6 sm:p-8 rounded-3xl border flex flex-col justify-between relative group ${
                darkMode
                  ? 'bg-[#333333]/30 border-neutral-800/80 hover:border-sun-gold/20'
                  : 'bg-white border-neutral-200 hover:border-sun-gold/25 hover:shadow-[0_10px_30px_rgba(0,0,0,0.03)]'
              }`}
            >
              {/* Giant elegant background Quote mark */}
              <div className="absolute top-6 right-6 text-[#137A9C]/10 group-hover:text-[#137A9C]/15 transition-colors pointer-events-none">
                <Quote size={45} strokeWidth={2.5} />
              </div>

              <div>
                {/* 5 Star Assessment */}
                <div className="flex items-center space-x-1 mb-5">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={13} className="fill-[#137A9C] text-[#137A9C]" />
                  ))}
                </div>

                {/* Content Block */}
                <p className={`text-sm leading-relaxed font-sans mb-8 ${
                  darkMode ? 'text-neutral-300' : 'text-neutral-700'
                }`}>
                  "{testimonial.content}"
                </p>
              </div>

              {/* Verified Author profile */}
              <div className="flex items-center space-x-4 border-t border-dashed border-neutral-800/20 pt-5 mt-auto">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-11 h-11 rounded-full object-cover border border-sun-gold/30"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className={`font-display font-bold text-sm ${
                    darkMode ? 'text-white' : 'text-neutral-900'
                  }`}>
                    {testimonial.name}
                  </h4>
                  <p className="text-[10px] sm:text-xs text-sun-gold flex items-center space-x-1 font-sans font-medium mt-0.5">
                    <Award size={12} className="flex-shrink-0" />
                    <span>{testimonial.role}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
