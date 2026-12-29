import React, { useState } from 'react';
import { X, Phone, MessageSquare, ShieldCheck, MapPin, Calendar, Clock, Users, Car, CheckCircle, Navigation, FileDown, ArrowRight } from 'lucide-react';
import { CONTACT_INFO, FLEET_CATEGORIES } from '../data/taxiData';
import { TripRecord } from '../data/tripsData';
import { generatePdfReceipt } from '../utils/generatePdfReceipt';
import { SegmentedPhoneInput } from './SegmentedPhoneInput';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenTracking?: (bookingId: string) => void;
  onOpenMyTrips?: () => void;
  onBookingConfirmed?: (trip: TripRecord) => void;
  initialData?: {
    from?: string;
    to?: string;
    tripType?: 'One Way' | 'Round Trip';
    date?: string;
    time?: string;
    passengers?: string;
    fleet?: string;
    promoCode?: string;
    discountPercent?: number;
  };
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  onOpenTracking,
  onOpenMyTrips,
  onBookingConfirmed,
  initialData,
}) => {
  const [tripType, setTripType] = useState<'One Way' | 'Round Trip'>(initialData?.tripType || 'One Way');
  const [fromLocation, setFromLocation] = useState(initialData?.from || 'Ludhiana (Doorstep)');
  const [toLocation, setToLocation] = useState(initialData?.to || 'Delhi (IGI Airport / NCR)');
  const [travelDate, setTravelDate] = useState(initialData?.date || new Date().toISOString().split('T')[0]);
  const [travelTime, setTravelTime] = useState(initialData?.time || '08:00');
  const [passengers, setPassengers] = useState(initialData?.passengers || '2 Passengers');
  const [vehicleClass, setVehicleClass] = useState(initialData?.fleet || 'Sedan');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [promoCodeInput, setPromoCodeInput] = useState(initialData?.promoCode || '');
  const [discountPercent, setDiscountPercent] = useState<number>(initialData?.discountPercent || 0);
  const [promoMessage, setPromoMessage] = useState<string>(
    initialData?.promoCode ? `Loyalty Perk Applied: ${initialData.promoCode} (${initialData.discountPercent || 0}% Off)` : ''
  );
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [createdTrip, setCreatedTrip] = useState<TripRecord | null>(null);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);

  // Sync initialData changes when opened with promo
  React.useEffect(() => {
    if (initialData?.promoCode) {
      setPromoCodeInput(initialData.promoCode);
      setDiscountPercent(initialData.discountPercent || 0);
      setPromoMessage(`Loyalty Perk Applied: ${initialData.promoCode} (${initialData.discountPercent || 0}% Off)`);
    }
  }, [initialData]);

  if (!isOpen) return null;

  const handleApplyPromo = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'GOLD5') {
      setDiscountPercent(5);
      setPromoMessage('Gold Highway Club Tier Discount (5% Off)');
    } else if (clean === 'PLATINUM10') {
      setDiscountPercent(10);
      setPromoMessage('Platinum Executive Club Tier Discount (10% Off)');
    } else if (clean === 'ELITE15') {
      setDiscountPercent(15);
      setPromoMessage('Elite Sovereign Club Tier Discount (15% Off)');
    } else if (clean === 'WELCOME100') {
      setDiscountPercent(3);
      setPromoMessage('Welcome Highway Explorer Discount (Flat Savings)');
    } else if (!clean) {
      setDiscountPercent(0);
      setPromoMessage('');
    } else {
      setPromoMessage('Code recorded for dispatch verification');
    }
  };

  const handleWhatsAppBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = `LD-${Math.floor(1000 + Math.random() * 9000)}`;
    const invNum = `INV-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const fareBase = tripType === 'Round Trip' ? 6800 : 3450;
    const discountAmount = Math.round(fareBase * (discountPercent / 100));
    const effectiveFare = fareBase - discountAmount;
    const toll = tripType === 'Round Trip' ? 900 : 450;
    const tax = tripType === 'Round Trip' ? 385 : 195;
    const total = effectiveFare + toll + tax;

    let model = 'Maruti Dzire AC';
    let vNum = `PB 10 CQ ${Math.floor(1000 + Math.random() * 9000)}`;
    if (vehicleClass.toLowerCase().includes('suv')) {
      model = 'Maruti Ertiga ZXi Dual AC';
      vNum = `PB 10 BX ${Math.floor(1000 + Math.random() * 9000)}`;
    } else if (vehicleClass.toLowerCase().includes('premium')) {
      model = 'Toyota Innova Crysta ZX';
      vNum = `PB 10 DN ${Math.floor(1000 + Math.random() * 9000)}`;
    }

    const notesWithPromo = [
      specialInstructions.trim() || '',
      promoCodeInput ? `Applied Loyalty Promo: ${promoCodeInput.toUpperCase()} (${discountPercent}% savings)` : '',
    ]
      .filter(Boolean)
      .join(' | ');

    const newTrip: TripRecord = {
      id: generatedId,
      customerName: customerName.trim() || 'Valued Passenger',
      customerPhone: customerPhone.trim() || '+91 91500 00642',
      from: fromLocation,
      to: toLocation,
      tripType,
      date: travelDate,
      time: travelTime,
      passengers,
      vehicleClass,
      vehicleModel: model,
      vehicleNumber: vNum,
      driverName: 'Gurvinder Singh',
      driverPhone: '+91 91500 00642',
      status: 'upcoming',
      fareAmount: effectiveFare,
      tollCharges: toll,
      taxes: tax,
      totalPaid: total,
      paymentMethod: 'Pay on Arrival / Drop',
      invoiceNumber: invNum,
      bookingTimestamp: new Date().toISOString().replace('T', ' ').slice(0, 16),
      specialInstructions: notesWithPromo || undefined,
    };

    setCreatedTrip(newTrip);
    if (onBookingConfirmed) {
      onBookingConfirmed(newTrip);
    }

    const message = encodeURIComponent(
      `*NEW TAXI BOOKING ENQUIRY [REF: ${generatedId}]*\n` +
      `--------------------------------\n` +
      `• *Trip Type:* ${tripType}\n` +
      `• *Pickup:* ${fromLocation}\n` +
      `• *Drop:* ${toLocation}\n` +
      `• *Date:* ${travelDate}\n` +
      `• *Time:* ${travelTime}\n` +
      `• *Passengers:* ${passengers}\n` +
      `• *Vehicle Class:* ${vehicleClass}\n` +
      (promoCodeInput ? `• *Loyalty Promo Applied:* ${promoCodeInput.toUpperCase()} (${discountPercent}% OFF)\n` : '') +
      `• *Estimated Total:* INR ${total.toLocaleString('en-IN')}.00 (Tolls & Taxes Included)\n` +
      (customerName ? `• *Passenger Name:* ${customerName}\n` : '') +
      (customerPhone ? `• *Contact Phone:* ${customerPhone}\n` : '') +
      (specialInstructions ? `• *Notes:* ${specialInstructions}\n` : '') +
      `--------------------------------\n` +
      `Please provide confirmation and vehicle assignment.`
    );
    window.open(`https://wa.me/919150000642?text=${message}`, '_blank');
    setIsSubmitted(true);
  };

  const handleDownloadPdf = () => {
    if (!createdTrip) return;
    setIsDownloadingPdf(true);
    try {
      generatePdfReceipt(createdTrip);
    } catch (err) {
      console.error('Error generating PDF receipt:', err);
    } finally {
      setTimeout(() => setIsDownloadingPdf(false), 700);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-2xl bg-[#FBFBFA] dark:bg-[#14161A] border border-[#121212]/10 dark:border-white/15 rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto transition-colors"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#FBFBFA]/95 dark:bg-[#14161A]/95 backdrop-blur-md border-b border-[#121212]/10 dark:border-white/10">
          <div>
            <span className="text-xs uppercase tracking-wider text-[#D93829] font-semibold">Instant Intercity Booking</span>
            <h2 id="booking-modal-title" className="text-xl md:text-2xl font-bold text-[#121212] dark:text-white">
              Ludhiana ⇄ Delhi Taxi
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#6E727A] dark:text-white/70 hover:text-[#121212] dark:hover:text-white transition-colors rounded-lg hover:bg-black/5 dark:hover:bg-white/10"
            aria-label="Close booking modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {isSubmitted ? (
            <div className="py-6 text-center space-y-5">
              <div className="w-16 h-16 bg-[#D93829]/10 text-[#D93829] rounded-2xl flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle className="w-8 h-8" />
              </div>

              <div>
                <span className="inline-block px-3 py-1 bg-[#D93829]/10 text-[#D93829] font-mono text-xs font-bold rounded-full mb-2">
                  BOOKING CONFIRMATION #{createdTrip?.id || 'LD-CONFIRMED'}
                </span>
                <h3 className="text-2xl font-editorial font-bold text-[#121212] dark:text-white uppercase tracking-tight">
                  Enquiry Dispatched & Trip Recorded
                </h3>
                <p className="text-[#6E727A] dark:text-[#9CA3AF] max-w-md mx-auto text-xs sm:text-sm mt-1">
                  Your ride has been logged into your trip ledger. WhatsApp dispatch was initiated, and our 24/7 haibowal team is coordinating driver assignment.
                </p>
              </div>

              {/* Trip Summary Card */}
              {createdTrip && (
                <div className="text-left bg-white dark:bg-[#1E222A] p-4 sm:p-5 rounded-2xl border border-[#121212]/10 dark:border-white/10 shadow-sm max-w-lg mx-auto space-y-3">
                  <div className="flex items-center justify-between pb-3 border-b border-[#121212]/8 dark:border-white/10">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-[#D93829] tracking-wider block">Route Corridor</span>
                      <span className="font-editorial text-sm font-bold text-[#121212] dark:text-white uppercase">
                        {createdTrip.from} → {createdTrip.to}
                      </span>
                    </div>
                    <span className="text-xs font-mono font-bold px-2 py-0.5 bg-[#121212]/5 dark:bg-white/10 rounded text-[#121212] dark:text-white">
                      {createdTrip.tripType}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-[10px] uppercase text-[#6E727A] dark:text-white/60 block">Pickup Schedule</span>
                      <span className="font-bold text-[#121212] dark:text-white">
                        {createdTrip.date} at {createdTrip.time}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase text-[#6E727A] dark:text-white/60 block">Vehicle Category</span>
                      <span className="font-bold text-[#121212] dark:text-white">
                        {createdTrip.vehicleClass} ({createdTrip.vehicleModel})
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase text-[#6E727A] dark:text-white/60 block">Assigned Chauffeur</span>
                      <span className="font-bold text-[#121212] dark:text-white">
                        {createdTrip.driverName}
                      </span>
                      <span className="text-[11px] text-[#D93829] font-mono block">
                        {createdTrip.vehicleNumber}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase text-[#6E727A] dark:text-white/60 block">Estimated Tariff</span>
                      <span className="font-editorial text-sm font-bold text-[#121212] dark:text-white block">
                        INR {createdTrip.totalPaid.toLocaleString('en-IN')}.00
                      </span>
                      <span className="text-[10px] text-[#6E727A] dark:text-white/50">All tolls & taxes included</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row flex-wrap gap-2.5 justify-center max-w-lg mx-auto">
                <button
                  type="button"
                  onClick={() => {
                    const idToTrack = createdTrip?.id || 'LD-9241';
                    onClose();
                    if (onOpenTracking) {
                      onOpenTracking(idToTrack);
                    }
                  }}
                  className="btn-3d-gold flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-extrabold whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Live Ride Telemetry & ETA</span>
                </button>

                {onOpenMyTrips && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenMyTrips();
                    }}
                    className="btn-3d-dark flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-bold whitespace-nowrap"
                  >
                    <Clock className="w-4 h-4 text-[#E5A910]" />
                    <span>View in My Trips</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={isDownloadingPdf || !createdTrip}
                  className="btn-3d-dark inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-xs font-semibold disabled:opacity-50"
                  title="Download Trip Details as PDF"
                >
                  <FileDown className="w-3.5 h-3.5 text-[#E5A910]" />
                  <span>{isDownloadingPdf ? 'Generating PDF...' : 'Download PDF Summary'}</span>
                </button>

                <a
                  href={`tel:${CONTACT_INFO.primaryPhoneRaw}`}
                  className="btn-3d-dark inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-xs font-medium"
                >
                  <Phone className="w-3.5 h-3.5 text-[#E5A910]" />
                  <span>Call Dispatch</span>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleWhatsAppBooking} className="space-y-6">
              {/* Trip type selector */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#6E727A] dark:text-[#9CA3AF] mb-2 font-medium">Journey Type</label>
                <div className="grid grid-cols-2 gap-2 p-1 bg-[#EFECE6] dark:bg-[#1C1F26] rounded-xl border border-[#121212]/10 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setTripType('One Way')}
                    className={`py-2 px-4 rounded-lg text-sm font-medium transition-all ${
                      tripType === 'One Way'
                        ? 'bg-white dark:bg-[#252A34] text-[#121212] dark:text-white shadow-sm font-semibold'
                        : 'text-[#6E727A] dark:text-[#9CA3AF] hover:text-[#121212] dark:hover:text-white'
                    }`}
                  >
                    One Way Transfer
                  </button>
                  <button
                    type="button"
                    onClick={() => setTripType('Round Trip')}
                    className={`py-2 px-4 rounded-lg text-sm font-medium transition-all ${
                      tripType === 'Round Trip'
                        ? 'bg-white dark:bg-[#252A34] text-[#121212] dark:text-white shadow-sm font-semibold'
                        : 'text-[#6E727A] dark:text-[#9CA3AF] hover:text-[#121212] dark:hover:text-white'
                    }`}
                  >
                    Round Trip Journey
                  </button>
                </div>
              </div>

              {/* Origin & Destination */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#6E727A] dark:text-[#9CA3AF] mb-1 font-medium">
                    Pickup Location (From)
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-3.5 w-4 h-4 text-[#D93829]" />
                    <input
                      type="text"
                      value={fromLocation}
                      onChange={(e) => setFromLocation(e.target.value)}
                      placeholder="e.g. Haibowal / Model Town, Ludhiana"
                      required
                      className="w-full pl-10 pr-3 py-2.5 bg-white dark:bg-[#181A20] border border-[#121212]/15 dark:border-white/15 rounded-xl text-sm text-[#121212] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D93829]/30 focus:border-[#D93829]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#6E727A] dark:text-[#9CA3AF] mb-1 font-medium">
                    Drop Location (To)
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-3.5 w-4 h-4 text-[#121212] dark:text-white" />
                    <input
                      type="text"
                      value={toLocation}
                      onChange={(e) => setToLocation(e.target.value)}
                      placeholder="e.g. IGI Airport T3 / Connaught Place, Delhi"
                      required
                      className="w-full pl-10 pr-3 py-2.5 bg-white dark:bg-[#181A20] border border-[#121212]/15 dark:border-white/15 rounded-xl text-sm text-[#121212] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D93829]/30 focus:border-[#D93829]"
                    />
                  </div>
                </div>
              </div>

              {/* Date, Time, Passengers */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#6E727A] dark:text-[#9CA3AF] mb-1 font-medium">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3.5 top-3.5 w-4 h-4 text-[#6E727A] dark:text-[#9CA3AF]" />
                    <input
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      required
                      className="w-full pl-10 pr-3 py-2.5 bg-white dark:bg-[#181A20] border border-[#121212]/15 dark:border-white/15 rounded-xl text-sm text-[#121212] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D93829]/30 focus:border-[#D93829]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#6E727A] dark:text-[#9CA3AF] mb-1 font-medium">Pickup Time</label>
                  <div className="relative">
                    <Clock className="absolute left-3.5 top-3.5 w-4 h-4 text-[#6E727A] dark:text-[#9CA3AF]" />
                    <input
                      type="time"
                      value={travelTime}
                      onChange={(e) => setTravelTime(e.target.value)}
                      required
                      className="w-full pl-10 pr-3 py-2.5 bg-white dark:bg-[#181A20] border border-[#121212]/15 dark:border-white/15 rounded-xl text-sm text-[#121212] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D93829]/30 focus:border-[#D93829]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#6E727A] dark:text-[#9CA3AF] mb-1 font-medium">Passengers</label>
                  <div className="relative">
                    <Users className="absolute left-3.5 top-3.5 w-4 h-4 text-[#6E727A] dark:text-[#9CA3AF]" />
                    <select
                      value={passengers}
                      onChange={(e) => setPassengers(e.target.value)}
                      className="w-full pl-10 pr-3 py-2.5 bg-white dark:bg-[#181A20] border border-[#121212]/15 dark:border-white/15 rounded-xl text-sm text-[#121212] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D93829]/30 focus:border-[#D93829] [&>option]:bg-white [&>option]:dark:bg-[#181A20] [&>option]:text-[#121212] [&>option]:dark:text-white"
                    >
                      <option value="1-2 Passengers">1-2 Passengers</option>
                      <option value="3-4 Passengers">3-4 Passengers</option>
                      <option value="5-7 Passengers">5-7 Passengers</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Vehicle preference */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#6E727A] dark:text-[#9CA3AF] mb-2 font-medium">Select Vehicle Category</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {FLEET_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setVehicleClass(cat.category)}
                      className={`p-3 text-left border rounded-xl transition-all ${
                        vehicleClass === cat.category
                          ? 'border-[#D93829] bg-[#D93829]/5 dark:bg-[#D93829]/10 ring-1 ring-[#D93829]'
                          : 'border-[#121212]/15 dark:border-white/15 bg-white dark:bg-[#181A20] hover:border-[#121212]/30 dark:hover:border-white/30'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-[#121212] dark:text-white">{cat.category}</span>
                        <Car className="w-4 h-4 text-[#D93829]" />
                      </div>
                      <p className="text-[11px] text-[#6E727A] dark:text-[#9CA3AF]">{cat.passengerCapacity}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Passenger contact details with separate windows for phone number sections */}
              <div className="space-y-4 pt-2 border-t border-[#121212]/10 dark:border-white/10">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#6E727A] dark:text-[#9CA3AF] mb-1 font-medium">Your Name</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-3.5 py-2.5 bg-white dark:bg-[#181A20] border border-[#121212]/15 dark:border-white/15 rounded-xl text-sm text-[#121212] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#E5A910]/30 focus:border-[#E5A910]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#6E727A] dark:text-[#9CA3AF] mb-1 font-medium">
                    Contact Phone Number (Separate Windows for Country Code & 5-Digit Sections)
                  </label>
                  <SegmentedPhoneInput
                    value={customerPhone}
                    onChange={setCustomerPhone}
                    required
                    isDarkTheme={true}
                  />
                </div>
              </div>

              {/* Loyalty Promo Code & Tariff Estimate */}
              <div className="p-4 bg-[#EFECE6]/50 dark:bg-[#1C1F26] rounded-xl border border-[#121212]/10 dark:border-white/10 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold text-[#121212] dark:text-white uppercase tracking-wider block">
                      Loyalty Perk / Promo Code
                    </span>
                    <span className="text-[11px] text-[#6E727A] dark:text-white/60">
                      Tier code (e.g. GOLD5, PLATINUM10, ELITE15, WELCOME100)
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={promoCodeInput}
                      onChange={(e) => {
                        setPromoCodeInput(e.target.value);
                        handleApplyPromo(e.target.value);
                      }}
                      placeholder="ENTER CODE"
                      className="px-3 py-1.5 bg-white dark:bg-[#14161A] border border-[#121212]/15 dark:border-white/15 rounded-lg text-xs font-mono uppercase font-bold text-[#D93829] w-32 focus:outline-none focus:ring-1 focus:ring-[#D93829]"
                    />
                    <button
                      type="button"
                      onClick={() => handleApplyPromo(promoCodeInput)}
                      className="px-3 py-1.5 bg-[#121212] dark:bg-white text-white dark:text-[#121212] rounded-lg text-xs font-bold hover:bg-[#D93829] dark:hover:bg-[#D93829] dark:hover:text-white transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                </div>

                {promoMessage && (
                  <div className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>{promoMessage}</span>
                  </div>
                )}

                {/* Live Tariff Breakdown */}
                <div className="pt-2 border-t border-[#121212]/8 dark:border-white/10 flex items-center justify-between text-xs">
                  <div className="text-[#6E727A] dark:text-white/60">
                    <span>Estimated Net Total: </span>
                    {discountPercent > 0 && (
                      <span className="line-through tabular-numbers text-[#6E727A]">
                        ₹{(tripType === 'Round Trip' ? 6800 + 900 + 385 : 3450 + 450 + 195).toLocaleString('en-IN')}{' '}
                      </span>
                    )}
                    {discountPercent > 0 && (
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                        ({discountPercent}% Loyalty Savings)
                      </span>
                    )}
                  </div>
                  <div className="font-editorial text-base font-bold text-[#121212] dark:text-white tabular-numbers">
                    ₹{(
                      (tripType === 'Round Trip' ? 6800 : 3450) -
                      Math.round((tripType === 'Round Trip' ? 6800 : 3450) * (discountPercent / 100)) +
                      (tripType === 'Round Trip' ? 900 : 450) +
                      (tripType === 'Round Trip' ? 385 : 195)
                    ).toLocaleString('en-IN')}.00
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#6E727A] dark:text-[#9CA3AF] mb-1 font-medium">Special Requests or Flight Number</label>
                <textarea
                  rows={2}
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  placeholder="e.g. Flight AI 102 arriving at IGI T3 at 4:30 AM / Need extra boot space / Child seat required"
                  className="w-full px-3.5 py-2 bg-white dark:bg-[#181A20] border border-[#121212]/15 dark:border-white/15 rounded-xl text-sm text-[#121212] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D93829]/30 focus:border-[#D93829]"
                />
              </div>

              {/* Trust disclaimer */}
              <div className="flex items-center gap-2 text-xs text-[#6E727A] dark:text-[#9CA3AF] bg-[#EFECE6]/60 dark:bg-[#181A20] p-3 rounded-xl border border-[#121212]/5 dark:border-white/10">
                <ShieldCheck className="w-4 h-4 text-[#D93829] shrink-0" />
                <span>Zero advance deposit needed for confirmation. Sanitized AC vehicle with commercial passenger permits.</span>
              </div>

              {/* Action buttons with 3D Depth & Press Effect */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  className="btn-3d-green flex-1 inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-bold text-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Confirm via WhatsApp Dispatch</span>
                </button>
                <a
                  href={`tel:${CONTACT_INFO.primaryPhoneRaw}`}
                  className="btn-3d-gold inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-bold text-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call 24/7 Hotline</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
