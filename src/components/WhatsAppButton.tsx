import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

interface WhatsAppButtonProps {
  darkMode: boolean;
}

export default function WhatsAppButton({ darkMode }: WhatsAppButtonProps) {
  const message = encodeURIComponent(
    'Hello BookWorm Library Chamba! I am visiting your premium web space. ' +
    'I would love to enquire about reserving an individual study cabin slot today. ' +
    'Do you have available spots available? Thank you!'
  );
  
  const whatsappUrl = `https://wa.me/919816402487?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 p-4.5 rounded-full bg-[#25D366] text-white shadow-2xl shadow-[#25D366]/40 hover:bg-[#128C7E] hover:scale-108 active:scale-95 transition-all outline-none border border-white/20 flex items-center justify-center animate-bounce-custom"
      aria-label="Direct Telegram or WhatsApp instant help"
      title="Instant WhatsApp Support Booking"
    >
      <MessageCircle size={26} strokeWidth={2.4} fill="currentColor" />
      
      {/* Small notification badge to trigger clicks */}
      <span className="absolute -top-1 -right-1 flex h-4 w-4">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 text-[9px] font-mono font-bold text-white items-center justify-center">
          1
        </span>
      </span>
    </a>
  );
}
