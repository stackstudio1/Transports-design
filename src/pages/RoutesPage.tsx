import React from 'react';
import { RouteVisualization } from '../components/RouteVisualization';
import { DestinationsSection } from '../components/DestinationsSection';
import { PageId } from '../types/navigation';
import { MapPin, Navigation, Clock, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { CONTACT_INFO } from '../data/taxiData';

interface RoutesPageProps {
  onOpenBooking: (prefill?: any) => void;
  onNavigate: (page: PageId) => void;
  onSelectRoute: (from: string, to: string) => void;
}

export const RoutesPage: React.FC<RoutesPageProps> = ({
  onOpenBooking,
  onNavigate,
  onSelectRoute,
}) => {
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
                <span className="font-bold">Corridor & Routes</span>
              </div>
              <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-white">
                NH 44 <span className="text-[#E5A910]">Corridor & Routes</span>
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#9CA3AF] max-w-2xl leading-relaxed">
                Complete route coverage across Punjab, Haryana, and Delhi NCR. Real-time telemetry, automated FASTag toll clearance, and transparent all-inclusive fares.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="btn-3d-gold px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider rounded-xl inline-flex items-center gap-2 shrink-0"
            >
              <span>Instant Route Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Interactive Corridor Visualizer */}
      <RouteVisualization onOpenBooking={() => onOpenBooking()} />

      {/* Detailed Destination Cards */}
      <DestinationsSection onSelectRoute={onSelectRoute} />

      {/* Corridor Stops & NH 44 Highlights */}
      <section className="py-16 bg-[#0E1118] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#E5A910] block mb-2">
              RECOMMENDED HIGHWAY STOPOVERS
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold uppercase text-white">
              Comfort Halts On The 315 Km Highway
            </h2>
            <p className="text-xs sm:text-sm text-[#9CA3AF] mt-2 leading-relaxed">
              Your chauffeur will happily halt at your preferred hygienic food court or fuel station along National Highway 44 upon request.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                point: 'Karnal Oasis & Haveli',
                km: '185 Km from Ludhiana',
                desc: 'Hygienic multi-cuisine food courts, clean family washrooms, and EV fast chargers.',
              },
              {
                point: 'Murthal Paratha Hub',
                km: '260 Km from Ludhiana',
                desc: 'Legendary 24/7 highway dhabas including Amrik Sukhdev, Gulshan, and Mannat.',
              },
              {
                point: 'Ambala Express Crossing',
                km: '110 Km from Ludhiana',
                desc: 'Quick tea & coffee refresh stop right at the Punjab-Haryana border junction.',
              },
            ].map((halt) => (
              <div
                key={halt.point}
                className="p-6 rounded-2xl bg-[#12151D] border border-white/10 space-y-2"
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#E5A910] font-bold">Halt Checkpoint</span>
                  <span className="text-[#9CA3AF]">{halt.km}</span>
                </div>
                <h3 className="font-heading text-base font-bold text-white uppercase">
                  {halt.point}
                </h3>
                <p className="text-xs text-[#9CA3AF] leading-relaxed">
                  {halt.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
