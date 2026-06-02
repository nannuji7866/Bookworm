import React, { useState } from 'react';
import { Sparkles, Info, Star } from 'lucide-react';
import { CabinSeat } from '../types';

interface SeatMapProps {
  darkMode: boolean;
  selectedSeat: string;
  onSeatSelect: (seatNumber: string) => void;
}

export default function SeatMap({ darkMode, selectedSeat, onSeatSelect }: SeatMapProps) {
  // Let's create an elegant grid representing thirty individual study cabins
  // We mock some as occupied to matches telemetry stats (approx 18 occupied out of 25 shown here, or similar)
  const initialSeats: CabinSeat[] = [
    { id: 1, number: 'C-01', status: 'occupied' },
    { id: 2, number: 'C-02', status: 'available' },
    { id: 3, number: 'C-03', status: 'occupied' },
    { id: 4, number: 'C-04', status: 'occupied' },
    { id: 5, number: 'C-05', status: 'available' },

    { id: 6, number: 'C-06', status: 'occupied' },
    { id: 7, number: 'C-07', status: 'occupied' },
    { id: 8, number: 'C-08', status: 'occupied' },
    { id: 9, number: 'C-09', status: 'available' },
    { id: 10, number: 'C-10', status: 'occupied' },

    { id: 11, number: 'C-11', status: 'occupied' },
    { id: 12, number: 'C-12', status: 'occupied' },
    { id: 13, number: 'C-13', status: 'available' },
    { id: 14, number: 'C-14', status: 'occupied' },
    { id: 15, number: 'C-15', status: 'occupied' },

    { id: 16, number: 'C-16', status: 'available' },
    { id: 17, number: 'C-17', status: 'occupied' },
    { id: 18, number: 'C-18', status: 'occupied' },
    { id: 19, number: 'C-19', status: 'occupied' },
    { id: 20, number: 'C-20', status: 'available' },

    { id: 21, number: 'C-21', status: 'occupied' },
    { id: 22, number: 'C-22', status: 'occupied' },
    { id: 23, number: 'C-23', status: 'available' },
    { id: 24, number: 'C-24', status: 'available' },
    { id: 25, number: 'C-25', status: 'occupied' },

    { id: 40, number: 'C-40', status: 'available' },
    { id: 41, number: 'C-41', status: 'occupied' },
    { id: 42, number: 'C-42', status: 'occupied' },
    { id: 43, number: 'C-43', status: 'available' },
    { id: 45, number: 'C-45', status: 'available' },
  ];

  return (
    <div className={`p-6 sm:p-8 rounded-3xl border ${
      darkMode ? 'bg-[#333333]/30 border-neutral-800' : 'bg-white border-neutral-200'
    }`}>
      {/* Header and status descriptors */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 pb-4 border-b border-neutral-800/20">
        <div>
          <h3 className={`font-display font-bold text-lg flex items-center space-x-2 ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
            <Sparkles size={18} className="text-[#2F9FC4] animate-pulse" />
            <span>Interactive Seating Chart</span>
          </h3>
          <p className="text-xs text-neutral-400 mt-1">Tap a luminous teal cabin to select your desk space</p>
        </div>

        {/* Indicators */}
        <div className="flex flex-wrap items-center gap-3 mt-4 sm:mt-0 text-[10px] sm:text-xs font-medium font-sans">
          <div className="flex items-center space-x-1.5">
            <span className="w-3 h-3 rounded-md bg-transparent border border-neutral-700 block" />
            <span className="text-neutral-400">Available</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="relative flex h-3 w-3 items-center justify-center">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#137A9C]/40 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#137A9C]"></span>
            </span>
            <span className="text-neutral-450 font-medium">Occupied (Active Zone)</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-3 h-3 rounded-md bg-[#2F9FC4] border border-[#2F9FC4]/30 block shadow-sm shadow-[#2F9FC4]/40" />
            <span className="text-[#2F9FC4] font-semibold">Your Selection</span>
          </div>
        </div>
      </div>

      {/* Actual Grid Representation */}
      <div className="mb-6">
        {/* Study layout labels */}
        <div className="flex justify-between text-[10px] font-mono text-neutral-500 uppercase tracking-wider mb-2">
          <span>Row A (Mountain Breeze Window Side)</span>
          <span>Row B</span>
          <span>Row C (Central Silent Hall)</span>
        </div>

        <div className="grid grid-cols-5 gap-3">
          {initialSeats.map((seat) => {
            const isSelected = selectedSeat === seat.number;
            const isOccupied = seat.status === 'occupied';

            let cellClass = '';
            if (isOccupied) {
              cellClass = darkMode 
                ? 'bg-[#137A9C]/5 border-neutral-800 text-neutral-500 cursor-not-allowed animate-subtle-breathe'
                : 'bg-neutral-100/40 border-neutral-200 text-neutral-400 cursor-not-allowed animate-subtle-breathe';
            } else if (isSelected) {
              cellClass = 'bg-[#2F9FC4] border-[#2F9FC4] text-neutral-950 font-extrabold shadow-lg shadow-[#2F9FC4]/25 scale-102';
            } else {
              cellClass = darkMode
                ? 'bg-neutral-900/60 border-neutral-800 text-neutral-300 hover:border-[#2F9FC4] hover:text-white cursor-pointer hover:scale-[1.03] hover:shadow-[0_4px_12px_rgba(47,159,196,0.15)]'
                : 'bg-neutral-50 border-neutral-200 text-neutral-600 hover:border-[#2F9FC4] hover:text-neutral-900 cursor-pointer hover:scale-[1.03] hover:shadow-[0_4px_12px_rgba(47,159,196,0.15)]';
            }

            return (
              <button
                key={seat.id}
                type="button"
                disabled={isOccupied}
                onClick={() => onSeatSelect(seat.number)}
                className={`py-3.5 sm:py-4.5 rounded-xl border text-center font-mono text-xs sm:text-sm font-bold transition-all flex flex-col items-center justify-center relative ${cellClass}`}
                title={isOccupied ? `Cabin ${seat.number} is occupied` : `Reserve Cabin ${seat.number}`}
              >
                <span>{seat.number}</span>
                {isSelected && (
                  <span className="absolute -top-1 -right-1 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sun-dark opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-sun-dark"></span>
                  </span>
                )}
                {isOccupied && (
                  <span className="absolute bottom-1.5 flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#137A9C]/55 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#137A9C]/80"></span>
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Helpful Alert Box */}
      <div className="p-3.5 rounded-xl bg-neutral-900/40 border border-neutral-800/80 mt-4 flex items-start space-x-2.5 text-xs font-sans text-neutral-400">
        <Info size={16} className="text-sun-gold flex-shrink-0 mt-0.5" />
        <p>
          Each physical study desk includes individual LED dimmers, dual 3-pin power plug inputs, built-in shelf organizers, and soft acoustic padded walls. Desk bookings are maintained in 24-hour cycles.
        </p>
      </div>
    </div>
  );
}
