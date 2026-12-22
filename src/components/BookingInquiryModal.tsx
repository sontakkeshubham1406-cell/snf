import React, { useState, useEffect } from 'react';
import { X, Send, Sparkles, CheckCircle2 } from 'lucide-react';
import type { ClientInquiry } from '../types';

interface BookingInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddInquiry: (inquiry: ClientInquiry) => void;
}

const INITIAL_FORM_DATA = {
  name: '',
  email: '',
  phone: '',
  serviceType: 'Wedding One day service',
  eventDate: '',
  budgetRange: '₹64,999/-',
  location: '',
  message: ''
};

export const BookingInquiryModal: React.FC<BookingInquiryModalProps> = ({
  isOpen,
  onClose,
  onAddInquiry
}) => {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      return;
    }

    const newInquiry: ClientInquiry = {
      id: `inq-${Date.now()}`,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      serviceType: formData.serviceType,
      eventDate: formData.eventDate,
      budgetRange: formData.budgetRange,
      location: formData.location,
      message: formData.message,
      status: 'new',
      createdAt: new Date().toISOString().split('T')[0]
    };

    onAddInquiry(newInquiry);
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setFormData(INITIAL_FORM_DATA);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2b0808]/60 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div
        className="relative w-full max-w-2xl bg-[#f7f1ed] border border-[#8b0101]/25 rounded-3xl shadow-2xl p-6 sm:p-8 my-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking inquiry popup"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 hover:bg-[#8b0101] text-[#8b0101] hover:text-white border border-[#8b0101]/20 flex items-center justify-center transition-colors shadow-sm cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="text-center py-10 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-500/40 text-emerald-800 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 id="booking-modal-title" className="font-syne font-bold text-2xl text-[#2b0808]">
              Inquiry Received!
            </h3>
            <p className="text-[#4a2929] text-sm max-w-md mx-auto font-medium">
              Thank you for reaching out. Swaroop Naik and Swaroopnaikfilms team will review your project details and respond via email/WhatsApp within 24 hours.
            </p>
            <div className="pt-2 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFormData(INITIAL_FORM_DATA);
                }}
                className="px-5 py-2.5 rounded-full bg-white hover:bg-white/90 text-[#8b0101] text-xs font-bold uppercase tracking-wider border border-[#8b0101]/30 shadow-sm cursor-pointer"
              >
                Submit Another
              </button>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-6 py-2.5 rounded-full crimson-gradient-bg text-white text-xs font-bold uppercase tracking-wider shadow-md cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8b0101]/10 text-[#8b0101] border border-[#8b0101]/25 text-[11px] font-bold uppercase tracking-widest mb-2">
                <Sparkles className="w-3 h-3 text-[#8b0101]" />
                <span>Reserve Your Date</span>
              </div>
              <h3 id="booking-modal-title" className="font-syne font-bold text-2xl text-[#2b0808]">
                Book Now Inquiry
              </h3>
              <p className="text-xs text-[#4a2929] mt-1">
                Share your event details and we will send a custom proposal within 24 hours.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-[#4a2929] uppercase font-bold block mb-1">Your Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul & Neha"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white border border-[#8b0101]/25 rounded-xl px-4 py-2.5 text-xs text-[#2b0808] placeholder-[#805959] focus:outline-none focus:border-[#8b0101] shadow-sm font-medium"
                />
              </div>

              <div>
                <label className="text-xs text-[#4a2929] uppercase font-bold block mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. swaroopnaikfilms@gmail.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white border border-[#8b0101]/25 rounded-xl px-4 py-2.5 text-xs text-[#2b0808] placeholder-[#805959] focus:outline-none focus:border-[#8b0101] shadow-sm font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-[#4a2929] uppercase font-bold block mb-1">Phone Number</label>
                <input
                  type="tel"
                  placeholder="7038606182"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-white border border-[#8b0101]/25 rounded-xl px-4 py-2.5 text-xs text-[#2b0808] placeholder-[#805959] focus:outline-none focus:border-[#8b0101] shadow-sm font-medium"
                />
              </div>

              <div>
                <label className="text-xs text-[#4a2929] uppercase font-bold block mb-1">Service Required</label>
                <select
                  value={formData.serviceType}
                  onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                  className="w-full bg-white border border-[#8b0101]/25 rounded-xl px-4 py-2.5 text-xs text-[#2b0808] focus:outline-none focus:border-[#8b0101] shadow-sm font-medium"
                >
                  <option value="Wedding One day service">Wedding One day service (₹64,999/-)</option>
                  <option value="Birthday Shoot - 3 to 4 hrs">Birthday Shoot - 3 to 4 hrs (₹12,999/-)</option>
                  <option value="Pre Wedding One day service">Pre Wedding One day service (₹29,999/-)</option>
                  <option value="Custom Project">Custom Project Commission</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-[#4a2929] uppercase font-bold block mb-1">Target Event Date</label>
                <input
                  type="date"
                  value={formData.eventDate}
                  onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                  className="w-full bg-white border border-[#8b0101]/25 rounded-xl px-4 py-2.5 text-xs text-[#2b0808] focus:outline-none focus:border-[#8b0101] shadow-sm font-medium"
                />
              </div>

              <div>
                <label className="text-xs text-[#4a2929] uppercase font-bold block mb-1">Select Package Price</label>
                <select
                  value={formData.budgetRange}
                  onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                  className="w-full bg-white border border-[#8b0101]/25 rounded-xl px-4 py-2.5 text-xs text-[#2b0808] focus:outline-none focus:border-[#8b0101] shadow-sm font-medium"
                >
                  <option value="₹12,999/-">₹12,999/- (Birthday Shoot)</option>
                  <option value="₹29,999/-">₹29,999/- (Pre Wedding)</option>
                  <option value="₹64,999/-">₹64,999/- (Wedding One day)</option>
                  <option value="Custom">Custom Budget</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs text-[#4a2929] uppercase font-bold block mb-1">Event Location / City</label>
              <input
                type="text"
                placeholder="e.g. Shriwardhan, Mumbai, Kokan, Goa..."
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full bg-white border border-[#8b0101]/25 rounded-xl px-4 py-2.5 text-xs text-[#2b0808] placeholder-[#805959] focus:outline-none focus:border-[#8b0101] shadow-sm font-medium"
              />
            </div>

            <div>
              <label className="text-xs text-[#4a2929] uppercase font-bold block mb-1">Project Details & Vision</label>
              <textarea
                rows={3}
                placeholder="Tell us about your story, timeline, preferred aesthetic, or specific requirements..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-white border border-[#8b0101]/25 rounded-xl px-4 py-2.5 text-xs text-[#2b0808] placeholder-[#805959] focus:outline-none focus:border-[#8b0101] shadow-sm font-medium"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full font-syne font-bold text-xs uppercase tracking-wider text-white crimson-gradient-bg hover:brightness-110 shadow-xl shadow-[#8b0101]/25 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Send Booking Inquiry
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
