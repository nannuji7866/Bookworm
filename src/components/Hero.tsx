import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Clock, ArrowRight, CornerRightDown } from 'lucide-react';
import { BUSINESS_INFO } from '../data';
import heroImage from '../assets/images/bookworm_hero_banner_1780399885569.png';
import Logo from './Logo';

interface HeroProps {
  darkMode: boolean;
  scrollToSection: (id: string) => void;
}

export default function Hero({ darkMode, scrollToSection }: HeroProps) {
  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center justify-center overflow-hidden py-16 md:py-24">
      {/* Background Graphic Overlay with luxury ambient blurred blobs */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="BookWorm Library Premium Interior"
          className="w-full h-full object-cover brightness-[0.35] lg:brightness-[0.4]"
          referrerPolicy="no-referrer"
        />
        {/* Soft yellow/gold elegant ambient glows */}
        <div className="absolute top-1/4 right-[10%] w-[350px] h-[350px] bg-[#0A5D78]/20 rounded-full filter blur-[100px] pointer-events-none animate-pulse duration-1000" />
        <div className="absolute bottom-1/4 left-[5%] w-[400px] h-[400px] bg-[#137A9C]/15 rounded-full filter blur-[120px] pointer-events-none" />
        {/* Overlay Grid to reinforce high-tech/WeWork structure */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-sun-dark/20 to-sun-dark/85 pointer-events-none opacity-80" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Top Tag Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 bg-neutral-900/80 border border-[#0A5D78]/40 rounded-full px-4 py-2 mb-8"
          style={{ marginTop: '-16px' }}
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2F9FC4] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#137A9C]"></span>
          </span>
          <span 
            className="text-white text-xs font-mono tracking-widest uppercase"
            style={{ width: '272.625px', height: '29.9792px' }}
          >
            Sultanpur, Chamba • Now Accepting Enquiries
          </span>
        </motion.div>

        {/* Official BookWorm Logo - Center Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex justify-center mb-10 mx-auto px-4"
        >
          <Logo 
            variant="full" 
            size="md" 
            showTagline={false}
            className="w-full max-w-[280px] sm:max-w-xs md:max-w-sm shadow-2xl border border-white/10 hover:scale-[1.01] transition-transform duration-300"
            style={{
              marginRight: '0px',
              marginBottom: '-12px',
              marginTop: '-4px',
              paddingBottom: '9px',
              paddingTop: '12px',
              paddingLeft: '33px',
              paddingRight: '31px',
              width: '248px'
            }}
            h2Style={{
              marginTop: '-11px',
              height: '26.9792px',
              width: '181.615px',
              fontSize: '17px',
              letterSpacing: '0.08em',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            svgStyle={{
              width: '165.802px'
            }}
          />
        </motion.div>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4 mb-14"
        >
          <button
            onClick={() => scrollToSection('reserve')}
            id="hero-primary-cta"
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#2F9FC4] to-[#137A9C] text-white text-base font-bold font-display rounded-xl shadow-[0_4px_20px_rgba(19,122,156,0.25)] hover:shadow-[0_6px_24px_rgba(19,122,156,0.4)] hover:scale-[1.02] transform transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center space-x-2"
          >
            <span>Reserve Your Seat</span>
            <ArrowRight size={18} strokeWidth={2.5} />
          </button>

          <button
            onClick={() => scrollToSection('plans')}
            id="hero-secondary-cta"
            className="w-full sm:w-auto px-8 py-4 bg-neutral-900/75 hover:bg-neutral-900 border border-neutral-700 hover:border-[#137A9C] text-white text-base font-semibold font-display rounded-xl transition-all flex items-center justify-center space-x-2"
          >
            <span>Explore Passes</span>
            <CornerRightDown size={18} className="text-[#2F9FC4]" />
          </button>
        </motion.div>

        {/* Minimal Bottom Quick Details Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto border-t border-neutral-800/40 pt-10 text-left"
        >
          <div className="flex items-start space-x-3.5">
            <div className="p-2.5 rounded-xl bg-neutral-900/80 border border-neutral-800/80 text-[#137A9C]">
              <MapPin size={20} />
            </div>
            <div>
              <h3 className="text-white text-sm font-semibold font-display">Prime Location</h3>
              <p className="text-xs text-neutral-400 mt-1">Above Hero Agency, 3rd Floor, Sultanpur, Chamba</p>
            </div>
          </div>

          <div className="flex items-start space-x-3.5">
            <div className="p-2.5 rounded-xl bg-neutral-900/80 border border-neutral-800/80 text-[#137A9C]">
              <Clock size={20} />
            </div>
            <div>
              <h3 className="text-white text-sm font-semibold font-display">24×7 Operations</h3>
              <p className="text-xs text-neutral-400 mt-1">Non-stop power backup. Study whenever inspiration strikes.</p>
            </div>
          </div>

          <div className="flex items-start space-x-3.5">
            <div className="p-2.5 rounded-xl bg-neutral-900/80 border border-neutral-800/80 text-[#137A9C]">
              <span className="text-xs font-mono font-bold tracking-widest text-[#2F9FC4] block">1G</span>
            </div>
            <div>
              <h3 className="text-white text-sm font-semibold font-display">Gigabit Intranet</h3>
              <p className="text-xs text-neutral-400 mt-1">Symmetric optical speeds with instant dual-ISP failure bypass.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
