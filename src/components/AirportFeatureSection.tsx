import React from 'react';
import { Plane, Clock, ShieldCheck, Luggage, ArrowUpRight, Phone, CheckCircle, Navigation } from 'lucide-react';
import { CONTACT_INFO } from '../data/taxiData';

interface AirportFeatureSectionProps {
  onOpenBooking: (prefill?: { to?: string; tripType?: 'One Way' | 'Round Trip' }) => void;
}

export const AirportFeatureSection: React.FC<AirportFeatureSectionProps> = ({ onOpenBooking }) => {
  const airportFeatures = [
    {
      title: "Live Flight Tracking",
      desc: "Our dispatch team monitors your flight status in real time. We automatically adjust pickup timings for early landings or flight delays.",
      icon: Clock,
    },
    {
      title: "Curbside Terminal Reception",
      desc: "Direct drop-off and pickup right at the departure gates of IGI Airport Terminal 3, Terminal 2, and Terminal 1.",
      icon: Navigation,
    },
    {
      title: "Generous Luggage Capacity",
      desc: "Dedicated spacious boots accommodating international flight luggage, extra cartons, and oversized bags without cramped seating.",
      icon: Luggage,
    },
    {
      title: "45-Min Complimentary Wait Time",
      desc: "Relax through customs and baggage carousel retrieval. We provide 45 minutes of zero-charge waiting upon landing.",
      icon: ShieldCheck,
    },
  ];

  return (
    <section id="airport-feature" className="py-20 lg:py-28 bg-[#0E1118] text-white border-b border-white/10 relative overflow-hidden">
      {/* Ambient background accents */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#E5A910]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Feature Headline & Editorial Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#E5A910] uppercase">
              <Plane className="w-3.5 h-3.5" />
              <span>DELHI IGI AIRPORT TRANSFERS</span>
            </div>

            <div className="space-y-2">
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white leading-tight">
                Start and finish your journey <br />
                <span className="text-[#E5A910]">without the stress.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#9CA3AF] max-w-lg leading-relaxed">
                Catching an international flight or arriving late at night in Delhi? Our non-stop highway cabs connect your Ludhiana doorstep straight to Delhi Indira Gandhi International Airport in smooth comfort.
              </p>
            </div>

            {/* Airport Terminal Gate Coverage */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/90 pt-1">
              <span>Terminal 3 (International)</span>
              <span className="text-white/30" aria-hidden="true">·</span>
              <span>Terminal 2 (Domestic)</span>
              <span className="text-white/30" aria-hidden="true">·</span>
              <span>Terminal 1 (LCC)</span>
            </div>

            {/* Visual Terminal Storytelling Frame */}
            <div className="relative rounded-2xl overflow-hidden border border-white/10 aspect-[21/9] sm:aspect-[24/9] shadow-lg group">
              <img
                src="https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&w=1200&q=80"
                alt="Delhi Indira Gandhi International Airport Terminal Drop"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D12] via-[#0B0D12]/40 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-mono">
                <span className="text-white font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  DELHI IGI T3 INTERNATIONAL DEPARTURES
                </span>
                <span className="text-[#E5A910] font-semibold">Direct Curbside Ramp</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3.5">
              <button
                onClick={() =>
                  onOpenBooking({
                    to: 'Delhi (IGI Airport T3 / NCR)',
                    tripType: 'One Way',
                  })
                }
                className="btn-3d-gold inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider rounded-xl group"
              >
                <span>BOOK AIRPORT TRANSFER</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              <a
                href={`tel:${CONTACT_INFO.primaryPhoneRaw}`}
                className="btn-3d-dark inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-wider rounded-xl"
              >
                <Phone className="w-4 h-4 text-[#E5A910]" />
                <span>Call Airport Hotline</span>
              </a>
            </div>
          </div>

          {/* Right Column: 4 Key Value Pillars in Geometric Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {airportFeatures.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#12151D] border border-white/10 rounded-2xl p-6 flex flex-col justify-between hover:border-[#E5A910]/40 transition-all group"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[#1A1E29] text-[#E5A910] flex items-center justify-center border border-white/10 group-hover:bg-[#E5A910] group-hover:text-[#0B0D12] transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>

                    <h3 className="font-heading text-base font-bold uppercase tracking-tight text-white">
                      {item.title}
                    </h3>

                    <p className="text-xs text-[#9CA3AF] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-4 mt-3 border-t border-white/5 flex items-center gap-1.5 text-[11px] text-[#E5A910] font-semibold">
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>Flight Assured</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
