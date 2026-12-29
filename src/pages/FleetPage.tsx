import React from 'react';
import { FleetSection } from '../components/FleetSection';
import { FLEET_CATEGORIES, CONTACT_INFO } from '../data/taxiData';
import { Car, ShieldCheck, Check, Phone, ArrowUpRight, Sparkles, Luggage, Users } from 'lucide-react';
import { PageId } from '../types/navigation';

interface FleetPageProps {
  onOpenBooking: (prefill?: any) => void;
  onNavigate: (page: PageId) => void;
}

export const FleetPage: React.FC<FleetPageProps> = ({ onOpenBooking, onNavigate }) => {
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
                <span className="font-bold">Our Fleet & Vehicles</span>
              </div>
              <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-white">
                Chauffeured <span className="text-[#E5A910]">Fleet Details</span>
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#9CA3AF] max-w-2xl leading-relaxed">
                Clean, modern, and licensed commercial vehicles tailored for NH 44 highway comfort. Every vehicle features chilled dual AC, verified FASTag toll units, and professional uniformed drivers.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="btn-3d-gold px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider rounded-xl inline-flex items-center gap-2 shrink-0"
              >
                <span>Book Any Vehicle</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Interactive Fleet Section */}
      <FleetSection onOpenBooking={(prefill) => onOpenBooking(prefill)} />

      {/* Fleet Standards & Hygiene Details Grid */}
      <section className="py-16 lg:py-20 bg-[#0E1118] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#E5A910] block mb-2">
              ZERO COMPROMISE STANDARDS
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold uppercase text-white">
              Every Vehicle Includes
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'High-Output Dual AC',
                desc: 'Guaranteed functional air-conditioning tested before dispatch, even in peak 45°C summer months.',
                icon: Sparkles,
              },
              {
                title: 'Ample Luggage Storage',
                desc: 'Dedicated cavernous boot space for airline suitcases, baby strollers, and outstation bags.',
                icon: Luggage,
              },
              {
                title: 'Clean Sanitized Cabins',
                desc: 'Thoroughly vacuumed upholstery, sanitized door handles, and fresh air fresheners before every trip.',
                icon: ShieldCheck,
              },
              {
                title: 'Verified Highway Driver',
                desc: 'Minimum 5+ years NH 44 experience, background verified with valid commercial driving badge.',
                icon: Users,
              },
            ].map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="p-6 rounded-2xl bg-[#12151D] border border-white/10 space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#E5A910]/15 text-[#E5A910] border border-[#E5A910]/30 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading text-base font-bold uppercase text-white">
                    {f.title}
                  </h3>
                  <p className="text-xs text-[#9CA3AF] leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Direct Chauffeur Hotline Callout */}
          <div className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-[#12151D] to-[#181C26] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-heading text-xl font-bold uppercase text-white">
                Need extra luggage space or special vehicle requests?
              </h3>
              <p className="text-xs text-[#9CA3AF] mt-1">
                Our Haibowal dispatch coordinators will match you with the ideal vehicle category.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={`tel:${CONTACT_INFO.primaryPhoneRaw}`}
                className="btn-3d-gold px-6 py-3 text-xs font-extrabold uppercase tracking-wider rounded-xl inline-flex items-center gap-2"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Chauffeur Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
