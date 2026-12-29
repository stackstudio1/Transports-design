import React from 'react';
import { ArrowUpRight, MapPin, Navigation, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { CONTACT_INFO } from '../data/taxiData';

interface DestinationArrivalSectionProps {
  onOpenBooking: () => void;
}

export const DestinationArrivalSection: React.FC<DestinationArrivalSectionProps> = ({ onOpenBooking }) => {
  return (
    <section className="py-24 lg:py-32 bg-[#090B10] text-white border-b border-white/10 relative overflow-hidden">
      {/* Background Graphic: Warm golden arrival glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[350px] bg-[#E5A910]/7 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Visual Typography Statement */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#E5A910] uppercase">
              <MapPin className="w-3.5 h-3.5" />
              <span>FINAL DESTINATION · STAGE 05</span>
            </div>

            <h2 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight text-white leading-[1.05]">
              Wherever <br />
              the road <br />
              <span className="text-[#E5A910]">leads.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#9CA3AF] max-w-xl leading-relaxed">
              From dawn departures in Punjab to late-night returns from Delhi NCR terminals, our chauffeured fleet connects your destinations with unyielding punctuality, verified safety, and transparent fixed pricing.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={onOpenBooking}
                className="btn-3d-gold inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs font-extrabold uppercase tracking-wider rounded-xl group"
              >
                <span>BOOK YOUR NEXT RIDE</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              <a
                href={`tel:${CONTACT_INFO.primaryPhoneRaw}`}
                className="btn-3d-dark inline-flex items-center justify-center gap-2 px-6 py-4 text-xs font-bold uppercase tracking-wider rounded-xl"
              >
                <span>CALL DISPATCH · {CONTACT_INFO.primaryPhone}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Destination Terminal Highlights Grid */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 sm:p-7 bg-[#12151D] border border-white/10 rounded-2xl space-y-4 shadow-xl">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#E5A910] block">
                DESTINATION HUBS COVERED
              </span>

              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between pb-3 border-b border-white/5">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                    <span className="font-bold text-white uppercase">Delhi IGI Airport (T1, T2, T3)</span>
                  </div>
                  <span className="font-mono text-[#9CA3AF]">Curbside Drop</span>
                </div>

                <div className="flex items-center justify-between pb-3 border-b border-white/5">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#E5A910] shrink-0" />
                    <span className="font-bold text-white uppercase">Delhi NCR & Gurugram CyberCity</span>
                  </div>
                  <span className="font-mono text-[#9CA3AF]">Doorstep Transit</span>
                </div>

                <div className="flex items-center justify-between pb-3 border-b border-white/5">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-white/50 shrink-0" />
                    <span className="font-bold text-white uppercase">New Delhi Railway Station</span>
                  </div>
                  <span className="font-mono text-[#9CA3AF]">Direct Drop</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-white/50 shrink-0" />
                    <span className="font-bold text-white uppercase">Chandigarh & Pan-India Outstation</span>
                  </div>
                  <span className="font-mono text-[#9CA3AF]">Express Corridor</span>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-[#9CA3AF]">
                <span>24/7 Guaranteed Commercial AITP Fleet</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Active 365 Days
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
