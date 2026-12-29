import React from 'react';
import { DESTINATIONS, DestinationRoute } from '../data/taxiData';
import { ArrowRight, MapPin, Clock, Navigation, CheckCircle2 } from 'lucide-react';

interface DestinationsSectionProps {
  onSelectRoute: (from: string, to: string) => void;
}

export const DestinationsSection: React.FC<DestinationsSectionProps> = ({ onSelectRoute }) => {
  return (
    <section id="routes" className="py-20 lg:py-28 bg-[#0B0D12] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#E5A910] uppercase">
              <Navigation className="w-3.5 h-3.5" />
              <span>POPULAR CORRIDORS</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white">
              Highway Network & <span className="text-[#E5A910]">Verified Routes.</span>
            </h2>
          </div>
          <p className="text-sm text-[#9CA3AF] max-w-md leading-relaxed">
            High-frequency door-to-door highway routes with fixed fares, commercial toll pass inclusion, and zero return penalty on one-way rides.
          </p>
        </div>

        {/* Flagship Route Showcase Banner */}
        <div className="mb-8 p-6 sm:p-8 bg-[#12151D] border border-[#E5A910]/30 rounded-2xl relative overflow-hidden group hover:border-[#E5A910] transition-all shadow-xl">
          <div className="w-2 h-full bg-[#E5A910] absolute left-0 top-0" />

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-xs text-[#9CA3AF]">
                <span className="text-[#E5A910] font-extrabold text-xs uppercase font-mono tracking-wider">
                  Primary Express Corridor
                </span>
                <span className="text-white/20">·</span>
                <span>24/7 Guaranteed Daily Departures</span>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 font-heading text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
                <span>LUDHIANA</span>
                <span className="text-[#E5A910]">→</span>
                <span>DELHI NCR / IGI T3</span>
              </div>

              <p className="text-sm text-[#9CA3AF] max-w-2xl leading-relaxed">
                Direct doorstep pickup across Ludhiana to any Terminal at Indira Gandhi International Airport (T1, T2, T3), New Delhi Station, Connaught Place, or Gurugram.
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/90 pt-1 font-mono">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#E5A910]" />
                  <span>Est. 5.5 – 6.5 Hrs</span>
                </span>
                <span>•</span>
                <span>Distance: ~315 KM via NH 44</span>
                <span>•</span>
                <span>All Tolls & Taxes Included</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-4 shrink-0">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#9CA3AF] tracking-wider block">
                  Starting One-Way Tariff
                </span>
                <span className="font-heading text-3xl font-extrabold text-white tabular-numbers">
                  ₹3,450.00
                </span>
              </div>

              <button
                onClick={() => onSelectRoute('Ludhiana (Doorstep)', 'Delhi (IGI Airport / NCR)')}
                className="btn-3d-gold inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider rounded-xl group"
              >
                <span>Select & Book Route</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Regional Routes Grid: FROM → TO Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {DESTINATIONS.map((dest) => (
            <div
              key={dest.id}
              className="bg-[#12151D] border border-white/10 rounded-2xl p-5 sm:p-6 flex flex-col justify-between hover:border-white/25 transition-all group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-[#9CA3AF]">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#E5A910] font-semibold">
                    {dest.category}
                  </span>
                  <span className="text-white font-mono text-[11px]">{dest.distance}</span>
                </div>

                {/* FROM → TO Visual */}
                <div className="flex items-center gap-2.5 font-heading text-lg font-bold text-white group-hover:text-[#E5A910] transition-colors">
                  <span>{dest.from}</span>
                  <ArrowRight className="w-4 h-4 text-[#E5A910] shrink-0" />
                  <span>{dest.to}</span>
                </div>

                <p className="text-xs text-[#9CA3AF] leading-relaxed">
                  {dest.description}
                </p>

                <div className="flex items-center justify-between text-xs font-mono pt-1">
                  <span className="text-[#9CA3AF]">{dest.duration}</span>
                  <span className="text-[#E5A910] font-bold text-sm tabular-numbers">{dest.startingPrice}</span>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] font-mono text-emerald-400 font-medium">
                  Tolls & Tax Included
                </span>
                <button
                  type="button"
                  onClick={() => onSelectRoute(dest.from, dest.to)}
                  className="btn-3d-gold inline-flex items-center gap-1.5 px-4 py-2 text-xs font-extrabold uppercase rounded-xl"
                >
                  <span>Book</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
