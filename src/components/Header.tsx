import React from 'react';
import { Moon, Sun, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data';
import Logo from './Logo';

interface HeaderProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  activeTab: 'home' | 'seats' | 'plans' | 'gallery' | 'profile' | 'canteen';
  setActiveTab: (tab: 'home' | 'seats' | 'plans' | 'gallery' | 'profile' | 'canteen') => void;
}

export default function Header({ 
  darkMode, 
  toggleDarkMode, 
  activeTab, 
  setActiveTab 
}: HeaderProps) {

  const menuItems = [
    { label: 'Home', id: 'home' as const },
    { label: 'Seat Map', id: 'seats' as const },
    { label: 'Plans', id: 'plans' as const },
    { label: 'Café Pantry', id: 'canteen' as const },
    { label: 'Gallery', id: 'gallery' as const },
    { label: 'Student Profile', id: 'profile' as const },
  ];

  const handleNavClick = (id: 'home' | 'seats' | 'plans' | 'gallery' | 'profile' | 'canteen') => {
    setActiveTab(id);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 border-b ${
      darkMode 
        ? 'bg-sun-dark/80 border-neutral-800 text-sun-light' 
        : 'bg-white/80 border-neutral-200 text-neutral-800'
    } backdrop-blur-md`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand Logo & Accent */}
        <div 
          onClick={() => handleNavClick('home')} 
          className="flex items-center space-x-2 sm:space-x-3 cursor-pointer group flex-shrink-0"
        >
          {/* Custom SVG logo representing physical pillars and study workspace */}
          <div className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 flex items-center justify-center rounded-xl bg-[#0A5D78] text-white overflow-hidden shadow-md group-hover:scale-105 transition-transform duration-300">
            <Logo variant="iconOnly" className="w-7.5 h-7.5 sm:w-8 sm:h-8 md:w-9 md:h-9" darkMode={true} />
          </div>
          <div className="flex flex-col justify-center min-w-0">
            <div className="flex items-center space-x-1">
              <span className={`font-display font-bold text-base sm:text-base md:text-lg tracking-wider whitespace-nowrap ${darkMode ? 'text-[#2F9FC4]' : 'text-[#0A5D78]'}`}>BOOKWORM</span>
              <span className="font-sans font-light text-[10px] sm:text-xs tracking-widest opacity-80 uppercase hidden sm:inline whitespace-nowrap">Library</span>
            </div>
            <p className={`text-[7.5px] sm:text-[9.5px] font-display font-medium tracking-widest uppercase whitespace-nowrap ${darkMode ? 'text-white/60' : 'text-[#137A9C]'}`}>
              Curiosity Meets Knowledge
            </p>
          </div>
        </div>

        {/* Desktop Navigation Tabs */}
        <nav className="hidden md:flex items-center space-x-6">
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-1.5 rounded-lg text-sm font-display font-medium tracking-wide transition-all duration-200 cursor-pointer ${
                  isActive 
                    ? 'text-[#2F9FC4] bg-[#137A9C]/10 shadow-sm' 
                    : darkMode 
                      ? 'text-neutral-400 hover:text-[#2F9FC4]' 
                      : 'text-neutral-600 hover:text-[#137A9C]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Control Actions (Compact design optimized for high fidelity) */}
        <div className="flex items-center space-x-2.5">
          {/* Quick Phone Call Trigger */}
          <a
            href={`tel:${BUSINESS_INFO.phone}`}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold tracking-wide transition-all ${
              darkMode
                ? 'border-neutral-800 bg-neutral-900/60 text-white hover:border-[#2F9FC4]'
                : 'border-neutral-200 bg-neutral-50 text-neutral-900 hover:border-[#137A9C]'
            }`}
          >
            <Phone size={12} className="text-[#137A9C] animate-pulse" />
            <span className="hidden sm:inline">+91 98164 02487</span>
            <span className="sm:hidden text-[10px]">Call Support</span>
          </a>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleDarkMode}
            id="theme-toggler"
            className={`p-2.5 rounded-full transition-all duration-300 cursor-pointer ${
              darkMode 
                ? 'bg-neutral-800 text-[#2F9FC4] hover:bg-neutral-700' 
                : 'bg-neutral-100 text-[#137A9C] hover:bg-neutral-200'
            }`}
            aria-label="Toggle visual theme"
          >
            {darkMode ? <Sun size={15} /> : <Moon size={15} className="text-neutral-700" />}
          </button>
        </div>
      </div>
    </header>
  );
}
