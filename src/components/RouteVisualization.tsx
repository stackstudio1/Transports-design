import React, { useState } from 'react';
import { ROUTE_DATA } from '../data/taxiData';
import { Navigation, MapPin, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface RouteVisualizationProps {
  onOpenBooking: () => void;
}

export const RouteVisualization: React.FC<RouteVisualizationProps> = ({ onOpenBooking }) => {
  const [selectedCheckpoint, setSelectedCheckpoint] = useState<number>(0);

  const checkpoints = ROUTE_DATA.routeCheckpoints;
  const current = checkpoints[selectedCheckpoint];

  return (
    <section id="routes" className="py-20 lg:py-28 bg-[#0E1118] text-white border-b border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#E5A910] uppercase">
              <Navigation className="w-3.5 h-3.5" />
              <span>SIGNATURE ROUTE CORRIDOR · NH 44 ARTERY</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-white leading-[1.05]">
              WHEREVER <br />
              YOU NEED <br />
              <span className="text-[#E5A910]">TO GO.</span>
            </h2>
          </div>

          <div className="flex items-center gap-6 text-xs text-[#9CA3AF] bg-[#12151D] px-5 py-3 rounded-xl border border-white/10 font-mono">
            <div>
              <span className="font-bold text-white block uppercase">Corridor</span>
              <span>{ROUTE_DATA.distanceEstimated}</span>
            </div>
            <div className="w-[1px] h-6 bg-white/10" />
            <div>
              <span className="font-bold text-white block uppercase">Duration</span>
              <span>{ROUTE_DATA.timeEstimated}</span>
            </div>
            <div className="w-[1px] h-6 bg-white/10" />
            <div>
              <span className="font-bold text-white block uppercase">Highway</span>
              <span className="text-[#E5A910]">NH 44 GT Road</span>
            </div>
          </div>
        </div>

        {/* Interactive Highway Checkpoint Explorer */}
        <div className="bg-[#12151D] border border-white/10 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-2xl space-y-8">
          {/* Continuous Route Line Artery on Desktop / Tablet */}
          <div className="hidden lg:block relative py-6">
            {/* Background Connecting Highway Track */}
            <div className="absolute top-[42px] left-[5%] right-[5%] h-[3px] bg-white/10 -z-0">
              {/* Active Golden Progress Fill up to selected checkpoint */}
              <div
                className="h-full bg-gradient-to-r from-[#E5A910] to-[#F5A623] transition-all duration-300"
                style={{
                  width: `${(selectedCheckpoint / (checkpoints.length - 1)) * 100}%`,
                }}
              />
            </div>

            {/* Checkpoint Nodes Row */}
            <div className="grid grid-cols-6 gap-2 relative z-10">
              {checkpoints.map((cp, idx) => {
                const isSelected = selectedCheckpoint === idx;
                const isPassed = idx <= selectedCheckpoint;

                return (
                  <button
                    key={cp.id}
                    type="button"
                    onClick={() => setSelectedCheckpoint(idx)}
                    className="flex flex-col items-center text-center group cursor-pointer focus:outline-none"
                  >
                    {/* Node Marker Pin */}
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                        isSelected
                          ? 'bg-[#E5A910] text-[#0B0D12] ring-4 ring-[#E5A910]/20 scale-110 shadow-md font-bold'
                          : isPassed
                          ? 'bg-[#E5A910] text-[#0B0D12]'
                          : 'bg-[#1E222D] text-white/50 border border-white/20 group-hover:border-[#E5A910]'
                      }`}
                    >
                      <span className="text-[10px] font-mono font-bold">{idx + 1}</span>
                    </div>

                    {/* Checkpoint Name & Distance */}
                    <div className="mt-3 space-y-0.5">
                      <span className="text-[10px] font-mono text-[#E5A910] font-bold block">
                        {cp.distanceKm} KM
                      </span>
                      <span
                        className={`font-heading text-xs font-bold uppercase block transition-colors ${
                          isSelected ? 'text-white' : 'text-[#9CA3AF] group-hover:text-white'
                        }`}
                      >
                        {cp.name}
                      </span>
                      <span className="text-[9px] text-[#6E727A] block truncate max-w-[120px]">
                        {cp.region}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile Vertical Continuous Timeline */}
          <div className="lg:hidden space-y-2 relative pl-6 border-l-2 border-white/10">
            {checkpoints.map((cp, idx) => {
              const isSelected = selectedCheckpoint === idx;
              return (
                <button
                  key={cp.id}
                  type="button"
                  onClick={() => setSelectedCheckpoint(idx)}
                  className={`w-full p-3 rounded-xl text-left border transition-all flex items-center justify-between relative ${
                    isSelected
                      ? 'bg-[#181C26] border-[#E5A910] shadow-sm ring-1 ring-[#E5A910]'
                      : 'bg-transparent border-white/10 hover:border-white/20'
                  }`}
                >
                  {/* Indicator Dot on the border */}
                  <span
                    className={`absolute -left-[31px] top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border-2 border-[#12151D] ${
                      isSelected ? 'bg-[#E5A910] ring-2 ring-[#E5A910]/40' : 'bg-white/30'
                    }`}
                  />
                  <div>
                    <span className="text-[10px] font-mono text-[#E5A910] font-bold block">
                      {cp.distanceKm} KM · {cp.region}
                    </span>
                    <span className="font-heading text-xs sm:text-sm font-bold uppercase text-white block">
                      {cp.name}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-[#9CA3AF]">
                    Node 0{idx + 1}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Checkpoint Detail Inspection Card */}
          <div className="bg-[#181C26] border border-white/10 rounded-xl p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-inner">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-[#E5A910] bg-[#E5A910]/10 border border-[#E5A910]/20 px-2.5 py-0.5 rounded">
                  CHECKPOINT {selectedCheckpoint + 1} OF {checkpoints.length}
                </span>
                <span className="text-white/20">·</span>
                <span className="text-xs font-mono text-[#9CA3AF] uppercase">{current.region}</span>
              </div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold uppercase text-white">
                {current.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#D1D5DB] leading-relaxed">
                {current.highlight}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-white/5">
              <span className="text-xs font-mono text-[#9CA3AF]">
                Cumulative Distance: <strong className="text-white font-bold">{current.distanceKm} km</strong>
              </span>
              <button
                type="button"
                onClick={onOpenBooking}
                className="btn-3d-gold w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider rounded-xl group"
              >
                <span>Book This Journey</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
