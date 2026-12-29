import React from 'react';
import { ShieldCheck, Clock, CheckCircle2, Award, FileText, PhoneCall, Sparkles } from 'lucide-react';
import { CONTACT_INFO } from '../data/taxiData';

export const WhyChooseUsSection: React.FC = () => {
  const pillars = [
    {
      number: "01",
      title: "GUARANTEED ON-TIME PICKUPS",
      subtitle: "Never Miss A Flight Or Connection",
      description: "Our chauffeurs arrive at your Ludhiana doorstep 15 minutes ahead of schedule. For airport return pickups, flight tracking ensures your driver is waiting at the arrival terminal even if your flight is delayed.",
      icon: Clock,
    },
    {
      number: "02",
      title: "LICENSED & EXPERIENCED CHAUFFEURS",
      subtitle: "Vetted NH 44 Highway Specialists",
      description: "Every driver possesses valid commercial transport permits, police background verification, and extensive night/fog driving experience along the Grand Trunk highway corridor.",
      icon: ShieldCheck,
    },
    {
      number: "03",
      title: "CLEAN & SANITIZED VEHICLES",
      subtitle: "Pristine Climate-Controlled Fleet",
      description: "Our sedans, SUVs, and MPVs undergo pre-trip sanitization and multi-point vehicle inspection. Strict smoke-free policy with functioning dual AC systems.",
      icon: CheckCircle2,
    },
    {
      number: "04",
      title: "TRANSPARENT FIXED FARES",
      subtitle: "Zero Hidden Toll Or Night Surcharges",
      description: "What we quote is what you pay. Standard intercity quotes include highway toll taxes, state road taxes, and driver DA. GST tax invoices are provided for corporate reimbursements.",
      icon: FileText,
    },
    {
      number: "05",
      title: "24/7 HAIBOWAL DISPATCH DESK",
      subtitle: "Real People, Instant Assistance",
      description: "Direct access to our local transport operators in Ludhiana. Reachable day and night via direct phone or WhatsApp without navigating automated call trees.",
      icon: PhoneCall,
    },
  ];

  return (
    <section id="why-choose-us" className="py-20 lg:py-28 bg-[#0E1118] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Editorial Thesis & Commitment */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28 self-start">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#E5A910] uppercase">
              <Award className="w-3.5 h-3.5" />
              <span>THE LUDHIANA-DELHI STANDARD</span>
            </div>

            <h2 className="font-heading text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-white leading-[1.05]">
              MORE THAN <br />
              <span className="text-[#E5A910]">A RIDE.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
              We started with a single promise: intercity cab travel between Punjab and Delhi NCR should be as predictable, safe, and comfortable as a first-class train ride.
            </p>

            <div className="p-5 rounded-2xl bg-[#12151D] border border-white/10 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>Zero Advance Deposit Policy</span>
              </div>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                Confirm your ride immediately without paying advance deposits. Settle your tariff securely with cash, UPI, or card upon safe arrival at your destination.
              </p>
            </div>
          </div>

          {/* Right Column: Visual Storytelling Flow */}
          <div className="lg:col-span-7 space-y-4">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-[#12151D] border border-white/10 rounded-2xl p-6 sm:p-7 hover:border-[#E5A910]/40 transition-all group"
                >
                  <div className="flex items-start justify-between gap-4 pb-3 border-b border-white/5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#1A1E29] text-[#E5A910] flex items-center justify-center font-mono font-bold text-xs shrink-0 group-hover:bg-[#E5A910] group-hover:text-[#0B0D12] transition-colors">
                        {pillar.number}
                      </div>
                      <div>
                        <h3 className="font-heading text-base sm:text-lg font-extrabold uppercase tracking-tight text-white">
                          {pillar.title}
                        </h3>
                        <span className="text-xs text-[#E5A910] font-semibold">
                          {pillar.subtitle}
                        </span>
                      </div>
                    </div>

                    <Icon className="w-5 h-5 text-[#9CA3AF] group-hover:text-[#E5A910] transition-colors shrink-0" />
                  </div>

                  <p className="mt-3 text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
