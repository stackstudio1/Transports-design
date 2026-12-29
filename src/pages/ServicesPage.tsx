import React from 'react';
import { ServicesSection } from '../components/ServicesSection';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { PageId } from '../types/navigation';
import { ShieldCheck, CheckCircle2, ArrowUpRight, Zap, Sparkles, Clock, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/taxiData';

interface ServicesPageProps {
  onOpenBooking: (prefill?: any) => void;
  onNavigate: (page: PageId) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenBooking, onNavigate }) => {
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
                <span className="font-bold">Intercity Services</span>
              </div>
              <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-white">
                Intercity <span className="text-[#E5A910]">Taxi Services</span>
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#9CA3AF] max-w-2xl leading-relaxed">
                Tailored chauffeured transport options for every travel requirement. Whether you need a quick one-way highway transfer or a multi-day executive round-trip, we have you covered.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="btn-3d-gold px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider rounded-xl inline-flex items-center gap-2 shrink-0"
            >
              <span>Book Any Service</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Interactive Services Component */}
      <ServicesSection onOpenBooking={(prefill) => onOpenBooking(prefill)} />

      {/* 4-Step Reservation Process */}
      <HowItWorksSection onOpenBooking={() => onOpenBooking()} />

      {/* Comprehensive Inclusions Guarantee Grid */}
      <section className="py-16 bg-[#0E1118] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#E5A910] block mb-2">
              TRANSPARENT VALUE PROPOSITION
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold uppercase text-white">
              Every Service Tariff Includes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'All Toll Taxes Covered',
                desc: 'Includes automated FASTag toll deductions across all toll plazas between Punjab, Haryana, and Delhi.',
              },
              {
                title: 'Commercial State Permits',
                desc: 'All border crossing commercial taxes and road taxes are prepaid by us with zero extra demands.',
              },
              {
                title: 'Driver Allowance & Fuel',
                desc: 'All fuel, driver food/night halts, and highway expenses are fully factored into your initial quote.',
              },
              {
                title: 'Zero Advance Cancellation',
                desc: 'Change of plans? Cancel or reschedule without penalty up to 2 hours prior to scheduled departure.',
              },
            ].map((inc) => (
              <div
                key={inc.title}
                className="p-6 rounded-2xl bg-[#12151D] border border-white/10 space-y-2.5"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <h3 className="font-heading text-base font-bold text-white uppercase">
                  {inc.title}
                </h3>
                <p className="text-xs text-[#9CA3AF] leading-relaxed">
                  {inc.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
