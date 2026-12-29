import React, { useState } from 'react';
import { SERVICES_LIST, ServiceItem } from '../data/taxiData';
import { ArrowRight, Check, Compass, ShieldCheck, Car, Calendar, Clock, Plane } from 'lucide-react';

interface ServicesSectionProps {
  onOpenBooking: (prefill?: { tripType?: 'One Way' | 'Round Trip'; fleet?: string; to?: string }) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenBooking }) => {
  const [selectedService, setSelectedService] = useState<string>('one-way');

  const featured = SERVICES_LIST.find((s) => s.id === 'one-way') || SERVICES_LIST[0];
  const supporting = SERVICES_LIST.filter((s) => s.id !== 'one-way');

  return (
    <section id="stage-choose" className="py-20 lg:py-28 bg-[#0B0D12] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#E5A910]">
              <Car className="w-3.5 h-3.5" />
              <span>STAGE 02 · CHOOSE</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white">
              CHOOSE <span className="text-[#E5A910]">YOUR RIDE.</span>
            </h2>
          </div>
          <p className="text-sm text-[#9CA3AF] max-w-md leading-relaxed">
            From single-leg expressway transfers to round-trip family excursions, our licensed fleet provides non-stop private travel without surge pricing.
          </p>
        </div>

        {/* Asymmetric Editorial Layout: Large Featured Service + Supporting Services */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Large Featured Service Card (One-Way Highway Transfer) */}
          <div className="lg:col-span-6 bg-[#12151D] border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group hover:border-[#E5A910]/40 transition-all shadow-xl">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#E5A910] uppercase tracking-wider">
                  FLAGSHIP SERVICE
                </span>
                <span className="text-xs text-[#9CA3AF] font-mono">01 / EXPRESS</span>
              </div>

              <div>
                <h3 className="font-heading text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
                  {featured.title}
                </h3>
                <p className="text-sm text-[#E5A910] font-medium mt-1">
                  {featured.tagline}
                </p>
              </div>

              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                {featured.description} Pay strictly for the distance you travel from your doorstep in Ludhiana directly to your destination address in Delhi or NCR. Zero return fare penalties.
              </p>

              {/* Core Feature Bullet Points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {featured.features.map((feat, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-white/90">
                    <Check className="w-4 h-4 text-[#E5A910] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 mt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#9CA3AF] tracking-wider block">
                  Starting One-Way Tariff
                </span>
                <span className="font-heading text-2xl font-bold text-white tabular-numbers">
                  ₹3,450.00
                </span>
                <span className="text-[11px] text-[#9CA3AF] block">All tolls & driver allowances included</span>
              </div>

              <button
                onClick={() => onOpenBooking({ tripType: 'One Way' })}
                className="btn-3d-gold w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider rounded-xl group"
              >
                <span>Book this service</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Supporting Services: 4 Compact Cards with Individual Differentiation */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {supporting.slice(0, 4).map((service, idx) => {
              const serviceBadge =
                service.id === 'airport-taxi'
                  ? 'FLIGHT TRACKING'
                  : service.id === 'round-trip'
                  ? 'RETAIN CHAUFFEUR'
                  : service.id === 'corporate-taxi'
                  ? 'GST INVOICE'
                  : 'HOURLY & DAY';

              return (
                <div
                  key={service.id}
                  className="bg-[#12151D] border border-white/10 rounded-2xl p-5 sm:p-6 flex flex-col justify-between hover:border-[#E5A910]/30 transition-all group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#E5A910]">
                        0{idx + 2}
                      </span>
                      <span className="text-[10px] font-mono uppercase font-bold text-[#9CA3AF] bg-white/5 px-2 py-0.5 rounded border border-white/5">
                        {serviceBadge}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-heading text-lg font-bold uppercase tracking-tight text-white group-hover:text-[#E5A910] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-[11px] text-[#E5A910] font-medium mt-0.5">
                        {service.tagline}
                      </p>
                    </div>

                    <p className="text-xs text-[#9CA3AF] leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-3 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[11px] text-[#9CA3AF]">
                      {service.recommendedFleet}
                    </span>
                    <button
                      onClick={() =>
                        onOpenBooking({
                          tripType: service.id === 'round-trip' ? 'Round Trip' : 'One Way',
                        })
                      }
                      className="btn-3d-gold inline-flex items-center gap-1.5 px-4 py-2 text-xs font-extrabold uppercase tracking-wider rounded-xl"
                    >
                      <span>Book</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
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
