import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MessageSquareCode, Armchair, HelpCircle, X, ChevronUp } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

interface QuickActionsProps {
  darkMode: boolean;
  onSelectTab: (tab: 'home' | 'seats' | 'plans' | 'gallery' | 'profile' | 'canteen') => void;
}

export default function QuickActionsFAB({ darkMode, onSelectTab }: QuickActionsProps) {
  const [isOpen, setIsOpen] = useState(false);

  const actions = [
    {
      id: 'reserve-seat',
      label: 'Interactive Seat Map',
      icon: Armchair,
      color: 'bg-gradient-to-r from-[#2F9FC4] to-[#137A9C] text-white',
      onClick: () => {
        onSelectTab('seats');
        setIsOpen(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    {
      id: 'whatsapp-chat',
      label: 'WhatsApp Admission Officer',
      icon: MessageSquareCode,
      color: 'bg-[#25D366] text-white',
      onClick: () => {
        const text = encodeURIComponent("Hello BookWorm Library Sultanpur! I am looking to secure an active study cabin and pass. Please let me know the availability details.");
        window.open(`https://wa.me/919816402487?text=${text}`, '_blank');
        setIsOpen(false);
      }
    },
    {
      id: 'call-library',
      label: 'Call Support hotline',
      icon: Phone,
      color: 'bg-[#137A9C] text-white',
      onClick: () => {
        window.open(`tel:${BUSINESS_INFO.phone}`, '_self');
        setIsOpen(false);
      }
    }
  ];

  return (
    <div className="fixed bottom-20 right-4 md:right-8 z-50 flex flex-col items-end">
      {/* Backdropped expand triggers */}
      <AnimatePresence>
        {isOpen && (
          <div className="flex flex-col items-end gap-3 mb-3">
            {actions.map((action, idx) => {
              const IconComp = action.icon;
              return (
                <motion.div
                  key={action.id}
                  initial={{ opacity: 0, y: 15, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 15, scale: 0.8 }}
                  transition={{ duration: 0.18, delay: idx * 0.04 }}
                  className="flex items-center gap-2.5 cursor-pointer group"
                  onClick={action.onClick}
                >
                  {/* Tooltip Label */}
                  <span className={`px-2.5 py-1 text-[10px] font-mono font-bold uppercase rounded-lg border shadow-sm select-none transition-all duration-200 ${
                    darkMode 
                      ? 'bg-neutral-900 border-neutral-800 text-neutral-300' 
                      : 'bg-white border-neutral-200 text-neutral-700'
                  }`}>
                    {action.label}
                  </span>

                  {/* Icon Button bubble */}
                  <div className={`w-11 h-11 rounded-full flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all ${action.color}`}>
                    <IconComp size={16} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </AnimatePresence>

      {/* Main Dial Toggle Button */}
      <motion.button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-13 h-13 rounded-full bg-[#137A9C] hover:bg-[#0A5D78] text-white shadow-[0_4px_20px_rgba(19,122,156,0.35)] flex items-center justify-center border border-[#2F9FC4] cursor-pointer transition-shadow"
        aria-label="Quick action speedial list"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X size={18} strokeWidth={2.5} />
            </motion.div>
          ) : (
            <motion.div
              key="trigger"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="flex flex-col items-center justify-center gap-0.5"
            >
              <ChevronUp size={14} className="animate-bounce" />
              <HelpCircle size={15} strokeWidth={2.5} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
