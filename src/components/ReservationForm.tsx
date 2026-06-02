import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, AlertTriangle, MessageSquareCode, PhoneCall } from 'lucide-react';
import { BookingDetails } from '../types';
import { BUSINESS_INFO } from '../data';

interface ReservationFormProps {
  darkMode: boolean;
  selectedPlan: string;
  selectedSeat: string;
  onClearSeatSelection: () => void;
  onPlanChange: (planId: string) => void;
}

export default function ReservationForm({ 
  darkMode, 
  selectedPlan, 
  selectedSeat, 
  onClearSeatSelection,
  onPlanChange
}: ReservationFormProps) {
  
  const LOCAL_STORAGE_KEY = 'bookworm_reservation_draft';

  // State hooks
  const [formData, setFormData] = useState<BookingDetails>({
    fullName: '',
    phoneNumber: '',
    email: '',
    preferredSeatNumber: '',
    membershipPlan: 'monthly', // default
    message: ''
  });

  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  // Restore draft from LocalStorage on mount
  useEffect(() => {
    const savedDraft = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedDraft) {
      try {
        const parsed = JSON.parse(savedDraft);
        setFormData((prev) => ({
          ...prev,
          ...parsed,
          // Always let interactive selection OVERWRITE the draft settings if selected via clicks:
          preferredSeatNumber: selectedSeat || parsed.preferredSeatNumber,
          membershipPlan: selectedPlan || parsed.membershipPlan
        }));
      } catch (e) {
        console.error('Failed parsing enquiry draft', e);
      }
    }
  }, []);

  // Sync interactive props to form data
  useEffect(() => {
    if (selectedSeat) {
      setFormData(prev => ({ ...prev, preferredSeatNumber: selectedSeat }));
    }
  }, [selectedSeat]);

  useEffect(() => {
    if (selectedPlan) {
      setFormData(prev => ({ ...prev, membershipPlan: selectedPlan }));
    }
  }, [selectedPlan]);

  // Save changes to draft on change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const updated = { ...formData, [name]: value };
    setFormData(updated);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));

    if (name === 'membershipPlan') {
      onPlanChange(value);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorText(null);

    // Manual client-side validation
    if (!formData.fullName.trim()) {
      setErrorText('Please enter your full name.');
      setSubmitting(false);
      return;
    }
    if (!formData.phoneNumber.trim() || formData.phoneNumber.length < 10) {
      setErrorText('Please enter a valid 10-digit mobile number.');
      setSubmitting(false);
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setErrorText('Please enter a valid email address.');
      setSubmitting(false);
      return;
    }

    try {
      // Post to Formspree action
      const response = await fetch(BUSINESS_INFO.formAction, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          'Name': formData.fullName,
          'Phone': formData.phoneNumber,
          'Email': formData.email,
          'Preferred Cabin Seat/Desk Code': formData.preferredSeatNumber || 'Not pre-selected',
          'Selected Pass Plan': formData.membershipPlan,
          'Enquiry Message': formData.message || 'No custom requirements specified.'
        }),
      });

      if (response.ok) {
        setFormSubmitted(true);
        // Clear drafts on success
        localStorage.removeItem(LOCAL_STORAGE_KEY);
        // Clear components seats hooks
        onClearSeatSelection();
      } else {
        const data = await response.json();
        if (data && data.errors) {
          setErrorText(data.errors.map((err: any) => err.message).join(', '));
        } else {
          setErrorText('Unable to register enquiry. Please check your network and retry.');
        }
      }
    } catch (err: any) {
      console.error('Form submission issue', err);
      // Fallback submission if CORS blocks fetch or offline - user can still use fallback alert:
      setErrorText('Temporary offline submission state. You can still instantly secure your seat via WhatsApp below.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setFormData({
      fullName: '',
      phoneNumber: '',
      email: '',
      preferredSeatNumber: '',
      membershipPlan: 'monthly',
      message: ''
    });
    setFormSubmitted(false);
    setErrorText(null);
  };

  // Setup WhatsApp Pre-filled payload
  const whatsappText = encodeURIComponent(
    `Hello BookWorm Library Chamba!\n\n` +
    `I have just submitted my seat reservation enquiry.\n\n` +
    `• Name: ${formData.fullName}\n` +
    `• Plan: ${formData.membershipPlan.toUpperCase()} PASS\n` +
    `• Mobile Contact: ${formData.phoneNumber}\n` +
    `• Seat Pref: ${formData.preferredSeatNumber || 'Flexible'}\n` +
    `• Note: ${formData.message || 'Ready to start!'}\n\n` +
    `Please confirm my slot and active cabin booking, thank you so much!`
  );

  const whatsappUrl = `https://wa.me/919816402487?text=${whatsappText}`;

  return (
    <div className={`p-6 sm:p-10 rounded-3xl border flex flex-col justify-between ${
      darkMode ? 'bg-[#333333]/30 border-neutral-800' : 'bg-white border-neutral-200'
    }`}>
      
      {/* Submitted Success layout */}
      {formSubmitted ? (
        <div className="text-center py-10 px-4 flex flex-col items-center">
          <div className="w-18 h-18 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-6">
            <CheckCircle2 size={42} strokeWidth={2.2} />
          </div>
          
          <h3 className={`font-display font-extrabold text-2xl tracking-tight mb-3 ${
            darkMode ? 'text-white' : 'text-neutral-900'
          }`}>
            Registration Received!
          </h3>
          
          <p className="text-sm text-neutral-400 font-sans leading-relaxed max-w-sm mx-auto mb-10">
            Excellent! Your pass requirements have been recorded in Formspree. Our Sultanpur administrator will dispatch a details proposal shortly.
          </p>

          <div className="flex flex-col gap-3 w-full sm:max-w-xs">
            {/* CTA action for instant verification via mobile */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 bg-[#25D366] hover:bg-[#128C7E] text-white font-display font-black text-center text-xs tracking-wider uppercase rounded-xl shadow-lg transition-all flex items-center justify-center space-x-2.5 cursor-pointer"
            >
              <MessageSquareCode size={18} />
              <span>Confirm on WhatsApp</span>
            </a>

            <button
              onClick={handleResetForm}
              className="w-full py-3 border border-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-950 rounded-xl text-xs font-mono transition-all font-semibold"
            >
              Submit Another Inquiry
            </button>
          </div>
        </div>
      ) : (
        /* Actual Form Elements */
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <h3 className={`font-display font-bold text-lg mb-1.5 ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
              Pass Registration Enquiry
            </h3>
            <p className="text-xs text-neutral-400 font-sans">
              Fields with asterisks are mandatory. Drafts are automatically stored locally.
            </p>
          </div>

          {/* Validation indicators */}
          {errorText && (
            <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start space-x-2 text-xs font-medium text-red-500 font-sans">
              <AlertTriangle size={16} className="flex-shrink-0 mt-0.5" />
              <span>{errorText}</span>
            </div>
          )}

          {/* User Fields Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-400 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                name="fullName"
                required
                placeholder="eg. Nitish Kaushal"
                value={formData.fullName}
                onChange={handleInputChange}
                className={`w-full p-3.5 rounded-xl border text-sm font-sans focus:outline-none focus:border-[#137A9C] transition-all ${
                  darkMode 
                    ? 'bg-neutral-900/60 border-neutral-800 text-white placeholder-neutral-600' 
                    : 'bg-neutral-50 border-neutral-200 text-neutral-800 placeholder-neutral-400'
                }`}
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-400 mb-2">
                Mobile Number *
              </label>
              <input
                type="tel"
                name="phoneNumber"
                required
                maxLength={10}
                placeholder="eg. 9816402487"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                className={`w-full p-3.5 rounded-xl border text-sm font-sans focus:outline-none focus:border-[#137A9C] transition-all ${
                  darkMode 
                    ? 'bg-neutral-900/60 border-neutral-800 text-white placeholder-neutral-600' 
                    : 'bg-neutral-50 border-neutral-200 text-neutral-800 placeholder-neutral-400'
                }`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-400 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                required
                placeholder="eg. candidate@gmail.com"
                value={formData.email}
                onChange={handleInputChange}
                className={`w-full p-3.5 rounded-xl border text-sm font-sans focus:outline-none focus:border-[#137A9C] transition-all ${
                  darkMode 
                    ? 'bg-neutral-900/60 border-neutral-800 text-white placeholder-neutral-600' 
                    : 'bg-neutral-50 border-neutral-200 text-neutral-800 placeholder-neutral-400'
                }`}
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-400 mb-2">
                Preferred Seat Cabin
              </label>
              <input
                type="text"
                name="preferredSeatNumber"
                readOnly
                placeholder="Select from Seating Chart above"
                value={formData.preferredSeatNumber}
                onClick={() => {
                  const el = document.getElementById('seating-chart-container');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`w-full p-3.5 rounded-xl border text-sm font-mono focus:outline-none cursor-pointer focus:border-[#137A9C] transition-all ${
                  darkMode 
                    ? 'bg-neutral-900/40 border-neutral-800 text-[#2F9FC4] placeholder-neutral-700' 
                    : 'bg-neutral-100 border-neutral-200 text-[#137A9C] placeholder-neutral-400'
                }`}
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-400 mb-2">
              Membership Program
            </label>
            <select
              name="membershipPlan"
              value={formData.membershipPlan}
              onChange={handleInputChange}
              className={`w-full p-3.5 rounded-xl border text-sm font-semibold font-sans focus:outline-none focus:border-[#137A9C] transition-all ${
                darkMode 
                  ? 'bg-neutral-900 border-neutral-800 text-white' 
                  : 'bg-white border-neutral-200 text-neutral-800'
              }`}
            >
              <option value="daily">Daily Pass (₹100 / day)</option>
              <option value="weekly">Weekly Pass (₹600 / week)</option>
              <option value="monthly">Monthly Pass (₹2,000 / month)</option>
              <option value="custom">Custom Flexible Plan (Enquire Pricing)</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-400 mb-2">
              Personal Goal / Message (Optional)
            </label>
            <textarea
              name="message"
              rows={3}
              placeholder="Tell us about the exams you are preparing for or any specific workspace requirements..."
              value={formData.message}
              onChange={handleInputChange}
              className={`w-full p-3.5 rounded-xl border text-sm font-sans focus:outline-none focus:border-[#137A9C] transition-all ${
                darkMode 
                  ? 'bg-neutral-900/60 border-neutral-800 text-white placeholder-neutral-600' 
                  : 'bg-neutral-50 border-neutral-200 text-neutral-800 placeholder-neutral-400'
              }`}
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={submitting}
              id="submit-enquiry-form"
              className={`w-full py-4 bg-gradient-to-r from-[#2F9FC4] to-[#137A9C] text-white font-display font-extrabold text-xs tracking-widest uppercase rounded-xl shadow-lg transition-all flex items-center justify-center space-x-2 cursor-pointer ${
                submitting ? 'opacity-70 cursor-wait' : 'hover:scale-[1.01] active:scale-[0.99] shadow-[#137A9C]/10'
              }`}
            >
              <span>{submitting ? 'Transmitting...' : 'Transmit Pass Enquiry'}</span>
              <Send size={14} />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
