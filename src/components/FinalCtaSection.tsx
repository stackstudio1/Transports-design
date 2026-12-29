import React from 'react';
import { Phone, MessageSquare, ArrowUpRight, ShieldCheck, Clock } from 'lucide-react';
import { CONTACT_INFO } from '../data/taxiData';

interface FinalCtaSectionProps {
  onOpenBooking: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ onOpenBooking }) => {
  return (
    <section className="relative py-24 lg:py-32 bg-[#080A0E] text-white border-b border-white/10 overflow-hidden">
      {/* High-contrast amber aura and subtle highway glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#E5A910]/8 rounded-full blur-[160px]" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
        {/* Status indicator */}
        <div className="inline-flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs uppercase font-mono font-bold tracking-widest text-[#E5A910]">
            DISPATCH ACTIVE 24/7 · HAIBOWAL CENTRAL
          </span>
        </div>

        {/* Core Headline */}
        <h2 className="font-heading text-5xl sm:text-7xl lg:text-8xl font-extrabold uppercase tracking-tight text-white leading-[1.0]">
          READY <br />
          <span className="text-[#E5A910]">TO GO?</span>
        </h2>

        {/* Supporting text */}
        <p className="text-base sm:text-lg text-[#D1D5DB] max-w-xl mx-auto leading-relaxed font-light">
          Book your ride or speak directly with our 24/7 coordination team. Instant quotes, guaranteed vehicle arrival, and zero advance deposit.
        </p>

        {/* 3 Explicit Conversion Buttons with 3D Depth & Press Effect */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto">
          {/* 1. BOOK A RIDE */}
          <button
            onClick={onOpenBooking}
            className="btn-3d-gold w-full sm:w-auto inline-flex items-center justify-center gap-2 px-9 py-4 text-xs font-extrabold uppercase tracking-wider rounded-xl group"
          >
            <span>BOOK A RIDE</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>

          {/* 2. CALL NOW */}
          <a
            href={`tel:${CONTACT_INFO.primaryPhoneRaw}`}
            className="btn-3d-dark w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 text-xs font-bold uppercase tracking-wider rounded-xl group"
            title={`Call ${CONTACT_INFO.primaryPhone}`}
          >
            <Phone className="w-4 h-4 text-[#E5A910] group-hover:scale-110 transition-transform" />
            <span className="text-white">
              CALL NOW · <span className="text-[#E5A910] font-mono font-bold">{CONTACT_INFO.primaryPhone}</span>
            </span>
          </a>

          {/* 3. WHATSAPP US */}
          <a
            href={`https://wa.me/919150000642?text=${encodeURIComponent('Hello, I am ready to book a taxi ride from Ludhiana to Delhi.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-3d-green w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-xs font-bold uppercase tracking-wider rounded-xl"
          >
            <MessageSquare className="w-4 h-4" />
            <span>WHATSAPP US</span>
          </a>
        </div>

        {/* Assurance micro-text */}
        <div className="pt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-[#9CA3AF] font-mono">
          <span>Doorstep Ludhiana Pickup</span>
          <span>•</span>
          <span>Delhi IGI T1/T2/T3 Drop</span>
          <span>•</span>
          <span>All Tolls & Taxes Included</span>
        </div>
      </div>
    </section>
  );
};
