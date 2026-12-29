import React, { useState } from 'react';
import {
  X,
  FileDown,
  Navigation,
  Calendar,
  Clock,
  Car,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Search,
  ArrowRight,
  ShieldCheck,
  Phone,
  Plus,
  Award,
  Map,
  MapPin
} from 'lucide-react';
import { TripRecord } from '../data/tripsData';
import { generatePdfReceipt } from '../utils/generatePdfReceipt';
import { CONTACT_INFO } from '../data/taxiData';
import { LoyaltyRewardsModule } from './LoyaltyRewardsModule';
import { RouteMapVisualizer } from './RouteMapVisualizer';

interface MyTripsModalProps {
  isOpen: boolean;
  onClose: () => void;
  trips: TripRecord[];
  onOpenBooking: (prefill?: {
    from?: string;
    to?: string;
    tripType?: 'One Way' | 'Round Trip';
    fleet?: string;
    promoCode?: string;
    discountPercent?: number;
  }) => void;
  onOpenTracking: (bookingId: string) => void;
  onSimulateCompleteTrip?: () => void;
}

export const MyTripsModal: React.FC<MyTripsModalProps> = ({
  isOpen,
  onClose,
  trips,
  onOpenBooking,
  onOpenTracking,
  onSimulateCompleteTrip,
}) => {
  const [filterTab, setFilterTab] = useState<'all' | 'upcoming' | 'completed'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [expandedMapIds, setExpandedMapIds] = useState<Record<string, boolean>>({});

  const toggleMapVisibility = (tripId: string) => {
    setExpandedMapIds((prev) => ({
      ...prev,
      [tripId]: prev[tripId] === false ? true : false,
    }));
  };

  if (!isOpen) return null;

  const handleDownloadReceipt = (trip: TripRecord) => {
    setDownloadingId(trip.id);
    try {
      generatePdfReceipt(trip);
    } catch (err) {
      console.error('Error generating PDF receipt:', err);
    } finally {
      setTimeout(() => setDownloadingId(null), 700);
    }
  };

  const filteredTrips = trips.filter((trip) => {
    // Tab filter
    if (filterTab === 'upcoming' && trip.status !== 'upcoming' && trip.status !== 'in_transit') {
      return false;
    }
    if (filterTab === 'completed' && trip.status !== 'completed') {
      return false;
    }
    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchId = trip.id.toLowerCase().includes(q);
      const matchFrom = trip.from.toLowerCase().includes(q);
      const matchTo = trip.to.toLowerCase().includes(q);
      const matchDriver = trip.driverName.toLowerCase().includes(q);
      const matchCust = trip.customerName.toLowerCase().includes(q);
      return matchId || matchFrom || matchTo || matchDriver || matchCust;
    }
    return true;
  });

  const upcomingCount = trips.filter((t) => t.status === 'upcoming' || t.status === 'in_transit').length;
  const completedCount = trips.filter((t) => t.status === 'completed').length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-4xl bg-[#FBFBFA] dark:bg-[#121418] border border-[#121212]/10 dark:border-white/15 rounded-3xl shadow-2xl max-h-[92vh] overflow-y-auto transition-colors flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-labelledby="my-trips-title"
      >
        {/* Header Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-[#FBFBFA]/95 dark:bg-[#121418]/95 backdrop-blur-md border-b border-[#121212]/10 dark:border-white/10">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-bold tracking-widest text-[#D93829]">
                TRAVEL HISTORY & BOOKINGS
              </span>
              <span className="text-xs text-[#6E727A] dark:text-white/60">·</span>
              <span className="text-xs font-mono text-[#6E727A] dark:text-white/60">
                {trips.length} Total Journeys
              </span>
            </div>
            <h2 id="my-trips-title" className="font-editorial text-xl sm:text-2xl font-bold text-[#121212] dark:text-white uppercase tracking-tight">
              My Trips
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onClose();
                onOpenBooking();
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#121212] hover:bg-[#D93829] dark:bg-white dark:text-[#121212] dark:hover:bg-[#D93829] dark:hover:text-white text-white text-xs font-bold rounded-xl transition-colors shadow-sm"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Book New Ride</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-[#6E727A] dark:text-white/70 hover:text-[#121212] dark:hover:text-white transition-colors rounded-xl hover:bg-black/5 dark:hover:bg-white/10"
              aria-label="Close my trips"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Loyalty Rewards & Member Privileges Section */}
        <div className="px-6 pt-5 pb-3">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-[#E5A910]" />
              <span className="text-xs uppercase font-bold tracking-widest text-[#121212] dark:text-white">
                LOYALTY REWARDS & DISCOUNT TIERS
              </span>
            </div>
            <span className="text-xs font-mono text-[#E5A910] font-bold">
              {completedCount} Completed {completedCount === 1 ? 'Trip' : 'Trips'} Logged
            </span>
          </div>

          <LoyaltyRewardsModule
            completedTripsCount={completedCount}
            onApplyPromoCode={(code, discount) => {
              onClose();
              onOpenBooking({
                promoCode: code,
                discountPercent: discount,
              });
            }}
            onSimulateCompleteTrip={onSimulateCompleteTrip}
          />
        </div>

        {/* Filter Controls & Search */}
        <div className="px-6 py-4 bg-[#EFECE6]/60 dark:bg-[#171920] border-y border-[#121212]/8 dark:border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Segmented Filter Buttons */}
          <div className="inline-flex p-1 bg-white dark:bg-[#1E222A] rounded-xl border border-[#121212]/10 dark:border-white/10 shadow-sm">
            <button
              type="button"
              onClick={() => setFilterTab('all')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all ${
                filterTab === 'all'
                  ? 'bg-[#E5A910] text-[#0B0D12] font-extrabold shadow-sm'
                  : 'text-[#6E727A] dark:text-white/70 hover:text-[#121212] dark:hover:text-white'
              }`}
            >
              All Trips ({trips.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterTab('upcoming')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all ${
                filterTab === 'upcoming'
                  ? 'bg-[#E5A910] text-[#0B0D12] font-extrabold shadow-sm'
                  : 'text-[#6E727A] dark:text-white/70 hover:text-[#121212] dark:hover:text-white'
              }`}
            >
              Upcoming ({upcomingCount})
            </button>
            <button
              type="button"
              onClick={() => setFilterTab('completed')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all ${
                filterTab === 'completed'
                  ? 'bg-[#E5A910] text-[#0B0D12] font-extrabold shadow-sm'
                  : 'text-[#6E727A] dark:text-white/70 hover:text-[#121212] dark:hover:text-white'
              }`}
            >
              Completed ({completedCount})
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="w-3.5 h-3.5 text-[#6E727A] dark:text-white/50 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by ID, city, or driver..."
              className="w-full pl-8 pr-3 py-1.5 bg-white dark:bg-[#1E222A] border border-[#121212]/15 dark:border-white/15 rounded-xl text-xs text-[#121212] dark:text-white placeholder-[#6E727A] dark:placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#E5A910]/40 focus:border-[#E5A910]"
            />
          </div>
        </div>

        {/* Trips List */}
        <div className="p-6 space-y-4 flex-1">
          {filteredTrips.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <div className="w-14 h-14 bg-[#121212]/5 dark:bg-white/5 text-[#6E727A] dark:text-white/60 rounded-2xl flex items-center justify-center mx-auto">
                <Car className="w-7 h-7" />
              </div>
              <h3 className="font-editorial text-lg font-bold text-[#121212] dark:text-white uppercase tracking-tight">
                No Trips Found
              </h3>
              <p className="text-xs text-[#6E727A] dark:text-white/60 max-w-sm mx-auto">
                {searchQuery
                  ? `No journeys matched "${searchQuery}". Clear your search query to see all recorded trips.`
                  : 'You have no recorded journeys in this category yet. Book your next highway ride from Ludhiana to Delhi in seconds.'}
              </p>
              <div className="pt-2">
                <button
                  onClick={() => {
                    onClose();
                    onOpenBooking();
                  }}
                  className="px-6 py-2.5 bg-[#E5A910] hover:bg-[#F5B41E] text-[#0B0D12] text-xs font-extrabold uppercase tracking-wider rounded-xl transition-colors shadow-sm"
                >
                  Book A Ride Now
                </button>
              </div>
            </div>
          ) : (
            filteredTrips.map((trip) => {
              const isCompleted = trip.status === 'completed';
              const isInTransit = trip.status === 'in_transit';
              const isUpcoming = trip.status === 'upcoming';

              return (
                <div
                  key={trip.id}
                  className="p-5 sm:p-6 bg-white dark:bg-[#12151D] border border-[#121212]/10 dark:border-white/10 rounded-2xl shadow-sm hover:border-[#121212]/25 dark:hover:border-white/25 transition-all flex flex-col justify-between group"
                >
                  {/* Top Bar: Route & Status Badge */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#121212]/8 dark:border-white/10">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#E5A910] bg-[#E5A910]/10 border border-[#E5A910]/20 px-2 py-0.5 rounded">
                          #{trip.id}
                        </span>
                        <span className="text-xs text-[#6E727A] dark:text-white/60 font-medium">
                          {trip.tripType} · {trip.vehicleClass}
                        </span>
                      </div>

                      {/* Route Headline */}
                      <h3 className="font-heading text-lg sm:text-xl font-bold uppercase tracking-tight text-[#121212] dark:text-white">
                        {trip.from} <span className="text-[#E5A910]">→</span> {trip.to}
                      </h3>
                    </div>

                    {/* Status Pill Tag */}
                    <div className="self-start sm:self-auto">
                      {isInTransit && (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 rounded-full text-xs font-bold">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                          <span>Active on Highway NH 44</span>
                        </div>
                      )}

                      {isUpcoming && (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 rounded-full text-xs font-bold">
                          <Calendar className="w-3 h-3" />
                          <span>Upcoming Departure</span>
                        </div>
                      )}

                      {isCompleted && (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-neutral-100 dark:bg-white/10 text-neutral-800 dark:text-white/90 border border-neutral-200 dark:border-white/10 rounded-full text-xs font-bold">
                          <CheckCircle2 className="w-3 h-3 text-[#E5A910]" />
                          <span>Journey Completed</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Body: Journey Metadata & Assigned Chauffeur */}
                  <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div>
                      <span className="text-[10px] uppercase font-semibold text-[#6E727A] dark:text-white/60 block">
                        Schedule
                      </span>
                      <span className="font-bold text-[#121212] dark:text-white text-sm block">
                        {trip.date} at {trip.time}
                      </span>
                      <span className="text-[#6E727A] dark:text-white/60">
                        {trip.passengers}
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] uppercase font-semibold text-[#6E727A] dark:text-white/60 block">
                        Chauffeur & Fleet
                      </span>
                      <span className="font-bold text-[#121212] dark:text-white text-sm block">
                        {trip.driverName}
                      </span>
                      <span className="font-mono text-[#E5A910] font-semibold">
                        {trip.vehicleNumber} ({trip.vehicleModel})
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] uppercase font-semibold text-[#6E727A] dark:text-white/60 block">
                        Total Tariff Paid
                      </span>
                      <span className="font-heading text-lg font-bold text-[#121212] dark:text-white tabular-numbers block">
                        INR {trip.totalPaid.toLocaleString('en-IN')}.00
                      </span>
                      <span className="text-[#6E727A] dark:text-white/60 text-[11px]">
                        Tolls & taxes included ({trip.paymentMethod})
                      </span>
                    </div>
                  </div>

                  {/* Stylized Route Map Visualizer for Completed Trips */}
                  {isCompleted && (
                    <div className="py-3 border-t border-[#121212]/8 dark:border-white/10">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Map className="w-3.5 h-3.5 text-[#E5A910]" />
                          <span className="text-[11px] font-mono uppercase font-bold tracking-wider text-[#121212] dark:text-white">
                            Traveled Highway Route Map
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleMapVisibility(trip.id)}
                          className="text-[11px] font-semibold text-[#E5A910] hover:text-[#F5B41E] transition-colors"
                        >
                          {expandedMapIds[trip.id] === false ? 'Show Route Map' : 'Hide Map'}
                        </button>
                      </div>

                      {expandedMapIds[trip.id] !== false && (
                        <div className="animate-fadeIn">
                          <RouteMapVisualizer trip={trip} />
                        </div>
                      )}
                    </div>
                  )}

                  {/* Footer Actions Row */}
                  <div className="pt-4 border-t border-[#121212]/8 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[11px] text-[#6E727A] dark:text-white/60">
                      {isCompleted
                        ? `Completed on ${trip.completedDate || trip.date} · Official GST Receipt Available`
                        : `Passenger: ${trip.customerName} (${trip.customerPhone})`}
                    </span>

                    <div className="flex items-center gap-2">
                      {/* For Completed trips: Route Map Toggle Button */}
                      {isCompleted && (
                        <button
                          type="button"
                          onClick={() => toggleMapVisibility(trip.id)}
                          className="btn-3d-dark inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl"
                          title="Toggle route map preview"
                        >
                          <Map className="w-3.5 h-3.5 text-[#E5A910]" />
                          <span>{expandedMapIds[trip.id] === false ? 'Route Map' : 'Hide Map'}</span>
                        </button>
                      )}

                      {/* For Completed trips: PDF Receipt Download Button */}
                      {isCompleted && (
                        <button
                          type="button"
                          onClick={() => handleDownloadReceipt(trip)}
                          disabled={downloadingId === trip.id}
                          className="btn-3d-gold inline-flex items-center gap-1.5 px-4 py-2 text-xs font-extrabold uppercase tracking-wider rounded-xl group disabled:opacity-50"
                          title={`Download Official PDF Invoice for #${trip.id}`}
                        >
                          <FileDown className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
                          <span>
                            {downloadingId === trip.id ? 'Generating PDF...' : 'Download PDF Receipt'}
                          </span>
                        </button>
                      )}

                      {/* For Upcoming or In Transit trips: Track Ride Button */}
                      {!isCompleted && (
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onOpenTracking(trip.id);
                          }}
                          className="btn-3d-gold inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl"
                        >
                          <Navigation className="w-3.5 h-3.5" />
                          <span>Track Live Status</span>
                        </button>
                      )}

                      {/* Re-book route shortcut */}
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenBooking({
                            from: trip.from,
                            to: trip.to,
                            tripType: trip.tripType,
                            fleet: trip.vehicleClass,
                          });
                        }}
                        className="btn-3d-dark inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl"
                        title="Book this exact route again"
                      >
                        <RotateCcw className="w-3 h-3 text-[#E5A910]" />
                        <span>Book Again</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer info banner */}
        <div className="px-6 py-4 bg-[#EFECE6]/40 dark:bg-[#171920] border-t border-[#121212]/8 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6E727A] dark:text-white/60">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#D93829]" />
            <span>Official GST Tax Invoices compliant with corporate travel expense policies.</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${CONTACT_INFO.primaryPhoneRaw}`}
              className="text-[#121212] dark:text-white font-bold hover:text-[#D93829] flex items-center gap-1"
            >
              <Phone className="w-3 h-3 text-[#D93829]" />
              <span>Need Help? {CONTACT_INFO.primaryPhone}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
