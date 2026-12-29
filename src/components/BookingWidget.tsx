import React, { useState } from 'react';
import { MapPin, Calendar, Clock, Users, ArrowRight, ArrowUpDown, Phone, MessageSquare, Shield, Car } from 'lucide-react';
import { CONTACT_INFO, FLEET_CATEGORIES } from '../data/taxiData';

interface BookingWidgetProps {
  onCheckAvailability: (bookingData: {
    from: string;
    to: string;
    tripType: 'One Way' | 'Round Trip';
    date: string;
    time: string;
    passengers: string;
  }) => void;
}

export const BookingWidget: React.FC<BookingWidgetProps> = ({ onCheckAvailability }) => {
  const [tripType, setTripType] = useState<'One Way' | 'Round Trip'>('One Way');
  const [from, setFrom] = useState('Ludhiana (Doorstep)');
  const [to, setTo] = useState('Delhi (IGI Airport T3 / NCR)');
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [time, setTime] = useState('06:30');
  const [passengers, setPassengers] = useState('2 Passengers');
  const [selectedFleet, setSelectedFleet] = useState('Executive Sedan');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCheckAvailability({
      from,
      to,
      tripType,
      date,
      time,
      passengers,
    });
  };

  const handleQuickSwap = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  return (
    <div className="w-full bg-[#12151D] border border-white/10 rounded-2xl p-5 sm:p-7 shadow-2xl relative z-20 text-white">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Header & Trip Type Segmented Control */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#E5A910] font-bold block">
              01 · RESERVATION
            </span>
            <h3 className="font-heading text-lg font-bold uppercase tracking-tight text-white">
              BOOK YOUR JOURNEY
            </h3>
          </div>

          <div className="inline-flex p-1 bg-[#1A1E29] rounded-xl border border-white/10" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tripType === 'One Way'}
              onClick={() => setTripType('One Way')}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-all min-h-[38px] ${
                tripType === 'One Way'
                  ? 'btn-3d-gold font-extrabold'
                  : 'text-[#9CA3AF] hover:text-white active:scale-95'
              }`}
            >
              One Way
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tripType === 'Round Trip'}
              onClick={() => setTripType('Round Trip')}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-all min-h-[38px] ${
                tripType === 'Round Trip'
                  ? 'btn-3d-gold font-extrabold'
                  : 'text-[#9CA3AF] hover:text-white active:scale-95'
              }`}
            >
              Round Trip
            </button>
          </div>
        </div>

        {/* Pickup and Drop-off Inputs with Swap Button */}
        <div className="space-y-3 relative">
          <div>
            <label className="block text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wider mb-1">
              Pickup Location
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-[#E5A910] absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                placeholder="Enter pickup city or address in Ludhiana"
                required
                className="w-full pl-10 pr-4 py-2.5 bg-[#181C26] border border-white/10 rounded-xl text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#E5A910] focus:ring-1 focus:ring-[#E5A910] transition-colors"
              />
            </div>
          </div>

          {/* Center Swap Button */}
          <div className="flex justify-end -my-1 pr-2 z-10 relative">
            <button
              type="button"
              onClick={handleQuickSwap}
              className="btn-3d-dark p-2 rounded-lg text-[#9CA3AF] hover:text-[#E5A910]"
              title="Swap pickup and drop-off locations"
              aria-label="Swap locations"
            >
              <ArrowUpDown className="w-3.5 h-3.5" />
            </button>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wider mb-1">
              Drop-off Destination
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-white absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                placeholder="Enter drop address or airport terminal in Delhi"
                required
                className="w-full pl-10 pr-4 py-2.5 bg-[#181C26] border border-white/10 rounded-xl text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#E5A910] focus:ring-1 focus:ring-[#E5A910] transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Date, Time, Passengers Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
          <div>
            <label className="block text-[10px] font-mono font-bold text-[#9CA3AF] uppercase tracking-wider mb-1.5">
              DATE
            </label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-[#E5A910] absolute left-3 top-3.5 pointer-events-none" />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                className="w-full pl-9 pr-2 py-3 bg-[#181C26] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-[#E5A910] focus:ring-2 focus:ring-[#E5A910]/30 transition-all min-h-[44px]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono font-bold text-[#9CA3AF] uppercase tracking-wider mb-1.5">
              TIME
            </label>
            <div className="relative">
              <Clock className="w-4 h-4 text-[#E5A910] absolute left-3 top-3.5 pointer-events-none" />
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
                className="w-full pl-9 pr-2 py-3 bg-[#181C26] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-[#E5A910] focus:ring-2 focus:ring-[#E5A910]/30 transition-all min-h-[44px]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono font-bold text-[#9CA3AF] uppercase tracking-wider mb-1.5">
              PASSENGERS
            </label>
            <div className="relative">
              <Users className="w-4 h-4 text-[#E5A910] absolute left-3 top-3.5 pointer-events-none" />
              <select
                value={passengers}
                onChange={(e) => setPassengers(e.target.value)}
                className="w-full pl-9 pr-3 py-3 bg-[#181C26] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-[#E5A910] focus:ring-2 focus:ring-[#E5A910]/30 transition-all appearance-none cursor-pointer min-h-[44px] [&>option]:bg-[#181C26] [&>option]:text-white"
              >
                <option value="1-2 Passengers">1-2 Passengers</option>
                <option value="3-4 Passengers">3-4 Passengers</option>
                <option value="5-7 Passengers">5-7 Passengers</option>
              </select>
            </div>
          </div>
        </div>

        {/* Primary Action Button with 3D Depth & Press Effect */}
        <div className="pt-2">
          <button
            type="submit"
            className="btn-3d-gold w-full py-4 px-4 text-xs sm:text-sm font-extrabold uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 group min-h-[48px]"
          >
            <span>GET A QUOTE / BOOK NOW</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Bottom Secondary Channels */}
        <div className="pt-2 flex items-center justify-between text-xs text-[#9CA3AF] border-t border-white/10">
          <span className="flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-[#E5A910]" />
            <span>Zero Advance · Pay on Arrival</span>
          </span>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${CONTACT_INFO.primaryPhoneRaw}`}
              className="text-white hover:text-[#E5A910] font-semibold flex items-center gap-1"
            >
              <Phone className="w-3 h-3 text-[#E5A910]" />
              <span>Call</span>
            </a>
            <span>·</span>
            <a
              href={`https://wa.me/919150000642?text=${encodeURIComponent('Hello, I would like to check taxi fare from Ludhiana to Delhi.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#25D366] hover:underline font-semibold flex items-center gap-1"
            >
              <MessageSquare className="w-3 h-3" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </form>
    </div>
  );
};
