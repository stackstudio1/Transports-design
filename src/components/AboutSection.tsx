import React from 'react';
import { ShieldCheck, Award, Clock, MapPin, CheckCircle, Navigation } from 'lucide-react';
import { CONTACT_INFO } from '../data/taxiData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#0B0D12] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-8">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E5A910] uppercase">
            ABOUT THE SERVICE
          </span>
          <div className="w-10 h-[1px] bg-[#E5A910]" />
          <span className="text-xs text-[#9CA3AF] uppercase font-mono">
            PUNJAB ⇄ DELHI HIGHWAY MOBILITY
          </span>
        </div>

        {/* Split Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Large Statement */}
          <div className="lg:col-span-7 space-y-8">
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-white leading-[1.05]">
              The journey matters <br />
              as much as <br />
              <span className="text-[#E5A910]">the destination.</span>
            </h2>

            <div className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div>
                <span className="block font-heading text-3xl sm:text-4xl font-extrabold text-white tabular-numbers">
                  10+ YEARS
                </span>
                <span className="text-xs uppercase tracking-wider text-[#9CA3AF] font-bold font-mono">
                  EXCELLENCE
                </span>
              </div>
              <div>
                <span className="block font-heading text-3xl sm:text-4xl font-extrabold text-white tabular-numbers">
                  100%
                </span>
                <span className="text-xs uppercase tracking-wider text-[#9CA3AF] font-bold font-mono">
                  AC FLEET
                </span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="block font-heading text-3xl sm:text-4xl font-extrabold text-white tabular-numbers">
                  0 STRESS
                </span>
                <span className="text-xs uppercase tracking-wider text-[#9CA3AF] font-bold font-mono">
                  DIRECT PICKUP
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Business Description & Editorial Card */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-7 sm:p-8 bg-[#12151D] border border-white/10 rounded-2xl relative shadow-xl">
              <div className="w-1.5 h-10 bg-[#E5A910] absolute -left-[1px] top-8 rounded-r" />

              <p className="text-sm sm:text-base text-white/95 leading-relaxed font-medium">
                {CONTACT_INFO.brandName} provides safe, comfortable, and dependable chauffeured taxi travel between Ludhiana, Delhi IGI Airport, and destinations across India.
              </p>

              <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed mt-4">
                Headquartered in Haibowal, Ludhiana, our fleet operates round the clock with handpicked commercial chauffeurs who specialize in long-distance highway corridors, fog navigation, and punctual airport arrivals.
              </p>

              <div className="pt-5 mt-5 border-t border-white/5 space-y-2.5 text-xs text-[#9CA3AF]">
                <div className="flex items-center gap-2 text-white/90">
                  <CheckCircle className="w-4 h-4 text-[#E5A910] shrink-0" />
                  <span>Licensed All-India Commercial Tourist Vehicles</span>
                </div>
                <div className="flex items-center gap-2 text-white/90">
                  <CheckCircle className="w-4 h-4 text-[#E5A910] shrink-0" />
                  <span>Transparent All-Inclusive Pricing (Tolls & State Taxes Included)</span>
                </div>
                <div className="flex items-center gap-2 text-white/90">
                  <CheckCircle className="w-4 h-4 text-[#E5A910] shrink-0" />
                  <span>Direct Haibowal Dispatch: +91 91500 00642</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
