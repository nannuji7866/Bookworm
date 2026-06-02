import React from 'react';
import { Home, Armchair, CreditCard, Coffee, Image, User } from 'lucide-react';

interface BottomNavProps {
  darkMode: boolean;
  activeTab: 'home' | 'seats' | 'plans' | 'gallery' | 'profile' | 'canteen';
  setActiveTab: (tab: 'home' | 'seats' | 'plans' | 'gallery' | 'profile' | 'canteen') => void;
  selectedSeat?: string;
  selectedPlan?: string;
}

export default function BottomNav({ 
  darkMode, 
  activeTab, 
  setActiveTab,
  selectedSeat,
  selectedPlan
}: BottomNavProps) {
  
  const navItems = [
    { id: 'home' as const, label: 'Home', icon: Home },
    { id: 'seats' as const, label: 'Seats', icon: Armchair, badge: selectedSeat },
    { id: 'plans' as const, label: 'Plans', icon: CreditCard, badge: selectedPlan ? '✓' : undefined },
    { id: 'canteen' as const, label: 'Café', icon: Coffee },
    { id: 'gallery' as const, label: 'Gallery', icon: Image },
    { id: 'profile' as const, label: 'Profile', icon: User },
  ];

  return (
    <div className={`md:hidden fixed bottom-0 left-0 right-0 z-50 transition-all duration-300 border-t ${
      darkMode 
        ? 'bg-sun-dark/95 border-neutral-800 text-sun-light' 
        : 'bg-white/95 border-neutral-200 text-neutral-800'
    } backdrop-blur-lg pb-[safe-area-inset-bottom]`}>
      
      {/* Bottom Nav Bar Shell */}
      <div className="flex justify-around items-center h-16 px-2">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          const IconComponent = item.icon;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="flex flex-col items-center justify-center w-16 h-14 relative group rounded-xl transition-all active:scale-90"
              aria-label={`Navigate to ${item.label}`}
            >
              {/* Glowing active bar on top/bottom of selection */}
              {isActive && (
                <div className="absolute top-0 w-8 h-[3px] bg-[#2F9FC4] rounded-full shadow-[0_2px_8px_rgba(47,159,196,0.5)]" />
              )}

              {/* Icon component with status badge if configured */}
              <div className={`relative p-1.5 transition-all duration-300 ${
                isActive 
                  ? 'text-[#2F9FC4] scale-110' 
                  : darkMode 
                    ? 'text-neutral-400 group-hover:text-neutral-200' 
                    : 'text-neutral-500 group-hover:text-neutral-900'
              }`}>
                <IconComponent size={21} strokeWidth={isActive ? 2.3 : 1.8} />
                
                {/* Visual badge indicator (such as seat selected) */}
                {item.badge && (
                  <span className="absolute -top-0.5 -right-0.5 flex h-4.5 min-w-4.5 px-1 items-center justify-center rounded-full bg-[#2F9FC4] text-[#0F1115] text-[8px] font-mono font-bold border border-sun-dark shadow-sm">
                    {item.badge}
                  </span>
                )}
              </div>

              {/* Label text */}
              <span className={`text-[9px] font-display font-medium tracking-wide mt-0.5 transition-colors ${
                isActive 
                  ? 'text-[#2F9FC4] font-bold' 
                  : darkMode 
                    ? 'text-neutral-500' 
                    : 'text-neutral-500'
              }`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
