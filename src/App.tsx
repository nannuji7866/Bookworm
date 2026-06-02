import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import LiveStats from './components/LiveStats';
import Facilities from './components/Facilities';
import Gallery from './components/Gallery';
import SeatMap from './components/SeatMap';
import Plans from './components/Plans';
import ReservationForm from './components/ReservationForm';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import BottomNav from './components/BottomNav';
import ProfileScreen from './components/ProfileScreen';
import Canteen from './components/Canteen';
import QuickActionsFAB from './components/QuickActionsFAB';
import Logo from './components/Logo';
import { BookOpen, Clock, CalendarRange, Landmark, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // 1. Persist Premium Theme preference
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('bw_darkMode');
    return saved !== null ? saved === 'true' : true;
  });

  useEffect(() => {
    localStorage.setItem('bw_darkMode', String(darkMode));
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  // 2. Persist Interactive Selections in LocalStorage
  const [selectedPlan, setSelectedPlan] = useState<string>(() => {
    return localStorage.getItem('bw_selectedPlan') || '';
  });

  const [selectedSeat, setSelectedSeat] = useState<string>(() => {
    return localStorage.getItem('bw_selectedSeat') || '';
  });

  // 3. App Shell Tabs & Screen Routing (supporting shortcuts URL query parameters)
  const [activeTab, setActiveTab] = useState<'home' | 'seats' | 'plans' | 'gallery' | 'profile' | 'canteen'>(() => {
    const params = new URLSearchParams(window.location.search);
    const screenParam = params.get('screen');
    if (screenParam === 'seats' || screenParam === 'plans' || screenParam === 'gallery' || screenParam === 'profile' || screenParam === 'canteen') {
       return screenParam as any;
    }
    return (localStorage.getItem('bw_activeTab') as any) || 'home';
  });

  useEffect(() => {
    localStorage.setItem('bw_activeTab', activeTab);
  }, [activeTab]);

  useEffect(() => {
    localStorage.setItem('bw_selectedPlan', selectedPlan);
  }, [selectedPlan]);

  useEffect(() => {
    localStorage.setItem('bw_selectedSeat', selectedSeat);
  }, [selectedSeat]);

  // Adjust routing on external landing / anchor scroll triggers
  const handleScrollToSection = (id: string) => {
    if (id === 'reserve' || id === 'reserve-form') {
      setActiveTab('seats');
    } else if (id === 'plans') {
      setActiveTab('plans');
    } else if (id === 'gallery') {
      setActiveTab('gallery');
    } else if (id === 'facilities' || id === 'testimonials' || id === 'contact' || id === 'hero') {
      setActiveTab('home');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          const headerOffset = 72;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }, 100);
    } else {
      setActiveTab('home');
    }
  };

  const handleSelectPlan = (planId: string) => {
    setSelectedPlan(planId);
    setActiveTab('seats');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleSelectSeat = (seatNumber: string) => {
    setSelectedSeat(seatNumber);
  };

  const handleClearSeat = () => {
    setSelectedSeat('');
    localStorage.removeItem('bw_selectedSeat');
  };

  const handlePlanChange = (planId: string) => {
    setSelectedPlan(planId);
  };

  const handleClearAllData = () => {
    localStorage.removeItem('bw_fullName');
    localStorage.removeItem('bw_phoneNumber');
    localStorage.removeItem('bw_emailAddress');
    localStorage.removeItem('bw_targetExam');
    localStorage.removeItem('bw_selectedSeat');
    localStorage.removeItem('bw_selectedPlan');
    localStorage.removeItem('bw_notif_seats');
    localStorage.removeItem('bw_notif_expiry');
    localStorage.removeItem('bw_notif_announcements');
    localStorage.removeItem('bookworm_reservation_draft');
    setSelectedSeat('');
    setSelectedPlan('');
  };

  return (
    <div className={`min-h-screen w-full max-w-full overflow-x-hidden font-sans transition-colors duration-300 pb-16 md:pb-0 ${
      darkMode ? 'bg-sun-dark text-sun-light' : 'bg-[#FAF9F6] text-neutral-800'
    }`}>
      {/* Dynamic Header */}
      <Header 
        darkMode={darkMode} 
        toggleDarkMode={toggleDarkMode} 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Screen Container with AnimatePresence Page Transitions */}
      <main className="relative min-h-[80vh]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            {activeTab === 'home' && (
              <div>
                <Hero 
                  darkMode={darkMode} 
                  scrollToSection={handleScrollToSection} 
                />
                <LiveStats darkMode={darkMode} />
                <Facilities darkMode={darkMode} />
                <Testimonials darkMode={darkMode} />
                <Contact darkMode={darkMode} />
                
                {/* Standard deep footer for the main landing */}
                <footer className={`border-t py-12 transition-colors ${
                  darkMode ? 'bg-neutral-950 border-neutral-900 text-neutral-500' : 'bg-neutral-100 border-neutral-200 text-neutral-600'
                }`}>
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-dashed border-neutral-800/20">
                      <div className="md:col-span-5 space-y-4">
                        <div className="flex items-center space-x-3">
                          <Logo variant="iconOnly" className="w-8 h-8 text-[#2F9FC4]" darkMode={true} />
                          <span className="font-display font-black text-white tracking-widest text-lg uppercase">
                            BOOKWORM
                          </span>
                        </div>
                        <p className="text-xs text-neutral-400 max-w-sm leading-relaxed">
                          BookWorm Library is Sultanpur's premier, silent self-study space designed exclusively for aspirants preparing for competitive examinations like UPSC, NEET, GATE, HPPSC, and banking recruitments.
                        </p>
                        <div className="text-[10px] sm:text-xs font-mono text-neutral-500 flex flex-col space-y-1">
                          <span>📍 Nearby PG College, Chamba, Himachal Pradesh</span>
                          <span>📞 Hotline support: +919816402487</span>
                        </div>
                      </div>

                      <div className="md:col-span-3 space-y-3 p-1">
                        <h4 className="text-white text-xs font-mono font-bold uppercase tracking-wider">
                          Workspace Zones
                        </h4>
                        <ul className="text-xs text-neutral-400 space-y-2.5">
                          <li>• Individual Soundproof Cabins</li>
                          <li>• General Reading Space</li>
                          <li>• Himalayan Open Cloud Lounge</li>
                          <li>• Integrated Knowledge Bookcase</li>
                        </ul>
                      </div>

                      <div className="md:col-span-4 space-y-3">
                        <h4 className="text-white text-xs font-mono font-bold uppercase tracking-wider">
                          Authorized Verification
                        </h4>
                        <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-neutral-400 bg-neutral-900/60 p-3 rounded-xl border border-neutral-800/80">
                          <div className="flex items-center space-x-1.5">
                            <Clock size={12} className="text-sun-gold" />
                            <span>24×7 Operations</span>
                          </div>
                          <div className="flex items-center space-x-1.5">
                            <CalendarRange size={12} className="text-sun-gold" />
                            <span>Slabs Basis</span>
                          </div>
                          <div className="flex items-center space-x-1.5">
                            <Sparkles size={12} className="text-sun-gold" />
                            <span>100% Silent</span>
                          </div>
                          <div className="flex items-center space-x-1.5">
                            <Landmark size={12} className="text-sun-gold" />
                            <span>Govt. Approved</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-neutral-500">
                      <p>© {new Date().getFullYear()} BookWorm Library Sultanpur. All rights reserved.</p>
                      <p className="mt-2 sm:mt-0">Made with precision for Chamba Aspirants.</p>
                    </div>
                  </div>
                </footer>
              </div>
            )}

            {activeTab === 'seats' && (
              <section id="reserve" className={`py-12 md:py-20 relative min-h-[75vh] border-t ${
                darkMode ? 'border-neutral-950 bg-neutral-900/10' : 'border-neutral-200 bg-neutral-50/20'
              }`}>
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[450px] h-[450px] bg-sun-gold/5 rounded-full filter blur-[150px] pointer-events-none" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                  <div className="text-center max-w-2xl mx-auto mb-10">
                    <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-sun-gold mb-2">
                      Secure Your Workspace
                    </h2>
                    <h1 className={`font-display font-extrabold text-3xl sm:text-4xl tracking-tight leading-tight ${
                      darkMode ? 'text-white' : 'text-neutral-900'
                    }`}>
                      Interactive Seat Planner
                    </h1>
                    <div className="h-1.5 w-16 bg-gradient-to-r from-sun-bright to-sun-gold mx-auto mt-4 rounded-full" />
                    <p className="text-xs sm:text-sm text-neutral-400 mt-4 leading-relaxed font-sans">
                      Choose your exact cabin seat interactively or directly submit a customizable pass enquiry below. Live seat listings are color-coded in real-time.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                    <div id="seating-chart-container">
                      <SeatMap
                        darkMode={darkMode}
                        selectedSeat={selectedSeat}
                        onSeatSelect={handleSelectSeat}
                      />
                    </div>

                    <div id="reserve-form">
                      <ReservationForm
                        darkMode={darkMode}
                        selectedPlan={selectedPlan}
                        selectedSeat={selectedSeat}
                        onClearSeatSelection={handleClearSeat}
                        onPlanChange={handlePlanChange}
                      />
                    </div>
                  </div>
                </div>
              </section>
            )}

            {activeTab === 'plans' && (
              <div className="py-6">
                <Plans 
                  darkMode={darkMode} 
                  onSelectPlan={handleSelectPlan} 
                />
              </div>
            )}

            {activeTab === 'gallery' && (
              <div className="py-6">
                <Gallery darkMode={darkMode} />
              </div>
            )}

            {activeTab === 'canteen' && (
              <div className="py-6">
                <Canteen 
                  darkMode={darkMode}
                  selectedSeat={selectedSeat}
                  onSelectTab={setActiveTab}
                />
              </div>
            )}

            {activeTab === 'profile' && (
              <ProfileScreen 
                darkMode={darkMode}
                selectedSeat={selectedSeat}
                selectedPlan={selectedPlan}
                onClearAllData={handleClearAllData}
                onSelectTab={setActiveTab}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating Speedial Quick Actions Panel (Reserve, Whatsapp Support, Call Library Hotline) */}
      <QuickActionsFAB 
        darkMode={darkMode} 
        onSelectTab={setActiveTab} 
      />

      {/* AirBnb Stylized Bottom Navigation Bar for Mobile */}
      <BottomNav 
        darkMode={darkMode}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedSeat={selectedSeat}
        selectedPlan={selectedPlan}
      />
    </div>
  );
}
