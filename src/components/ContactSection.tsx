import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import type { ClientInquiry, SiteSettings } from '../types';

interface ContactSectionProps {
  settings: SiteSettings;
  selectedServicePreset?: string;
  onAddInquiry: (inquiry: ClientInquiry) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  settings,
  selectedServicePreset,
  onAddInquiry
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: selectedServicePreset || 'Wedding One Day Service',
    eventDate: '',
    dateFlexible: false,
    budgetRange: '₹64,999/-',
    location: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [prevPreset, setPrevPreset] = useState(selectedServicePreset);

  if (selectedServicePreset && selectedServicePreset !== prevPreset) {
    setPrevPreset(selectedServicePreset);
    setFormData((prev) => ({ ...prev, serviceType: selectedServicePreset }));
  }

  const cleanPhone = settings.phone.replace(/[^0-9]/g, '');

  const buildWhatsAppUrl = () => {
    const text = `Hi ${settings.photographerName}! I'm ${formData.name || 'enquiring'} regarding ${formData.serviceType}. Event Date: ${formData.dateFlexible ? 'Undecided / Flexible' : formData.eventDate || 'TBD'}. Location: ${formData.location || 'TBD'}. Budget: ${formData.budgetRange}. ${formData.message ? `Details: ${formData.message}` : ''}`;
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      alert('Please provide your name and email address.');
      return;
    }

    const newInquiry: ClientInquiry = {
      id: `inq-${Date.now()}`,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      serviceType: formData.serviceType,
      eventDate: formData.dateFlexible ? 'Flexible' : formData.eventDate,
      budgetRange: formData.budgetRange,
      location: formData.location,
      message: formData.message,
      status: 'new',
      createdAt: new Date().toISOString().split('T')[0]
    };

    onAddInquiry(newInquiry);
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-32 bg-[#2b0808] text-[#e7d9d1] relative z-10 border-t border-[#8b0101]/40"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Editorial Invitation */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="ed-label text-[#e7d9d1]/65 mb-4">Reserve Your Celebration</p>
              <h2 className="font-vogue font-normal text-5xl sm:text-6xl lg:text-7xl tracking-[-0.03em] leading-[1.0] text-[#e7d9d1]">
                Let’s tell
                <br />
                <em className="italic font-normal text-[#e7d9d1]">your story.</em>
              </h2>
            </div>

            <div className="space-y-3 pt-2">
              <a
                href={`tel:${settings.phone}`}
                className="block font-vogue text-2xl sm:text-3xl text-[#e7d9d1] hover:opacity-75 transition-opacity"
              >
                {settings.phone}
              </a>
              <a
                href={`mailto:${settings.email}`}
                className="block text-sm text-[#e7d9d1]/80 hover:text-white transition-colors"
              >
                {settings.email}
              </a>
              <p className="text-xs sm:text-sm text-[#e7d9d1]/65 leading-relaxed max-w-sm pt-2">
                {settings.location}
              </p>
            </div>
          </div>

          {/* Right Editorial Lead Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="border border-[#e7d9d1]/25 p-10 sm:p-14 text-center space-y-5">
                <div className="w-14 h-14 rounded-full border border-[#e7d9d1]/40 text-[#e7d9d1] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="font-vogue text-3xl sm:text-4xl text-[#e7d9d1]">
                  Inquiry Received
                </h3>
                <p className="text-sm text-[#e7d9d1]/80 max-w-md mx-auto leading-relaxed">
                  Thank you, {formData.name}. Swaroop Naik &amp; team have received your details and will respond within 24 hours.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="ed-pill bg-[#e7d9d1] text-[#2b0808] hover:bg-[#8b0101] hover:text-[#e7d9d1]"
                  >
                    <span>Continue on WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        serviceType: 'Wedding One Day Service',
                        eventDate: '',
                        dateFlexible: false,
                        budgetRange: '₹64,999/-',
                        location: '',
                        message: ''
                      });
                    }}
                    className="ed-pill border border-[#e7d9d1]/40 text-[#e7d9d1] hover:bg-[#e7d9d1]/10 cursor-pointer"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="ed-label text-[10px] text-[#e7d9d1]/75 block mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="First name or both your names"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#e7d9d1]/[0.04] border border-[#e7d9d1]/30 rounded-lg px-4 py-3 text-sm text-[#e7d9d1] placeholder-[#e7d9d1]/45 focus:outline-none focus:border-[#e7d9d1]"
                    />
                  </div>

                  <div>
                    <label className="ed-label text-[10px] text-[#e7d9d1]/75 block mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#e7d9d1]/[0.04] border border-[#e7d9d1]/30 rounded-lg px-4 py-3 text-sm text-[#e7d9d1] placeholder-[#e7d9d1]/45 focus:outline-none focus:border-[#e7d9d1]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="ed-label text-[10px] text-[#e7d9d1]/75 block mb-2">
                      Celebration / Package
                    </label>
                    <select
                      value={formData.serviceType}
                      onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                      className="w-full bg-[#2b0808] border border-[#e7d9d1]/30 rounded-lg px-4 py-3 text-sm text-[#e7d9d1] focus:outline-none focus:border-[#e7d9d1]"
                    >
                      <option value="Wedding One Day Service">Wedding One Day Service (₹64,999/-)</option>
                      <option value="Pre Wedding One Day Service">Pre Wedding One Day Service (₹29,999/-)</option>
                      <option value="Birthday Shoot">Birthday Shoot — 3 to 4 hrs (₹12,999/-)</option>
                      <option value="Custom Project">Custom Multi-Day / Commercial</option>
                    </select>
                  </div>

                  <div>
                    <label className="ed-label text-[10px] text-[#e7d9d1]/75 block mb-2">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      placeholder="+91 70386 06182"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#e7d9d1]/[0.04] border border-[#e7d9d1]/30 rounded-lg px-4 py-3 text-sm text-[#e7d9d1] placeholder-[#e7d9d1]/45 focus:outline-none focus:border-[#e7d9d1]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="ed-label text-[10px] text-[#e7d9d1]/75 block mb-2">
                      Event Date
                    </label>
                    <input
                      type="date"
                      disabled={formData.dateFlexible}
                      value={formData.eventDate}
                      onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                      className="w-full bg-[#e7d9d1]/[0.04] border border-[#e7d9d1]/30 rounded-lg px-4 py-3 text-sm text-[#e7d9d1] focus:outline-none focus:border-[#e7d9d1] disabled:opacity-40 [color-scheme:dark]"
                    />
                    <label className="inline-flex items-center gap-2 mt-2.5 text-xs text-[#e7d9d1]/75 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.dateFlexible}
                        onChange={(e) => setFormData({ ...formData, dateFlexible: e.target.checked })}
                        className="accent-[#8b0101] w-4 h-4"
                      />
                      <span>Date undecided</span>
                    </label>
                  </div>

                  <div>
                    <label className="ed-label text-[10px] text-[#e7d9d1]/75 block mb-2">
                      Location <span className="normal-case opacity-60 tracking-normal">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      placeholder="City or venue (e.g. Mumbai, Kokan)"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full bg-[#e7d9d1]/[0.04] border border-[#e7d9d1]/30 rounded-lg px-4 py-3 text-sm text-[#e7d9d1] placeholder-[#e7d9d1]/45 focus:outline-none focus:border-[#e7d9d1]"
                    />
                  </div>
                </div>

                <details className="border-y border-[#e7d9d1]/20 py-4 group">
                  <summary className="ed-label text-[11px] text-[#e7d9d1]/85 cursor-pointer list-none flex items-center justify-between">
                    <span>Add a note or extra dates</span>
                    <span className="text-base leading-none group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <div className="pt-4">
                    <textarea
                      rows={3}
                      placeholder="Tell us about your events, guest count, or anything special you have in mind..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[#e7d9d1]/[0.04] border border-[#e7d9d1]/30 rounded-lg px-4 py-3 text-sm text-[#e7d9d1] placeholder-[#e7d9d1]/45 focus:outline-none focus:border-[#e7d9d1]"
                    />
                  </div>
                </details>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="submit"
                    className="ed-pill bg-[#e7d9d1] text-[#2b0808] hover:bg-[#8b0101] hover:text-[#e7d9d1] border border-[#e7d9d1] hover:border-[#8b0101] cursor-pointer"
                  >
                    <span>Send Booking Inquiry</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="ed-pill border border-[#e7d9d1]/45 text-[#e7d9d1] hover:bg-[#e7d9d1]/10"
                  >
                    <span>Chat on WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
