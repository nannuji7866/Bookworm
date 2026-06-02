import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, BookOpen, Bell, CheckCircle2, ShieldAlert, Award, RefreshCw, Smartphone } from 'lucide-react';
import { BUSINESS_INFO } from '../data';
import Logo from './Logo';

interface ProfileScreenProps {
  darkMode: boolean;
  selectedSeat: string;
  selectedPlan: string;
  onClearAllData: () => void;
  onSelectTab: (tab: 'home' | 'seats' | 'plans' | 'gallery' | 'profile' | 'canteen') => void;
}

export default function ProfileScreen({
  darkMode,
  selectedSeat,
  selectedPlan,
  onClearAllData,
  onSelectTab
}: ProfileScreenProps) {
  // Read and save profile state from localStorage
  const [fullName, setFullName] = useState<string>(() => localStorage.getItem('bw_fullName') || '');
  const [phoneNumber, setPhoneNumber] = useState<string>(() => localStorage.getItem('bw_phoneNumber') || '');
  const [emailAddress, setEmailAddress] = useState<string>(() => localStorage.getItem('bw_emailAddress') || '');
  const [targetExam, setTargetExam] = useState<string>(() => localStorage.getItem('bw_targetExam') || 'UPSC Civil Services');
  
  // Notification States (PWA reminder mock structures)
  const [seatReminders, setSeatReminders] = useState<boolean>(() => {
    const val = localStorage.getItem('bw_notif_seats');
    return val !== null ? val === 'true' : true;
  });
  const [expiryAlerts, setExpiryAlerts] = useState<boolean>(() => {
    const val = localStorage.getItem('bw_notif_expiry');
    return val !== null ? val === 'true' : true;
  });
  const [announcements, setAnnouncements] = useState<boolean>(() => {
    const val = localStorage.getItem('bw_notif_announcements');
    return val !== null ? val === 'true' : false;
  });

  const [saveStatus, setSaveStatus] = useState<string>('');

  useEffect(() => {
    localStorage.setItem('bw_fullName', fullName);
    localStorage.setItem('bw_phoneNumber', phoneNumber);
    localStorage.setItem('bw_emailAddress', emailAddress);
    localStorage.setItem('bw_targetExam', targetExam);
  }, [fullName, phoneNumber, emailAddress, targetExam]);

  useEffect(() => {
    localStorage.setItem('bw_notif_seats', String(seatReminders));
    localStorage.setItem('bw_notif_expiry', String(expiryAlerts));
    localStorage.setItem('bw_notif_announcements', String(announcements));
  }, [seatReminders, expiryAlerts, announcements]);

  const handleSaveDetails = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveStatus('Profile updated and saved locally!');
    setTimeout(() => setSaveStatus(''), 2500);
  };

  const planLabels: Record<string, string> = {
    'daily': 'Daily Study Pass (24h)',
    'weekly': 'Weekly Premium Pass',
    'monthly-12h': 'Monthly Study Pass (12 Hours)',
    'monthly-24h': 'Monthly Premium (24 Hours Infinite)',
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 pb-32">
      {/* Page Title Block */}
      <div className="text-center md:text-left mb-8">
        <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-[#2F9FC4] mb-1">
          STUDENT WORKSPACE
        </h2>
        <h1 className={`font-display font-black text-3xl sm:text-4xl tracking-tight ${
          darkMode ? 'text-white' : 'text-neutral-900'
        }`}>
          Student Profile & Digital ID
        </h1>
        <p className="text-xs text-neutral-400 mt-1 max-w-xl">
          Instantly view and manage your offline seat allocations, premium membership passes, and notification variables here. All data stays offline.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT COLUMN: DIGITAL MEMBERSHIP CARD & BARCODE */}
        <div className="lg:col-span-5 space-y-6">
          <div className="relative group overflow-hidden rounded-2xl bg-gradient-to-br from-neutral-950 to-neutral-900 border border-[#137A9C]/30 p-6 shadow-xl text-white">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#137A9C]/5 rounded-full filter blur-xl pointer-events-none" />
            
            {/* Header of Premium card */}
            <div className="flex justify-between items-start mb-10">
              <div className="flex items-center space-x-2.5">
                <Logo variant="iconOnly" className="w-5.5 h-5.5 text-white" darkMode={true} />
                <span className="font-display font-black text-sm tracking-widest text-white">
                  BOOKWORM
                </span>
              </div>
              <div className="px-2.5 py-0.5 rounded bg-[#137A9C]/25 border border-[#2F9FC4]/30 text-[9px] font-mono font-bold text-[#2F9FC4] uppercase tracking-wide">
                ELITE PASS
              </div>
            </div>

            {/* Profile Holder Name Placeholder */}
            <div className="space-y-4 mb-8">
              <div>
                <p className="text-[9px] font-mono uppercase text-neutral-500 tracking-wider">Pass Holder</p>
                <p className="text-lg font-bold font-display tracking-wide text-white truncate">
                  {fullName ? fullName : "Aspirant Name"}
                </p>
              </div>

              {/* Grid with Assigned Seat + Current Plan */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[9px] font-mono uppercase text-neutral-500 tracking-wider">Reserved Cabin</p>
                  <p className="text-sm font-semibold font-mono text-[#2F9FC4]">
                    {selectedSeat ? `Cabin Base - ${selectedSeat}` : "None Selected"}
                  </p>
                </div>
                <div>
                  <p className="text-[9px] font-mono uppercase text-neutral-500 tracking-wider">Membership Category</p>
                  <p className="text-xs font-semibold text-neutral-200 truncate">
                    {selectedPlan ? planLabels[selectedPlan] || selectedPlan : "Inquiry Pending"}
                  </p>
                </div>
              </div>
            </div>

            {/* Simulated QR barcode for authorized student verification */}
            <div className="pt-4 border-t border-neutral-800/80 flex flex-col items-center">
              <div className="bg-white p-3 rounded-lg flex flex-col items-center gap-1.5 shadow-md">
                <div className="w-full h-8 flex items-center justify-center gap-0.5 overflow-hidden">
                  {/* CSS barcode */}
                  {[3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5, 8, 9, 7, 9, 3, 2, 3, 8].map((w, idx) => (
                    <div 
                      key={idx} 
                      className="bg-black h-full" 
                      style={{ width: `${w * 1.4}px`, opacity: idx % 2 === 0 ? 0.9 : 0.2 }} 
                    />
                  ))}
                </div>
                <div className="text-[8px] font-mono text-neutral-800 tracking-widest font-black uppercase text-center mt-0.5">
                  BW-{phoneNumber ? phoneNumber.slice(-5) : '00248'}
                </div>
              </div>
              <p className="text-[9px] font-mono text-neutral-500 mt-2 text-center">
                Show at entrance kiosk to verify attendance desk 24x7
              </p>
            </div>
          </div>

          {/* Official Corporate Brand Board Badge */}
          <div className="overflow-hidden rounded-2xl shadow-xl border border-neutral-850">
            <Logo variant="full" size="md" className="w-full" />
          </div>

          {/* Quick Stats Panel */}
          <div className={`p-5 rounded-2xl border ${
            darkMode ? 'bg-neutral-900/60 border-neutral-800' : 'bg-neutral-50 border-neutral-200'
          }`}>
            <h3 className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2F9FC4] mb-3 flex items-center gap-1.5">
              <Award size={13} />
              Study Milestones
            </h3>
            <div className="space-y-3 font-sans">
              <div className="flex justify-between items-center text-xs">
                <span className="text-neutral-400">Target Preparation Goal</span>
                <span className={`font-semibold ${darkMode ? 'text-white' : 'text-neutral-800'}`}>{targetExam}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-neutral-400">Attendance Streak</span>
                <span className="font-semibold text-emerald-500 font-mono">12 Days Active</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-neutral-400">Total Hours Tracked</span>
                <span className="font-semibold font-mono text-[#2F9FC4]">144 Hours</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: DETAIL FORM & NOTIFICATIONS SETTING */}
        <div className="lg:col-span-7 space-y-6">
          {/* PERSONAL DETAILS AUTO-SAVED FORM */}
          <form onSubmit={handleSaveDetails} className={`p-6 rounded-2xl border ${
            darkMode ? 'bg-neutral-900/40 border-neutral-800/80' : 'bg-white border-neutral-200 shadow-sm'
          } space-y-5`}>
            
            <div className="flex justify-between items-center">
              <h3 className={`font-display font-bold text-lg ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
                Edit Aspirant Profile
              </h3>
              <span className="text-[9px] font-mono text-[#4CAF50] bg-[#4CAF50]/10 px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1 font-bold">
                <CheckCircle2 size={10} /> Saved Offline
              </span>
            </div>

            <div className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" size={14} />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter full legal name"
                    className={`w-full text-xs font-semibold pl-10 pr-4 py-2.5 rounded-xl border outline-none transition-all ${
                      darkMode 
                        ? 'bg-neutral-950 border-neutral-800 text-white focus:border-[#137A9C]' 
                        : 'bg-neutral-50 border-neutral-200 text-neutral-900 focus:border-[#137A9C]'
                    }`}
                  />
                </div>
              </div>

              {/* Grid Phone + Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Phone */}
                <div>
                  <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 mb-1">
                    WhatsApp/Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" size={14} />
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="e.g. +919816402487"
                      className={`w-full text-xs font-semibold pl-10 pr-4 py-2.5 rounded-xl border outline-none transition-all ${
                        darkMode 
                          ? 'bg-neutral-950 border-neutral-800 text-white focus:border-[#137A9C]' 
                          : 'bg-neutral-50 border-neutral-200 text-neutral-900 focus:border-[#137A9C]'
                      }`}
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" size={14} />
                    <input
                      type="email"
                      value={emailAddress}
                      onChange={(e) => setEmailAddress(e.target.value)}
                      placeholder="aspirant@gmail.com"
                      className={`w-full text-xs font-semibold pl-10 pr-4 py-2.5 rounded-xl border outline-none transition-all ${
                        darkMode 
                          ? 'bg-neutral-950 border-neutral-800 text-white focus:border-[#137A9C]' 
                          : 'bg-neutral-50 border-neutral-200 text-neutral-900 focus:border-[#137A9C]'
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Target Goal Exam */}
              <div>
                <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 mb-1">
                  Target Competitive Exam
                </label>
                <div className="relative">
                  <BookOpen className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" size={14} />
                  <select
                    value={targetExam}
                    onChange={(e) => setTargetExam(e.target.value)}
                    className={`w-full text-xs font-semibold pl-10 pr-4 py-2.5 rounded-xl border outline-none appearance-none transition-all cursor-pointer ${
                      darkMode 
                        ? 'bg-neutral-950 border-neutral-800 text-white focus:border-[#137A9C]' 
                        : 'bg-neutral-50 border-neutral-200 text-neutral-900 focus:border-[#137A9C]'
                    }`}
                  >
                    <option value="UPSC Civil Services">UPSC / IAS Coaching</option>
                    <option value="NEET / JEE Medical">NEET / JEE Entrance</option>
                    <option value="HPPSC State Exams">HPPSC State Exams (Himachal)</option>
                    <option value="GATE/Engineering Services">GATE / ESE Engineering</option>
                    <option value="Banking recruitments / SSC">Banking Slabs / SSC Exams</option>
                    <option value="University Studies / Postgraduate">Postgraduate Research / University</option>
                  </select>
                </div>
              </div>
            </div>

            {saveStatus && (
              <p className="text-[11px] font-mono text-emerald-500 text-center font-semibold">
                {saveStatus}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-[#137A9C] hover:bg-[#0A5D78] text-white font-display font-extrabold uppercase text-[11px] py-2.5 rounded-xl hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer tracking-wider"
            >
              Update Dossier Credentials
            </button>
          </form>

          {/* PREPARED STRUCTURE FOR NOTIFICATIONS (REPLY TO REQ 8) */}
          <div className={`p-6 rounded-2xl border ${
            darkMode ? 'bg-neutral-900/40 border-neutral-800/80' : 'bg-white border-neutral-200 shadow-sm'
          }`}>
            <h3 className={`font-display font-semibold text-base mb-1 ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
              PWA Push Reminders Panel
            </h3>
            <p className="text-[11px] text-neutral-400 mb-5 font-sans leading-relaxed">
              Enable smart offline daemon tracking. PWA triggers localized reminders and notifications based on status indicators.
            </p>

            <div className="space-y-4 font-sans">
              {/* Reminder 1: Seat Reminders */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-neutral-950/20 border border-neutral-800/40">
                <div className="flex items-start space-x-3 pr-2">
                  <Bell size={18} className="text-[#2F9FC4] mt-1 shrink-0" />
                  <div>
                    <h4 className={`text-xs font-bold ${darkMode ? 'text-neutral-100' : 'text-neutral-800'}`}>
                      Seat Slot Reminders
                    </h4>
                    <p className="text-[10px] text-neutral-500 leading-normal">
                      Alerts you 15 mins before your study slab starts. Recommended for 12h shifts.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSeatReminders(!seatReminders)}
                  className={`w-10 h-5.5 rounded-full transition-all relative shrink-0 ${
                    seatReminders ? 'bg-[#2F9FC4]' : 'bg-neutral-700'
                  }`}
                >
                  <div className={`absolute top-0.5 w-4.5 h-4.5 bg-neutral-950 rounded-full transition-all ${
                    seatReminders ? 'left-5 bg-neutral-900' : 'left-0.5 bg-neutral-200'
                  }`} />
                </button>
              </div>

              {/* Reminder 2: Membership Expiry Alerts */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-neutral-950/20 border border-neutral-800/40">
                <div className="flex items-start space-x-3 pr-2">
                  <ShieldAlert size={18} className="text-[#2F9FC4] mt-1 shrink-0" />
                  <div>
                    <h4 className={`text-xs font-bold ${darkMode ? 'text-neutral-100' : 'text-neutral-800'}`}>
                      Membership Renewal Alerts
                    </h4>
                    <p className="text-[10px] text-neutral-500 leading-normal">
                      Triggers home screen toast notifications 48h prior to pass tier exhaustion.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setExpiryAlerts(!expiryAlerts)}
                  className={`w-10 h-5.5 rounded-full transition-all relative shrink-0 ${
                    expiryAlerts ? 'bg-[#2F9FC4]' : 'bg-neutral-700'
                  }`}
                >
                  <div className={`absolute top-0.5 w-4.5 h-4.5 bg-neutral-950 rounded-full transition-all ${
                    expiryAlerts ? 'left-5 bg-neutral-900' : 'left-0.5 bg-neutral-200'
                  }`} />
                </button>
              </div>

              {/* Reminder 3: Announcements */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-neutral-950/20 border border-neutral-800/40">
                <div className="flex items-start space-x-3 pr-2">
                  <Smartphone size={18} className="text-[#2F9FC4] mt-1 shrink-0" />
                  <div>
                    <h4 className={`text-xs font-bold ${darkMode ? 'text-neutral-100' : 'text-neutral-800'}`}>
                      Library Announcements
                    </h4>
                    <p className="text-[10px] text-neutral-500 leading-normal">
                      Critical notices for weather closures, water service schedules, or local holiday rosters.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setAnnouncements(!announcements)}
                  className={`w-10 h-5.5 rounded-full transition-all relative shrink-0 ${
                    announcements ? 'bg-[#2F9FC4]' : 'bg-neutral-700'
                  }`}
                >
                  <div className={`absolute top-0.5 w-4.5 h-4.5 bg-neutral-950 rounded-full transition-all ${
                    announcements ? 'left-5 bg-neutral-900' : 'left-0.5 bg-neutral-200'
                  }`} />
                </button>
              </div>
            </div>
          </div>

          {/* DANGER DESTRUCTION ACTION TO REMOVE CACHES */}
          <div className="flex justify-between items-center text-[10px] font-mono text-neutral-500 pt-2 px-1">
            <span>Client storage: LocalStorage sandbox</span>
            <button
              onClick={() => {
                if (confirm("Are you sure you want to reset all stored seat files, pass registration cache and details?")) {
                  onClearAllData();
                  setFullName('');
                  setPhoneNumber('');
                  setEmailAddress('');
                  setTargetExam('UPSC Civil Services');
                  alert("Student storage cleared! Restarting local variables.");
                  onSelectTab('home');
                }
              }}
              className="text-red-500 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw size={11} /> Clear All App Cache
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
