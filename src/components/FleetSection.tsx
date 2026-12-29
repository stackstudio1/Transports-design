import React, { useState } from 'react';
import { FLEET_CATEGORIES, FleetVehicle } from '../data/taxiData';
import { Users, Luggage, Wind, CheckCircle, ArrowRight, ShieldCheck, Car } from 'lucide-react';

interface FleetSectionProps {
  onOpenBooking: (prefill?: { fleet?: string }) => void;
}

const FLEET_PHOTOGRAPHY: Record<string, { image: string; tag: string }> = {
  sedan: {
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80",
    tag: "High Efficiency Highway Sedan",
  },
  suv: {
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=80",
    tag: "Elevated High-Ground Clearance SUV",
  },
  premium: {
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80",
    tag: "Flagship Innova Touring Luxury MPV",
  },
};

export const FleetSection: React.FC<FleetSectionProps> = ({ onOpenBooking }) => {
  const [selectedFleetId, setSelectedFleetId] = useState<string>(FLEET_CATEGORIES[0].id);

  const selectedVehicle: FleetVehicle =
    FLEET_CATEGORIES.find((v) => v.id === selectedFleetId) || FLEET_CATEGORIES[0];
  
  const currentPhoto = FLEET_PHOTOGRAPHY[selectedVehicle.id] || FLEET_PHOTOGRAPHY.sedan;

  return (
    <section id="stage-ride" className="py-20 lg:py-28 bg-[#0B0D12] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#E5A910] uppercase">
              <Car className="w-3.5 h-3.5" />
              <span>STAGE 04 · RIDE</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white">
              Travel in <span className="text-[#E5A910]">Clean Comfort.</span>
            </h2>
          </div>

          {/* Segmented Category Buttons with 3D Depth & Press Effect */}
          <div className="inline-flex p-1 bg-[#12151D] rounded-xl border border-white/10 gap-1.5" role="tablist">
            {FLEET_CATEGORIES.map((vehicle) => {
              const isSelected = vehicle.id === selectedFleetId;
              return (
                <button
                  key={vehicle.id}
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedFleetId(vehicle.id)}
                  className={`px-4 sm:px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all min-h-[44px] ${
                    isSelected
                      ? 'btn-3d-gold font-extrabold'
                      : 'btn-3d-dark text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  {vehicle.category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Vehicle Display Panel */}
        <div className="bg-[#12151D] border border-white/10 rounded-2xl p-6 sm:p-10 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Visual Vehicle Profile Frame with Cinematic Photography */}
            <div className="lg:col-span-6 bg-[#0E1118] rounded-xl border border-white/10 flex flex-col justify-between min-h-[360px] relative overflow-hidden group shadow-lg">
              {/* Background Vehicle Photography with Atmospheric Vignette */}
              <div className="absolute inset-0 z-0">
                <img
                  src={currentPhoto.image}
                  alt={selectedVehicle.category}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1118] via-[#0E1118]/60 to-[#0E1118]/40" />
              </div>

              {/* Top Meta Tag */}
              <div className="relative z-10 p-5 flex items-center justify-between text-xs text-[#9CA3AF]">
                <span className="font-mono uppercase font-bold text-[#E5A910] bg-[#0E1118]/80 backdrop-blur-md border border-[#E5A910]/30 px-2.5 py-1 rounded">
                  {selectedVehicle.category} CATEGORY
                </span>
                <span className="font-mono text-[10px] text-white/90 bg-[#0E1118]/80 backdrop-blur-md px-2 py-0.5 rounded border border-white/10">
                  {currentPhoto.tag}
                </span>
              </div>

              {/* Lower Profile Overlay */}
              <div className="relative z-10 p-5 pt-20 mt-auto">
                <h4 className="font-heading text-xl sm:text-2xl font-bold uppercase text-white tracking-tight drop-shadow">
                  {selectedVehicle.idealUse}
                </h4>
                <p className="text-xs text-[#E5A910] font-mono mt-1 font-semibold drop-shadow">
                  {selectedVehicle.modelsRepresentative}
                </p>

                <div className="flex items-center justify-between pt-3 mt-3 border-t border-white/15 text-xs text-[#9CA3AF]">
                  <span className="text-white/80">Sanitized Before Every Departure</span>
                  <span className="text-emerald-400 font-medium flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5" /> Commercial AITP Permit
                  </span>
                </div>
              </div>
            </div>

            {/* Vehicle Specifications & Action Details */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#E5A910] block mb-1">
                  FLEET SPECIFICATIONS
                </span>
                <h3 className="font-heading text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
                  {selectedVehicle.category}
                </h3>
                <p className="text-sm text-[#9CA3AF] leading-relaxed mt-2">
                  {selectedVehicle.subtitle}
                </p>
              </div>

              {/* Spec Metric Grid */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3.5 bg-[#181C26] rounded-xl border border-white/10">
                  <Users className="w-4 h-4 text-[#E5A910] mb-1.5" />
                  <span className="text-[10px] uppercase font-bold text-[#9CA3AF] block">Capacity</span>
                  <span className="text-xs font-bold text-white font-mono">{selectedVehicle.passengerCapacity}</span>
                </div>

                <div className="p-3.5 bg-[#181C26] rounded-xl border border-white/10">
                  <Luggage className="w-4 h-4 text-[#E5A910] mb-1.5" />
                  <span className="text-[10px] uppercase font-bold text-[#9CA3AF] block">Boot Space</span>
                  <span className="text-xs font-bold text-white font-mono">{selectedVehicle.luggageCapacity}</span>
                </div>

                <div className="p-3.5 bg-[#181C26] rounded-xl border border-white/10">
                  <Wind className="w-4 h-4 text-[#E5A910] mb-1.5" />
                  <span className="text-[10px] uppercase font-bold text-[#9CA3AF] block">Climate</span>
                  <span className="text-xs font-bold text-white font-mono">{selectedVehicle.acType}</span>
                </div>
              </div>

              {/* Comfort Feature Checklist */}
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#9CA3AF] block">
                  Included Amenities
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white/90">
                  {selectedVehicle.comfortFeatures.map((feature: string, i: number) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-[#E5A910] shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <button
                  onClick={() => onOpenBooking({ fleet: selectedVehicle.category })}
                  className="btn-3d-gold w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-xs font-extrabold uppercase tracking-wider rounded-xl group"
                >
                  <span>Select {selectedVehicle.category} & Book</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
