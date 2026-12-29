import React from 'react';
import { Phone, MessageSquare, ArrowUpRight } from 'lucide-react';
import { CONTACT_INFO } from '../data/taxiData';

interface MobileStickyBarProps {
  onOpenBooking: () => void;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({ onOpenBooking }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-[#0B0D12]/95 backdrop-blur-md border-t border-white/10 px-3 py-2.5 shadow-2xl">
      <div className="flex items-center justify-between gap-2 max-w-md mx-auto">
        {/* Direct Call Button */}
        <a
          href={`tel:${CONTACT_INFO.primaryPhoneRaw}`}
          className="btn-3d-dark flex-1 py-3 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 min-h-[44px]"
          aria-label="Call Dispatch"
        >
          <Phone className="w-3.5 h-3.5 text-[#E5A910]" />
          <span>Call</span>
        </a>

        {/* WhatsApp Button */}
        <a
          href={`https://wa.me/919150000642?text=${encodeURIComponent('Hello, I want to book a taxi from Ludhiana to Delhi.')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-3d-green flex-1 py-3 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 min-h-[44px]"
          aria-label="WhatsApp Dispatch"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>

        {/* Primary Booking Trigger */}
        <button
          onClick={onOpenBooking}
          className="btn-3d-gold flex-[1.4] py-3 px-4 rounded-xl text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-1.5 min-h-[44px]"
        >
          <span>Book A Ride</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
