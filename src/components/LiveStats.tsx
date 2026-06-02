import React, { useState, useEffect } from 'react';

interface LiveStatsProps {
  darkMode: boolean;
}

export default function LiveStats({ darkMode }: LiveStatsProps) {
  const TOTAL_SEATS = 45;
  const [occupiedSeats, setOccupiedSeats] = useState(37);
  const [lastUpdated, setLastUpdated] = useState<string>('');

  // Slightly fluctuate occupied seats representation randomly over time to make it feel genuinely ALIVE!
  useEffect(() => {
    // Set initial timestamp
    const now = new Date();
    setLastUpdated(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));

    const interval = setInterval(() => {
      setOccupiedSeats((prev) => {
        const delta = Math.random() > 0.5 ? 1 : -1;
        const next = prev + delta;
        // Keep within plausible parameters (35 to 41)
        if (next >= 34 && next <= 41) {
          const updateTime = new Date();
          setLastUpdated(updateTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
          return next;
        }
        return prev;
      });
    }, 12000); // adjust every 12 seconds

    return () => clearInterval(interval);
  }, []);

  const availableSeats = TOTAL_SEATS - occupiedSeats;

  return (
    <section className={`py-12 border-y ${
      darkMode ? 'bg-[#071F27] border-[#137A9C]/25' : 'bg-[#F5F7F8] border-neutral-200/70'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Headline Section */}
        <div className={`flex flex-col md:flex-row md:items-center justify-between mb-8 pb-4 border-b border-dashed ${
          darkMode ? 'border-[#137A9C]/20' : 'border-neutral-200/80'
        }`}>
          <div>
            <div className="flex items-center space-x-2.5">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2F9FC4] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#2F9FC4]"></span>
              </span>
              <h2 className={`font-display font-black text-xl tracking-wide uppercase ${darkMode ? 'text-white' : 'text-[#0A5D78]'}`}>
                Study Space Today
              </h2>
            </div>
            <p className={`text-xs mt-1 font-medium ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
              Find your perfect spot and settle in for a productive, distraction-free session.
            </p>
          </div>
          <div className="mt-3 md:mt-0 flex items-center space-x-2">
            <span className={`font-sans font-semibold text-[10px] uppercase tracking-wider ${
              darkMode ? 'text-neutral-500' : 'text-neutral-500'
            }`}>
              Live Updates:
            </span>
            <span className={`font-mono text-xs font-bold px-2.5 py-1 rounded-lg border ${
              darkMode 
                ? 'text-[#2F9FC4] bg-neutral-950 border-neutral-800' 
                : 'text-[#0A5D78] bg-white border-neutral-200 shadow-sm'
            }`}>
              {lastUpdated || 'Connecting...'}
            </span>
          </div>
        </div>

        {/* Dashboard Grid - 4 columns on desktop, 1 on mobile, 2 on tablet */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          
          {/* AVAILABLE CABINS CARD */}
          <div className={`p-4 md:p-[18px] rounded-2xl border flex items-center space-x-4 transition-all duration-300 hover:-translate-y-0.5 ${
            darkMode 
              ? 'bg-[#0E323D] border-[#137A9C]/20 hover:border-[#2F9FC4]/40 text-white' 
              : 'bg-white border-neutral-200/80 hover:border-[#137A9C]/30 text-[#1E293B] shadow-sm shadow-neutral-100'
          }`}>
            {/* SVG Illustration Left side */}
            <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
              darkMode ? 'bg-[#137A9C]/25 text-[#2F9FC4]' : 'bg-[#0A5D78]/10 text-[#0A5D78]'
            }`}>
              <svg viewBox="0 0 24 24" className="w-5.5 h-5.5 stroke-current" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 22H6" />
                <path d="M12 18V22" />
                <path d="M14 7.5a2 2 0 0 0-4 0v1.5h4z" />
                <path d="M6 14h12l-2-5H8z" />
              </svg>
            </div>
            {/* Left-aligned content */}
            <div className="flex-1 min-w-0 flex flex-col justify-center">
              <span className={`text-[11px] font-bold tracking-wide uppercase ${
                darkMode ? 'text-[#2F9FC4]' : 'text-[#0A5D78]'
              }`}>
                Available Cabins
              </span>
              <div className="flex items-baseline space-x-1.5 mt-0.5">
                <span className={`text-xl font-extrabold ${darkMode ? 'text-white' : 'text-[#1E293B]'}`}>
                  {availableSeats}
                </span>
                <span className={`text-xs ml-0.5 font-medium ${darkMode ? 'text-neutral-400' : 'text-neutral-500'}`}>
                  / {TOTAL_SEATS}
                </span>
              </div>
              <span className={`text-xs mt-0.5 font-medium leading-tight ${
                darkMode ? 'text-slate-350' : 'text-[#1E293B]/70'
              }`}>
                "Plenty of quiet space available"
              </span>
            </div>
          </div>

          {/* ACTIVE STUDY DESKS CARD */}
          <div className={`p-4 md:p-[18px] rounded-2xl border flex items-center space-x-4 transition-all duration-300 hover:-translate-y-0.5 ${
            darkMode 
              ? 'bg-[#0E323D] border-[#137A9C]/20 hover:border-[#2F9FC4]/40 text-white' 
              : 'bg-white border-neutral-200/80 hover:border-[#137A9C]/30 text-[#1E293B] shadow-sm shadow-neutral-100'
          }`}>
            {/* SVG Illustration Left side */}
            <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
              darkMode ? 'bg-[#137A9C]/25 text-[#2F9FC4]' : 'bg-[#0A5D78]/10 text-[#0A5D78]'
            }`}>
              <svg viewBox="0 0 24 24" className="w-5.5 h-5.5 stroke-current" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
                <path d="M12 22v-3" />
              </svg>
            </div>
            {/* Left-aligned content */}
            <div className="flex-1 min-w-0 flex flex-col justify-center">
              <span className={`text-[11px] font-bold tracking-wide uppercase ${
                darkMode ? 'text-[#2F9FC4]' : 'text-[#0A5D78]'
              }`}>
                Active Study Desks
              </span>
              <div className="flex items-baseline space-x-1.5 mt-0.5">
                <span className={`text-xl font-extrabold ${darkMode ? 'text-white' : 'text-[#1E293B]'}`}>
                  {occupiedSeats} <span className="text-sm font-medium">Students</span>
                </span>
              </div>
              <span className={`text-xs mt-0.5 font-medium leading-tight ${
                darkMode ? 'text-slate-350' : 'text-[#1E293B]/70'
              }`}>
                "Focused learning in progress"
              </span>
            </div>
          </div>

          {/* HIGH SPEED WIFI CARD */}
          <div className={`p-4 md:p-[18px] rounded-2xl border flex items-center space-x-4 transition-all duration-300 hover:-translate-y-0.5 ${
            darkMode 
              ? 'bg-[#0E323D] border-[#137A9C]/20 hover:border-[#2F9FC4]/40 text-white' 
              : 'bg-white border-neutral-200/80 hover:border-[#137A9C]/30 text-[#1E293B] shadow-sm shadow-neutral-100'
          }`}>
            {/* SVG Illustration Left side */}
            <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
              darkMode ? 'bg-[#137A9C]/25 text-[#2F9FC4]' : 'bg-[#0A5D78]/10 text-[#0A5D78]'
            }`}>
              <svg viewBox="0 0 24 24" className="w-5.5 h-5.5 stroke-current" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5A10 10 0 0 1 19 12.5" />
                <path d="M8.5 16A5 5 0 0 1 15.5 16" />
                <path d="M12 20h.01" strokeWidth="3" />
                <path d="M2 8A15 15 0 0 1 22 8" />
              </svg>
            </div>
            {/* Left-aligned content */}
            <div className="flex-1 min-w-0 flex flex-col justify-center">
              <span className={`text-[11px] font-bold tracking-wide uppercase ${
                darkMode ? 'text-[#2F9FC4]' : 'text-[#0A5D78]'
              }`}>
                High Speed WiFi
              </span>
              <div className="flex items-baseline space-x-1.5 mt-0.5">
                <span className={`text-xl font-extrabold ${darkMode ? 'text-white' : 'text-[#1E293B]'}`}>
                  1.2 <span className="text-sm font-medium">Gbps</span>
                </span>
              </div>
              <span className={`text-xs mt-0.5 font-medium leading-tight ${
                darkMode ? 'text-slate-350' : 'text-[#1E293B]/70'
              }`}>
                "Fast and reliable internet"
              </span>
            </div>
          </div>

          {/* OPEN 24/7 CARD */}
          <div className={`p-4 md:p-[18px] rounded-2xl border flex items-center space-x-4 transition-all duration-300 hover:-translate-y-0.5 ${
            darkMode 
              ? 'bg-[#0E323D] border-[#137A9C]/20 hover:border-[#2F9FC4]/40 text-white' 
              : 'bg-white border-neutral-200/80 hover:border-[#137A9C]/30 text-[#1E293B] shadow-sm shadow-neutral-100'
          }`}>
            {/* SVG Illustration Left side */}
            <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
              darkMode ? 'bg-[#137A9C]/25 text-[#2F9FC4]' : 'bg-[#0A5D78]/10 text-[#0A5D78]'
            }`}>
              <svg viewBox="0 0 24 24" className="w-5.5 h-5.5 stroke-current" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <polyline points="12 7 12 12 15 15" />
                <path d="M19 5l.5.5.5-.5-.5-.5z" fill="currentColor" />
                <path d="M4 19l.5.5.5-.5-.5-.5z" fill="currentColor" />
              </svg>
            </div>
            {/* Left-aligned content */}
            <div className="flex-1 min-w-0 flex flex-col justify-center">
              <span className={`text-[11px] font-bold tracking-wide uppercase ${
                darkMode ? 'text-[#2F9FC4]' : 'text-[#0A5D78]'
              }`}>
                Open 24×7
              </span>
              <div className="flex items-baseline space-x-1.5 mt-0.5">
                <span className={`text-xl font-extrabold ${darkMode ? 'text-white' : 'text-[#1E293B]'}`}>
                  Always Open
                </span>
              </div>
              <span className={`text-xs mt-0.5 font-medium leading-tight ${
                darkMode ? 'text-slate-350' : 'text-[#1E293B]/70'
              }`}>
                "Study whenever inspiration strikes"
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
