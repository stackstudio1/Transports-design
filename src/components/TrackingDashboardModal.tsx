import React, { useState } from 'react';
import {
  X,
  Navigation,
  Phone,
  MessageSquare,
  ShieldCheck,
  MapPin,
  Clock,
  Car,
  Compass,
  CheckCircle2,
  Search,
  RotateCcw,
  FastForward,
  AlertCircle
} from 'lucide-react';
import { MOCK_BOOKINGS, STATUS_STAGES, TrackedBooking } from '../data/mockTrackingData';
import { CONTACT_INFO } from '../data/taxiData';

interface TrackingDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialBookingId?: string;
}

export const TrackingDashboardModal: React.FC<TrackingDashboardModalProps> = ({
  isOpen,
  onClose,
  initialBookingId = 'LD-9241',
}) => {
  const [searchInput, setSearchInput] = useState(initialBookingId);
  const [activeBooking, setActiveBooking] = useState<TrackedBooking>(() => {
    return MOCK_BOOKINGS[initialBookingId] || MOCK_BOOKINGS['LD-9241'];
  });
  const [stageIndex, setStageIndex] = useState<number>(() => {
    const idx = STATUS_STAGES.findIndex((s) => s.key === activeBooking.currentStatus);
    return idx >= 0 ? idx : 2;
  });

  if (!isOpen) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchInput.trim().toUpperCase();
    if (MOCK_BOOKINGS[query]) {
      const b = MOCK_BOOKINGS[query];
      setActiveBooking(b);
      const idx = STATUS_STAGES.findIndex((s) => s.key === b.currentStatus);
      setStageIndex(idx >= 0 ? idx : 0);
    } else {
      // Create dynamically if not found
      const customBooking: TrackedBooking = {
        bookingId: query || 'LD-ACTIVE',
        customerName: 'Traveler',
        customerPhone: '+91 98765 00000',
        from: 'Ludhiana Hub',
        to: 'Delhi IGI Airport / NCR',
        tripType: 'One Way',
        travelDate: 'Today',
        travelTime: 'Immediate Dispatch',
        passengers: '2 Passengers',
        vehicleClass: 'Executive Sedan',
        vehicleModel: 'Toyota Innova / Dzire AC',
        vehicleNumber: 'PB 10 EA 7721',
        driverName: 'Davinder Singh',
        driverPhone: '+91 91500 00642',
        driverRating: '4.94',
        driverExperience: '8 Years on NH 44',
        currentStatus: 'on_highway',
        statusTitle: 'Active Intercity Highway Transit',
        statusDescription: 'Cruising smoothly on NH 44 corridor with GPS synchronization.',
        eta: 'Approx. 2 hrs remaining',
        distanceCoveredKm: 160,
        totalDistanceKm: 315,
        currentLocationName: 'Ambala - Karnal Expressway Artery',
        lastUpdated: 'Live GPS Ping just now',
        highwayRoute: 'NH 44 Grand Trunk Road Corridor',
      };
      setActiveBooking(customBooking);
      setStageIndex(2);
    }
  };

  const handleSelectPreset = (id: string) => {
    setSearchInput(id);
    if (MOCK_BOOKINGS[id]) {
      const b = MOCK_BOOKINGS[id];
      setActiveBooking(b);
      const idx = STATUS_STAGES.findIndex((s) => s.key === b.currentStatus);
      setStageIndex(idx >= 0 ? idx : 0);
    }
  };

  // Simulation: Move along the journey stages
  const advanceStage = () => {
    const nextIdx = (stageIndex + 1) % STATUS_STAGES.length;
    setStageIndex(nextIdx);
    const stage = STATUS_STAGES[nextIdx];
    setActiveBooking((prev) => ({
      ...prev,
      currentStatus: stage.key,
      statusTitle: stage.label,
      statusDescription: stage.desc,
      eta: stage.defaultEta,
      distanceCoveredKm: stage.distanceKm,
      currentLocationName: stage.location,
      lastUpdated: 'Live GPS Update just now',
    }));
  };

  const currentStage = STATUS_STAGES[stageIndex];
  const progressPercent = Math.min(
    100,
    Math.round((activeBooking.distanceCoveredKm / activeBooking.totalDistanceKm) * 100)
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-4xl bg-[#FBFBFA] dark:bg-[#121418] border border-[#121212]/10 dark:border-white/15 rounded-3xl shadow-2xl max-h-[92vh] overflow-y-auto transition-colors flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tracking-dashboard-title"
      >
        {/* Header Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-[#FBFBFA]/95 dark:bg-[#121418]/95 backdrop-blur-md border-b border-[#121212]/10 dark:border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#D93829]/10 text-[#D93829] flex items-center justify-center">
              <Navigation className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase font-bold tracking-widest text-[#D93829]">
                  LIVE RIDE TELEMETRY
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              </div>
              <h2 id="tracking-dashboard-title" className="font-editorial text-lg sm:text-xl font-bold text-[#121212] dark:text-white uppercase tracking-tight">
                Ride Tracking & Driver Assignment
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[#6E727A] dark:text-white/70 hover:text-[#121212] dark:hover:text-white transition-colors rounded-xl hover:bg-black/5 dark:hover:bg-white/10"
            aria-label="Close tracking dashboard"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Simulation Bar */}
        <div className="px-6 py-4 bg-[#EFECE6]/60 dark:bg-[#171920] border-b border-[#121212]/8 dark:border-white/10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Lookup Input */}
          <form onSubmit={handleSearch} className="flex items-center gap-2 flex-1 max-w-md">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#6E727A] dark:text-white/50 absolute left-3 top-3" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Enter Booking ID (e.g. LD-9241)"
                className="w-full pl-9 pr-3 py-2 bg-white dark:bg-[#1E222A] border border-[#121212]/15 dark:border-white/15 rounded-xl text-xs text-[#121212] dark:text-white uppercase font-mono tracking-wider focus:outline-none focus:ring-2 focus:ring-[#D93829]/30"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 bg-[#121212] dark:bg-white text-white dark:text-[#121212] text-xs font-bold rounded-xl hover:bg-[#D93829] dark:hover:bg-[#D93829] dark:hover:text-white transition-colors"
            >
              Track
            </button>
          </form>

          {/* Quick Preset Buttons & Simulator */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] text-[#6E727A] dark:text-white/60">Sample:</span>
            <button
              type="button"
              onClick={() => handleSelectPreset('LD-9241')}
              className={`px-2.5 py-1 text-xs font-mono font-semibold rounded-lg border transition-colors ${
                activeBooking.bookingId === 'LD-9241'
                  ? 'bg-[#D93829] text-white border-[#D93829]'
                  : 'bg-white dark:bg-[#1E222A] text-[#121212] dark:text-white border-[#121212]/15 dark:border-white/15 hover:border-[#D93829]'
              }`}
            >
              LD-9241
            </button>
            <button
              type="button"
              onClick={() => handleSelectPreset('LD-8815')}
              className={`px-2.5 py-1 text-xs font-mono font-semibold rounded-lg border transition-colors ${
                activeBooking.bookingId === 'LD-8815'
                  ? 'bg-[#D93829] text-white border-[#D93829]'
                  : 'bg-white dark:bg-[#1E222A] text-[#121212] dark:text-white border-[#121212]/15 dark:border-white/15 hover:border-[#D93829]'
              }`}
            >
              LD-8815
            </button>

            {/* Stage Advance Simulator */}
            <button
              type="button"
              onClick={advanceStage}
              className="ml-auto md:ml-2 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#D93829]/10 hover:bg-[#D93829]/20 text-[#D93829] text-xs font-bold rounded-lg border border-[#D93829]/20 transition-colors"
              title="Simulate advancing to next leg of the journey"
            >
              <FastForward className="w-3.5 h-3.5" />
              <span>Simulate Next Stage ({stageIndex + 1}/{STATUS_STAGES.length})</span>
            </button>
          </div>
        </div>

        {/* Main Dashboard Content */}
        <div className="p-6 space-y-6">
          {/* Top Status Banner */}
          <div className="p-6 bg-white dark:bg-[#171920] border border-[#121212]/10 dark:border-white/10 rounded-2xl shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-bold text-[#D93829] bg-[#D93829]/10 px-2.5 py-1 rounded-md">
                  #{activeBooking.bookingId}
                </span>
                <span className="text-xs text-[#6E727A] dark:text-white/60">
                  {activeBooking.travelDate} · {activeBooking.travelTime}
                </span>
                <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {activeBooking.lastUpdated}
                </span>
              </div>

              <h3 className="font-editorial text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#121212] dark:text-white mt-2">
                {activeBooking.statusTitle}
              </h3>
              <p className="text-sm text-[#6E727A] dark:text-white/70 max-w-xl">
                {activeBooking.statusDescription}
              </p>
            </div>

            {/* ETA Highlight */}
            <div className="p-4 bg-[#F5F4F0] dark:bg-[#1E222A] rounded-2xl border border-[#121212]/8 dark:border-white/10 text-left md:text-right shrink-0">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#6E727A] dark:text-white/60 block">
                Estimated Arrival
              </span>
              <span className="font-editorial text-xl sm:text-2xl font-bold text-[#D93829] block tabular-numbers">
                {activeBooking.eta}
              </span>
              <span className="text-xs text-[#121212] dark:text-white font-medium block mt-0.5">
                Current Location: {activeBooking.currentLocationName}
              </span>
            </div>
          </div>

          {/* Real-time Highway Route Corridor Progress Meter */}
          <div className="p-6 bg-white dark:bg-[#171920] border border-[#121212]/10 dark:border-white/10 rounded-2xl shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#121212] dark:text-white block">
                  Route Corridor Progress
                </span>
                <span className="text-xs text-[#6E727A] dark:text-white/60">
                  {activeBooking.from} → {activeBooking.to} ({activeBooking.highwayRoute})
                </span>
              </div>
              <div className="text-xs font-mono text-[#D93829] font-bold">
                {activeBooking.distanceCoveredKm} km of {activeBooking.totalDistanceKm} km ({progressPercent}%)
              </div>
            </div>

            {/* Visual Route Progress Track */}
            <div className="relative pt-6 pb-2">
              <div className="w-full h-3 bg-[#EFECE6] dark:bg-white/10 rounded-full overflow-hidden relative">
                <div
                  className="h-full bg-gradient-to-r from-[#121212] dark:from-white via-[#D93829] to-[#D93829] transition-all duration-500 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {/* Waypoint stations */}
              <div className="flex justify-between items-center text-[10px] font-semibold text-[#6E727A] dark:text-white/60 mt-3 px-1">
                <span className={stageIndex >= 0 ? 'text-[#121212] dark:text-white font-bold' : ''}>
                  Ludhiana (Pickup)
                </span>
                <span className={stageIndex >= 1 ? 'text-[#121212] dark:text-white font-bold' : ''}>
                  Khanna / Ambala
                </span>
                <span className={stageIndex >= 2 ? 'text-[#121212] dark:text-white font-bold' : ''}>
                  Karnal Halt
                </span>
                <span className={stageIndex >= 3 ? 'text-[#121212] dark:text-white font-bold' : ''}>
                  Panipat / Murthal
                </span>
                <span className={stageIndex >= 4 ? 'text-[#D93829] font-bold' : ''}>
                  Delhi Terminal / NCR
                </span>
              </div>

              {/* Vehicle Indicator Position */}
              <div
                className="absolute top-1 transform -translate-x-1/2 transition-all duration-500 pointer-events-none"
                style={{ left: `${Math.max(4, Math.min(96, progressPercent))}%` }}
              >
                <div className="p-1 bg-[#121212] dark:bg-white text-white dark:text-[#121212] rounded-full shadow-md border border-white/20">
                  <Car className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>

            {/* Stage Sequence Indicators */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2 border-t border-[#121212]/5 dark:border-white/10">
              {STATUS_STAGES.map((stg, i) => {
                const isCurrent = stageIndex === i;
                const isDone = stageIndex > i;

                return (
                  <button
                    key={stg.key}
                    type="button"
                    onClick={() => {
                      setStageIndex(i);
                      setActiveBooking((prev) => ({
                        ...prev,
                        currentStatus: stg.key,
                        statusTitle: stg.label,
                        statusDescription: stg.desc,
                        eta: stg.defaultEta,
                        distanceCoveredKm: stg.distanceKm,
                        currentLocationName: stg.location,
                      }));
                    }}
                    className={`p-2.5 rounded-xl text-left border transition-all ${
                      isCurrent
                        ? 'border-[#D93829] bg-[#D93829]/5 dark:bg-[#D93829]/10'
                        : isDone
                        ? 'border-emerald-600/30 bg-emerald-500/5'
                        : 'border-[#121212]/5 dark:border-white/5 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-mono font-bold text-[#6E727A] dark:text-white/60">0{i + 1}</span>
                      {isDone ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      ) : isCurrent ? (
                        <span className="w-2 h-2 rounded-full bg-[#D93829] animate-pulse" />
                      ) : null}
                    </div>
                    <span className="text-xs font-bold text-[#121212] dark:text-white block line-clamp-1">
                      {stg.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Two-Column Grid: Assigned Driver & Vehicle Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Assigned Driver Card */}
            <div className="p-6 bg-white dark:bg-[#171920] border border-[#121212]/10 dark:border-white/10 rounded-2xl shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#121212]/10 dark:border-white/10 mb-4">
                  <span className="text-xs uppercase font-bold tracking-wider text-[#D93829]">
                    ASSIGNED CHAUFFEUR
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Verified Highway Pro
                  </span>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#121212] dark:bg-white text-white dark:text-[#121212] flex items-center justify-center font-editorial text-2xl font-bold shrink-0">
                    {activeBooking.driverName.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-editorial text-xl font-bold text-[#121212] dark:text-white">
                        {activeBooking.driverName}
                      </h4>
                      <span className="text-xs font-bold text-amber-500">★ {activeBooking.driverRating}</span>
                    </div>
                    <p className="text-xs text-[#6E727A] dark:text-white/60 mt-0.5">
                      {activeBooking.driverExperience}
                    </p>
                    <p className="text-xs text-[#121212] dark:text-white/80 font-medium mt-2">
                      Commercial badge compliant with Punjab & Delhi transport licenses.
                    </p>
                  </div>
                </div>
              </div>

              {/* Driver Direct Contact Actions with 3D Depth & Press Effect */}
              <div className="pt-6 border-t border-[#121212]/10 dark:border-white/10 mt-6 flex gap-3">
                <a
                  href={`tel:${activeBooking.driverPhone.replace(/\s+/g, '')}`}
                  className="btn-3d-gold flex-1 py-3 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Chauffeur</span>
                </a>
                <a
                  href={`https://wa.me/919150000642?text=${encodeURIComponent(`Hello Gurvinder ji, checking status of ride #${activeBooking.bookingId}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-3d-green flex-1 py-3 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Vehicle & Trip Specs Card */}
            <div className="p-6 bg-white dark:bg-[#171920] border border-[#121212]/10 dark:border-white/10 rounded-2xl shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#121212]/10 dark:border-white/10 mb-4">
                  <span className="text-xs uppercase font-bold tracking-wider text-[#D93829]">
                    VEHICLE DISPATCH
                  </span>
                  <span className="font-mono text-xs text-[#6E727A] dark:text-white/60">
                    AC Guaranteed
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <span className="text-[10px] text-[#6E727A] dark:text-white/60 uppercase font-semibold">Vehicle Model & Category</span>
                    <h4 className="font-editorial text-lg font-bold text-[#121212] dark:text-white">
                      {activeBooking.vehicleModel}
                    </h4>
                    <span className="text-xs font-mono font-bold text-[#D93829] tracking-wider block">
                      Plate: {activeBooking.vehicleNumber}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                    <div className="p-2.5 bg-[#F5F4F0] dark:bg-[#1E222A] rounded-xl border border-[#121212]/5 dark:border-white/5">
                      <span className="text-[#6E727A] dark:text-white/60 block text-[10px]">Pickup Point</span>
                      <span className="font-bold text-[#121212] dark:text-white truncate block">{activeBooking.from}</span>
                    </div>
                    <div className="p-2.5 bg-[#F5F4F0] dark:bg-[#1E222A] rounded-xl border border-[#121212]/5 dark:border-white/5">
                      <span className="text-[#6E727A] dark:text-white/60 block text-[10px]">Destination Drop</span>
                      <span className="font-bold text-[#121212] dark:text-white truncate block">{activeBooking.to}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 24/7 Dispatch Control Line */}
              <div className="pt-6 border-t border-[#121212]/10 dark:border-white/10 mt-6 flex items-center justify-between text-xs">
                <span className="text-[#6E727A] dark:text-white/60">Dispatch Control Desk:</span>
                <a
                  href={`tel:${CONTACT_INFO.primaryPhoneRaw}`}
                  className="font-bold text-[#121212] dark:text-white hover:text-[#D93829] transition-colors tabular-numbers flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D93829]" />
                  <span>{CONTACT_INFO.primaryPhone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer with safety reassurance */}
        <div className="px-6 py-4 bg-[#EFECE6]/40 dark:bg-[#171920] border-t border-[#121212]/8 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6E727A] dark:text-white/60">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#E5A910]" />
            <span>24/7 GPS Tracking & FASTag Automated Toll Passage Enabled</span>
          </div>
          <button
            onClick={onClose}
            className="btn-3d-dark px-5 py-2.5 text-xs font-bold rounded-xl"
          >
            Close Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};
