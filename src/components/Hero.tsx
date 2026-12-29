import React, { useState, useEffect } from 'react';
import { BookingWidget } from './BookingWidget';
import { WeatherTripWidget } from './WeatherTripWidget';
import { ShieldCheck, Phone, ArrowUpRight, Navigation, Sparkles } from 'lucide-react';
import { CONTACT_INFO, ROUTE_DATA } from '../data/taxiData';

interface HeroProps {
  onCheckAvailability: (bookingData: any) => void;
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onCheckAvailability, onOpenBooking }) => {
  const [vehicleProgress, setVehicleProgress] = useState(25);

  useEffect(() => {
    const interval = setInterval(() => {
      setVehicleProgress((prev) => (prev >= 92 ? 8 : prev + 0.35));
    }, 45);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="stage-arrive" className="relative min-h-[94vh] pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden flex flex-col justify-center bg-[#0B0D12] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Signature Mobility Headline & Brand Narrative */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Small Eyebrow: PREMIUM TRANSPORTATION */}
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#E5A910] uppercase">
              <span className="w-2 h-2 rounded-full bg-[#E5A910]" />
              <span>PREMIUM TRANSPORTATION · 01 ARRIVE</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white uppercase leading-[1.05]">
                Your Journey. <br />
                <span className="text-[#E5A910]">Our Priority.</span>
              </h1>
              <p className="text-sm sm:text-base font-semibold text-[#9CA3AF] uppercase tracking-wider font-mono">
                Ludhiana ⇄ Delhi Express Intercity Chauffeurs
              </p>
            </div>

            {/* Short 1–2 sentence value proposition */}
            <p className="text-base sm:text-lg text-[#D1D5DB] max-w-xl leading-relaxed">
              Safe, seamless, and sanitized private car travel from your doorstep in Ludhiana directly to Delhi IGI Airport, New Delhi Railway Station, and destinations across North India. Fixed transparent quotes with zero travel stress.
            </p>

            {/* Two Strong Conversion CTAs with 3D Depth & Press Effect */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={onOpenBooking}
                className="btn-3d-gold inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-extrabold uppercase tracking-wider rounded-xl group"
              >
                <span>BOOK A RIDE</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              <a
                href={`tel:${CONTACT_INFO.primaryPhoneRaw}`}
                className="btn-3d-dark inline-flex items-center justify-center gap-2 px-7 py-4 text-xs font-bold uppercase tracking-wider rounded-xl group"
                title={`Call ${CONTACT_INFO.primaryPhone}`}
              >
                <Phone className="w-4 h-4 text-[#E5A910] group-hover:scale-110 transition-transform" />
                <span className="text-white">
                  CALL NOW · <span className="text-[#E5A910] font-mono font-bold">{CONTACT_INFO.primaryPhone}</span>
                </span>
              </a>
            </div>

            {/* Trust Line */}
            <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#9CA3AF] font-medium border-t border-white/10">
              <span className="flex items-center gap-1.5 text-white/90">
                <ShieldCheck className="w-4 h-4 text-[#E5A910]" />
                <span>Professional Drivers</span>
              </span>
              <span>•</span>
              <span>Sanitized AC Vehicles</span>
              <span>•</span>
              <span>24/7 Haibowal Dispatch</span>
              <span>•</span>
              <span>All Tolls & Taxes Included</span>
            </div>

            {/* Route Line Graphic with FROM / TO Journey Info */}
            <div className="pt-4 max-w-lg">
              <div className="flex items-center justify-between text-xs font-mono font-semibold uppercase tracking-wider text-[#9CA3AF] mb-2">
                <span className="flex items-center gap-1.5 text-white font-bold">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E5A910]" />
                  FROM ● Ludhiana
                </span>
                <span className="text-[11px] text-[#E5A910] font-mono">NH 44 · 315 KM</span>
                <span className="flex items-center gap-1.5 text-white font-bold">
                  TO ● Delhi IGI T3
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                </span>
              </div>

              {/* Graphic Track */}
              <div className="relative h-2 bg-[#1A1E29] rounded-full overflow-hidden border border-white/10">
                <div className="absolute inset-0 bg-gradient-to-r from-[#E5A910] to-emerald-500 opacity-60" />
                {/* Moving cab indicator */}
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full border-2 border-[#0B0D12] shadow-md transition-all duration-75 flex items-center justify-center"
                  style={{ left: `${vehicleProgress}%` }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E5A910]" />
                </div>
              </div>

              {/* Real-Time Route Weather Radar for Ludhiana & Delhi */}
              <div className="mt-4">
                <WeatherTripWidget />
              </div>
            </div>
          </div>

          {/* Right Column: Premium Booking Widget */}
          <div className="lg:col-span-5">
            <BookingWidget onCheckAvailability={onCheckAvailability} />
          </div>
        </div>
      </div>
    </section>
  );
};
