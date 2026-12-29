import React, { useState } from 'react';
import { CONTACT_INFO } from '../data/taxiData';
import { Phone, MessageSquare, Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import { SegmentedPhoneInput } from './SegmentedPhoneInput';
import { SegmentedNumberDisplay } from './SegmentedNumberDisplay';

export const ContactSection: React.FC = () => {
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formRoute, setFormRoute] = useState('Ludhiana to Delhi');
  const [formMessage, setFormMessage] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleQuickInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `*DIRECT HIGHWAY TAXI ENQUIRY*\n` +
      `• *Name:* ${formName}\n` +
      `• *Phone:* ${formPhone}\n` +
      `• *Requested Route:* ${formRoute}\n` +
      (formMessage ? `• *Message:* ${formMessage}\n` : '') +
      `Please let me know car options and quotes.`
    );
    window.open(`https://wa.me/919150000642?text=${text}`, '_blank');
    setSentSuccess(true);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#0B0D12] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 mb-3 text-xs font-mono font-bold tracking-widest text-[#E5A910] uppercase">
            <Phone className="w-3.5 h-3.5" />
            <span>DISPATCH CONTROL DESK</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white">
            Talk to <span className="text-[#E5A910]">Dispatch.</span>
          </h2>
          <p className="text-sm text-[#9CA3AF] max-w-xl mt-3 leading-relaxed">
            Reach our control desk for custom quotes, early-morning airport departures, or special corporate billing inquiries.
          </p>
        </div>

        {/* Contact Coordinates & Query Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Contact Detail Cards */}
          <div className="lg:col-span-6 space-y-4">
            {/* Primary Phone */}
            <div className="p-6 bg-[#12151D] border border-white/10 rounded-2xl flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#1A1E29] text-[#E5A910] flex items-center justify-center shrink-0 border border-white/10">
                <Phone className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <span className="text-[11px] uppercase tracking-wider text-[#9CA3AF] font-bold block mb-2">
                  24/7 Primary Dispatch Line (Segmented Windows)
                </span>
                <div className="pt-0.5">
                  <SegmentedNumberDisplay
                    phoneNumber={CONTACT_INFO.primaryPhone}
                    phoneRaw={CONTACT_INFO.primaryPhoneRaw}
                    size="lg"
                  />
                </div>
                <span className="text-xs text-[#9CA3AF] mt-2 block">
                  Always answered by an active Haibowal dispatch coordinator.
                </span>
              </div>
            </div>

            {/* Secondary Phone & WhatsApp with Separate Windows */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 bg-[#12151D] border border-white/10 rounded-2xl">
                <div className="flex items-center gap-2 mb-2 text-[#E5A910]">
                  <Phone className="w-4 h-4" />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#9CA3AF]">
                    Backup Line
                  </span>
                </div>
                <div className="pt-1">
                  <SegmentedNumberDisplay
                    phoneNumber={CONTACT_INFO.secondaryPhone}
                    phoneRaw={CONTACT_INFO.secondaryPhoneRaw}
                    size="sm"
                  />
                </div>
                <span className="text-[11px] text-[#9CA3AF] mt-2 block">Toll inquiries & outstation</span>
              </div>

              <div className="p-5 bg-[#12151D] border border-white/10 rounded-2xl">
                <div className="flex items-center gap-2 mb-2 text-[#25D366]">
                  <MessageSquare className="w-4 h-4" />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#9CA3AF]">
                    WhatsApp Desk
                  </span>
                </div>
                <div className="pt-1">
                  <SegmentedNumberDisplay
                    phoneNumber="+91 91500 00642"
                    phoneRaw="+919150000642"
                    size="sm"
                  />
                </div>
                <span className="text-[11px] text-[#9CA3AF] mt-2 block">Immediate chat dispatch</span>
              </div>
            </div>

            {/* Address & Email */}
            <div className="p-6 bg-[#12151D] border border-white/10 rounded-2xl space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#E5A910] shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs uppercase font-bold text-white block">
                    Central Operations Office
                  </span>
                  <p className="text-xs text-[#9CA3AF] mt-0.5">
                    {CONTACT_INFO.address}, {CONTACT_INFO.city}, {CONTACT_INFO.state}, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-white/5">
                <Mail className="w-5 h-5 text-[#E5A910] shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs uppercase font-bold text-white block">
                    Corporate Email Inquiries
                  </span>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="text-xs text-[#9CA3AF] hover:text-white transition-colors"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Quick Direct Query Form */}
          <div className="lg:col-span-6 bg-[#12151D] border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                <div>
                  <h3 className="font-heading text-xl font-bold uppercase tracking-tight text-white">
                    Send Direct Dispatch Inquiry
                  </h3>
                  <p className="text-xs text-[#9CA3AF] mt-0.5">
                    We respond within minutes with vehicle options & quotes.
                  </p>
                </div>
                <span className="text-[11px] font-mono text-[#E5A910] font-bold">24/7 ACTIVE</span>
              </div>

              {sentSuccess ? (
                <div className="py-12 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                  <h4 className="font-heading text-lg font-bold text-white uppercase">Inquiry Opened in WhatsApp</h4>
                  <p className="text-xs text-[#9CA3AF] max-w-sm mx-auto">
                    Your inquiry details have been forwarded to our Haibowal coordinator on WhatsApp. We look forward to driving you!
                  </p>
                  <button
                    onClick={() => setSentSuccess(false)}
                    className="mt-4 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-bold transition-colors"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleQuickInquiry} className="space-y-4">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-[#9CA3AF] mb-1 font-bold">
                        Your Name
                      </label>
                      <input
                        type="text"
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        placeholder="e.g. Harpreet Singh"
                        required
                        className="w-full px-3.5 py-2.5 bg-[#181C26] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E5A910]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-[#9CA3AF] mb-1 font-bold">
                        Contact Phone (Separate Windows for Each Section)
                      </label>
                      <SegmentedPhoneInput
                        value={formPhone}
                        onChange={setFormPhone}
                        required
                        isDarkTheme={true}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#9CA3AF] mb-1 font-bold">
                      Requested Route
                    </label>
                    <select
                      value={formRoute}
                      onChange={(e) => setFormRoute(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#181C26] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E5A910] [&>option]:bg-[#181C26] [&>option]:text-white"
                    >
                      <option value="Ludhiana to Delhi (One Way)">Ludhiana → Delhi (One Way)</option>
                      <option value="Ludhiana to Delhi Airport IGI T3">Ludhiana → Delhi Airport (IGI T3)</option>
                      <option value="Ludhiana to Delhi (Round Trip)">Ludhiana ⇄ Delhi (Round Trip)</option>
                      <option value="Ludhiana to Chandigarh">Ludhiana → Chandigarh</option>
                      <option value="Ludhiana to Amritsar">Ludhiana → Amritsar</option>
                      <option value="Custom Outstation Route">Custom Outstation Route</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#9CA3AF] mb-1 font-bold">
                      Message / Special Requests
                    </label>
                    <textarea
                      rows={3}
                      value={formMessage}
                      onChange={(e) => setFormMessage(e.target.value)}
                      placeholder="e.g. Flight AI 102 arrival at 3 AM / Extra luggage / Round trip return next day"
                      className="w-full px-3.5 py-2.5 bg-[#181C26] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E5A910]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-3d-gold w-full py-4 px-4 text-xs font-extrabold uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 group min-h-[48px]"
                  >
                    <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    <span>Send Inquiry to WhatsApp Dispatch</span>
                  </button>
                </form>
              )}
            </div>

            <div className="pt-4 border-t border-white/5 text-[11px] text-[#9CA3AF] text-center">
              All quotes are strictly guaranteed with all toll charges included.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
