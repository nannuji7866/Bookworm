import React from 'react';
import { Mail, Phone, MapPin, Clock, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

interface ContactProps {
  darkMode: boolean;
}

export default function Contact({ darkMode }: ContactProps) {
  // Google Map embed focusing precisely on Sultanpur Chamba Above Hero Agency
  const mapsEmbedUrl = "https://maps.google.com/maps?q=Sultanpur,%20Chamba,%20Himachal%20Pradesh%20Hero%20Agency&t=&z=15&ie=UTF8&iwloc=&output=embed";

  return (
    <section id="contact" className="py-20 md:py-28 relative">
      <div className="absolute top-1/2 left-3/4 w-[350px] h-[350px] bg-[#0A5D78]/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title block */}
        <div className="max-w-3xl mb-16">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-[#2F9FC4] mb-3">
            Locate BookWorm
          </h2>
          <p className={`font-display font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight ${
            darkMode ? 'text-white' : 'text-neutral-900'
          }`}>
            Visit Our Premium Location
          </p>
          <div className="h-1.5 w-16 bg-gradient-to-r from-sun-bright to-sun-gold mt-6 rounded-full" />
          <p className="text-xs sm:text-sm text-neutral-400 mt-4 max-w-xl leading-relaxed">
            Walking distance from PG College. Located directly on the 3rd floor above the Hero Agency showroom in Sultanpur, Chamba.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Quick Info Parameters */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              {/* ADDRESS CARDS */}
              <div className={`p-5 rounded-2xl border flex items-start space-x-4 transition-all ${
                darkMode ? 'bg-[#333333]/30 border-neutral-800' : 'bg-white border-neutral-200'
              }`}>
                <div className="p-3 rounded-xl bg-[#137A9C]/10 text-[#2F9FC4]">
                  <MapPin size={22} className="flex-shrink-0" />
                </div>
                <div>
                  <h4 className={`text-sm font-semibold font-display ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
                    Physical Address
                  </h4>
                  <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed font-sans">
                    {BUSINESS_INFO.location}
                  </p>
                </div>
              </div>

              {/* PHONE CARDS */}
               <div className={`p-5 rounded-2xl border flex items-start space-x-4 transition-all ${
                darkMode ? 'bg-[#333333]/30 border-neutral-800' : 'bg-white border-neutral-200'
              }`}>
                <div className="p-3 rounded-xl bg-[#137A9C]/10 text-[#2F9FC4]">
                  <Phone size={22} className="flex-shrink-0" />
                </div>
                <div>
                  <h4 className={`text-sm font-semibold font-display ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
                    Enquiry Hotline Lines
                  </h4>
                  <div className="mt-1.5 flex flex-col space-y-1">
                    <a href={`tel:${BUSINESS_INFO.phone}`} className="text-xs text-neutral-300 font-mono hover:text-[#2F9FC4] font-bold transition-colors">
                      {BUSINESS_INFO.phone} (Main Desk)
                    </a>
                    <a href={`tel:${BUSINESS_INFO.enquiryPhone}`} className="text-xs text-neutral-300 font-mono hover:text-[#2F9FC4] font-bold transition-colors">
                      +91 {BUSINESS_INFO.enquiryPhone} (Support Specialist)
                    </a>
                  </div>
                </div>
              </div>

              {/* EMAIL CARDS */}
              <div className={`p-5 rounded-2xl border flex items-start space-x-4 transition-all ${
                darkMode ? 'bg-[#333333]/30 border-neutral-800' : 'bg-white border-neutral-200'
              }`}>
                <div className="p-3 rounded-xl bg-[#137A9C]/10 text-[#2F9FC4]">
                  <Mail size={22} className="flex-shrink-0" />
                </div>
                <div>
                  <h4 className={`text-sm font-semibold font-display ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
                    Email Correspondence
                  </h4>
                  <p className="text-xs text-neutral-400 mt-1.5 font-mono">
                    <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-[#2F9FC4] font-bold transition-colors">
                      {BUSINESS_INFO.email}
                    </a>
                  </p>
                </div>
              </div>

              {/* HOURS CARD */}
              <div className={`p-5 rounded-2xl border flex items-start space-x-4 transition-all ${
                darkMode ? 'bg-[#333333]/30 border-neutral-800' : 'bg-white border-neutral-200'
              }`}>
                <div className="p-3 rounded-xl bg-[#137A9C]/10 text-[#2F9FC4]">
                  <Clock size={22} className="flex-shrink-0" />
                </div>
                <div>
                  <h4 className={`text-sm font-semibold font-display ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
                    Open Timeline Hours
                  </h4>
                  <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed font-sans flex items-center space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                    <span className="font-bold text-emerald-400">24 Hours a day, 7 days a week</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Location Anchor Direction Button */}
            <a
              href="https://maps.google.com/?q=Sultanpur,%20Chamba,%20Himachal%20Pradesh%20Hero%20Agency"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 bg-neutral-900/80 hover:bg-neutral-900 text-white font-display border border-neutral-800 hover:border-[#2F9FC4] rounded-2xl text-xs font-bold uppercase tracking-widest text-center transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Get Precise Directions</span>
              <ExternalLink size={14} className="text-[#2F9FC4]" />
            </a>
          </div>

          {/* Fully Interactive Google Maps Iframe */}
          <div className="lg:col-span-7 rounded-3xl border border-neutral-800/20 overflow-hidden min-h-[350px] shadow-lg relative group">
            <iframe
              src={mapsEmbedUrl}
              className="w-full h-full min-h-[350px] border-none grayscale-[0.5] contrast-[1.1] brightness-[0.88] group-hover:grayscale-0 transition-all duration-700"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="BookWorm Library Sultanpur Chamba Interactive Location Map"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
