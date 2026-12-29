import React from 'react';
import { Hero } from '../components/Hero';
import { StatsSection } from '../components/StatsSection';
import { LoyaltyRewardsModule } from '../components/LoyaltyRewardsModule';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { PageId } from '../types/navigation';
import { Car, MapPin, Plane, ShieldCheck, Phone, ArrowRight, ArrowUpRight, Award, Clock } from 'lucide-react';
import { CONTACT_INFO } from '../data/taxiData';

interface HomePageProps {
  onOpenBooking: (prefill?: any) => void;
  onNavigate: (page: PageId) => void;
  completedTripsCount: number;
  onApplyPromoCode: (code: string, discount: number) => void;
  onSimulateCompleteTrip?: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onOpenBooking,
  onNavigate,
  completedTripsCount,
  onApplyPromoCode,
  onSimulateCompleteTrip,
}) => {
  const sectionCards: {
    id: PageId;
    title: string;
    subtitle: string;
    description: string;
    icon: React.ElementType;
    badge: string;
    actionText: string;
  }[] = [
    {
      id: 'fleet',
      title: 'Chauffeured Fleet',
      subtitle: 'Sedans, SUVs, Innova & Tempo',
      description: 'Well-maintained commercial vehicles with dual AC, spacious luggage boots, and verified GPS tracking.',
      icon: Car,
      badge: '5 Vehicle Classes',
      actionText: 'Explore Fleet Details',
    },
    {
      id: 'routes',
      title: 'Corridor & Routes',
      subtitle: 'NH 44 Highway Network',
      description: 'Ludhiana to Delhi, Gurgaon, IGI Airport, Chandigarh, and Amritsar with transparent FASTag tolls included.',
      icon: MapPin,
      badge: 'Fixed Tariffs',
      actionText: 'View Route Corridor',
    },
    {
      id: 'airport',
      title: 'Delhi IGI Airport Drops',
      subtitle: 'Direct Terminal T1, T2 & T3 Drop',
      description: 'Punctual airport transfers with flight delay tracking, zero midnight surge pricing, and curbside baggage help.',
      icon: Plane,
      badge: '24/7 Flight Sync',
      actionText: 'Airport Transfer Guide',
    },
    {
      id: 'services',
      title: 'Intercity Services',
      subtitle: 'One-Way, Round-Trip & Corporate',
      description: 'Flexible packages for outstation family trips, business executives, and seamless round-trip day visits.',
      icon: Award,
      badge: 'Guaranteed AC',
      actionText: 'View All Services',
    },
    {
      id: 'about',
      title: 'About Our Service',
      subtitle: '10+ Years in Haibowal, Ludhiana',
      description: 'A decade of dependable intercity transit, police-verified highway chauffeurs, and 5,000+ satisfied passengers.',
      icon: ShieldCheck,
      badge: 'Verified Chauffeurs',
      actionText: 'Read Our Story',
    },
    {
      id: 'contact',
      title: 'Dispatch & Support',
      subtitle: 'Haibowal Dispatch Line & FAQ',
      description: 'Speak directly with our central coordination desk or send a direct dispatch inquiry via WhatsApp.',
      icon: Phone,
      badge: 'Instant Response',
      actionText: 'Contact Dispatch Desk',
    },
  ];

  return (
    <div className="space-y-0">
      {/* 1. Hero with Integrated Booking Form */}
      <Hero
        onOpenBooking={() => onOpenBooking()}
        onCheckAvailability={(bookingData) => onOpenBooking(bookingData)}
      />

      {/* 2. Key Trust Metrics Quick Bar */}
      <StatsSection />

      {/* 3. Streamlined Section Hub: Explore Detailed Pages */}
      <section className="py-20 lg:py-28 bg-[#090B10] text-white border-b border-white/10 relative overflow-hidden">
        {/* Subtle Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#E5A910]/5 blur-[160px] pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#E5A910] uppercase">
                <Clock className="w-3.5 h-3.5" />
                <span>EXPERIENCE & CAPABILITIES</span>
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white">
                Everything You Need <br />
                <span className="text-[#E5A910]">For A Flawless Journey.</span>
              </h2>
            </div>
            <p className="text-sm text-[#9CA3AF] max-w-md leading-relaxed">
              Explore our dedicated sections below for detailed vehicle specs, highway corridor stops, airport policies, and dispatch assistance.
            </p>
          </div>

          {/* 6 Hub Cards linking to dedicated pages */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sectionCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.id}
                  className="p-7 rounded-2xl bg-[#12151D] border border-white/10 flex flex-col justify-between hover:border-[#E5A910]/40 transition-all group shadow-xl relative"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-xl bg-[#1A1E29] border border-white/10 flex items-center justify-center text-[#E5A910] group-hover:bg-[#E5A910] group-hover:text-[#0B0D12] transition-colors shadow-sm">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#E5A910] px-2.5 py-1 rounded-full bg-[#E5A910]/10 border border-[#E5A910]/20">
                        {card.badge}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-heading text-xl font-bold uppercase text-white group-hover:text-[#E5A910] transition-colors">
                        {card.title}
                      </h3>
                      <span className="text-xs font-medium text-[#E5A910]/90 block mt-0.5">
                        {card.subtitle}
                      </span>
                      <p className="text-xs text-[#9CA3AF] leading-relaxed mt-2.5">
                        {card.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onNavigate(card.id)}
                      className="btn-3d-gold inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-xl w-full justify-center"
                    >
                      <span>{card.actionText}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Loyalty Program & Frequent Traveler Discount */}
      <section className="py-16 bg-[#0E1118] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LoyaltyRewardsModule
            completedTripsCount={completedTripsCount}
            onApplyPromoCode={onApplyPromoCode}
            onSimulateCompleteTrip={onSimulateCompleteTrip}
          />
        </div>
      </section>

      {/* 5. Closing High-Conversion CTA */}
      <FinalCtaSection onOpenBooking={() => onOpenBooking()} />
    </div>
  );
};
