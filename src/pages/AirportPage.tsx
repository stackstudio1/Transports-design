import React from 'react';
import { AirportFeatureSection } from '../components/AirportFeatureSection';
import { DestinationArrivalSection } from '../components/DestinationArrivalSection';
import { PageId } from '../types/navigation';
import { Plane, Clock, ShieldCheck, CheckCircle2, Luggage, ArrowUpRight, Phone, AlertCircle } from 'lucide-react';
import { CONTACT_INFO } from '../data/taxiData';

interface AirportPageProps {
  onOpenBooking: (prefill?: any) => void;
  onNavigate: (page: PageId) => void;
}

export const AirportPage: React.FC<AirportPageProps> = ({ onOpenBooking, onNavigate }) => {
  return (
    <div className="pt-24 lg:pt-28 bg-[#0B0D12] text-white min-h-screen">
      {/* Header Banner */}
      <div className="bg-[#090B10] border-b border-white/10 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#E5A910] uppercase mb-2">
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:underline text-[#9CA3AF]"
                >
                  Home
                </button>
                <span>/</span>
                <span className="font-bold">Delhi IGI Airport Transfers</span>
              </div>
              <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-white">
                Delhi IGI <span className="text-[#E5A910]">Airport Transfers</span>
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#9CA3AF] max-w-2xl leading-relaxed">
                Dedicated non-stop airport transfers connecting Ludhiana and Punjab directly to Indira Gandhi International Airport Terminals 1, 2, and 3. Flight delay buffer and curbside greeting included.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                onOpenBooking({
                  to: 'Delhi IGI Airport (T3)',
                  tripType: 'One Way',
                })
              }
              className="btn-3d-gold px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider rounded-xl inline-flex items-center gap-2 shrink-0"
            >
              <span>Book Airport Cab</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Airport Feature Section */}
      <AirportFeatureSection
        onOpenBooking={(prefill) => onOpenBooking(prefill)}
      />

      {/* Terminal Breakdown Guide */}
      <section className="py-16 bg-[#0E1118] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#E5A910] block mb-2">
              TERMINAL DROP GUIDELINES
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold uppercase text-white">
              Direct Curbside Ramp Access at IGI
            </h2>
            <p className="text-xs sm:text-sm text-[#9CA3AF] mt-2 leading-relaxed">
              We drop you right in front of the departure entrance gates at all three terminals, assisting with your luggage trolleys.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 rounded-2xl bg-[#12151D] border border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#E5A910] px-2.5 py-1 rounded bg-[#E5A910]/10 border border-[#E5A910]/20">
                  TERMINAL 3
                </span>
                <span className="text-xs text-[#9CA3AF]">Curbside Pillar 4-6</span>
              </div>
              <h3 className="font-heading text-xl font-bold uppercase text-white">
                International & Major Domestic
              </h3>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                Serving all overseas international flights, Air India, Vistara, and select premium domestic flights.
              </p>
              <ul className="text-xs text-white/80 space-y-1.5 pt-2 border-t border-white/5">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Departure ramp gates 1 through 8</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Free 45-minute flight delay buffer</span>
                </li>
              </ul>
            </div>

            <div className="p-7 rounded-2xl bg-[#12151D] border border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-white px-2.5 py-1 rounded bg-white/10 border border-white/15">
                  TERMINAL 2
                </span>
                <span className="text-xs text-[#9CA3AF]">Departure Level</span>
              </div>
              <h3 className="font-heading text-xl font-bold uppercase text-white">
                Domestic Express Terminal
              </h3>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                Serving domestic low-cost flights including IndiGo and select connecting carriers.
              </p>
              <ul className="text-xs text-white/80 space-y-1.5 pt-2 border-t border-white/5">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Adjacent to T3 metro connection</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Direct curbside trolley access</span>
                </li>
              </ul>
            </div>

            <div className="p-7 rounded-2xl bg-[#12151D] border border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-white px-2.5 py-1 rounded bg-white/10 border border-white/15">
                  TERMINAL 1
                </span>
                <span className="text-xs text-[#9CA3AF]">Domestic T1D / T1C</span>
              </div>
              <h3 className="font-heading text-xl font-bold uppercase text-white">
                Revamped Domestic Hub
              </h3>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                Dedicated domestic hub for budget flyers traveling to Mumbai, Bangalore, Goa, and Srinagar.
              </p>
              <ul className="text-xs text-white/80 space-y-1.5 pt-2 border-t border-white/5">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Fast highway exit from NH 48</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>24/7 designated drop bays</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Destination Arrival Showcase */}
      <DestinationArrivalSection onOpenBooking={() => onOpenBooking()} />
    </div>
  );
};
