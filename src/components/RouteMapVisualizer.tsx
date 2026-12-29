import React, { useState } from 'react';
import { MapPin, Navigation, Compass, CheckCircle2, Shield, Clock, ExternalLink } from 'lucide-react';
import { TripRecord } from '../data/tripsData';

interface RouteMapVisualizerProps {
  trip: TripRecord;
  className?: string;
  isCompact?: boolean;
}

interface Waypoint {
  name: string;
  x: number;
  y: number;
  km: number;
  labelPosition: 'top' | 'bottom';
  highlight?: string;
}

export const RouteMapVisualizer: React.FC<RouteMapVisualizerProps> = ({
  trip,
  className = '',
  isCompact = false,
}) => {
  const [activeWaypoint, setActiveWaypoint] = useState<Waypoint | null>(null);

  // Determine route characteristics based on trip details
  const isDelhiNcr =
    trip.to.toLowerCase().includes('delhi') ||
    trip.to.toLowerCase().includes('airport') ||
    trip.to.toLowerCase().includes('aerocity') ||
    trip.to.toLowerCase().includes('gurugram') ||
    trip.to.toLowerCase().includes('noida');

  const isChandigarh = trip.to.toLowerCase().includes('chandigarh') || trip.to.toLowerCase().includes('mohali');
  const isAmritsar = trip.to.toLowerCase().includes('amritsar');

  // Waypoints configuration for standard ~315 km Ludhiana-Delhi highway transit
  const getWaypoints = (): Waypoint[] => {
    if (isChandigarh) {
      return [
        { name: 'Ludhiana', x: 60, y: 130, km: 0, labelPosition: 'top', highlight: 'Doorstep Pickup' },
        { name: 'Khanna', x: 260, y: 110, km: 42, labelPosition: 'bottom', highlight: 'GT Road Exit' },
        { name: 'Morinda', x: 460, y: 85, km: 75, labelPosition: 'top', highlight: 'State Highway 12A' },
        { name: 'Chandigarh', x: 740, y: 70, km: 105, labelPosition: 'bottom', highlight: 'Sector Drop / Tricity' },
      ];
    }
    if (isAmritsar) {
      return [
        { name: 'Ludhiana', x: 60, y: 140, km: 0, labelPosition: 'bottom', highlight: 'Doorstep Departure' },
        { name: 'Phillaur', x: 230, y: 115, km: 18, labelPosition: 'top', highlight: 'Sutlej River Bridge' },
        { name: 'Jalandhar Cantt', x: 430, y: 90, km: 62, labelPosition: 'bottom', highlight: 'NH 44 Bypass' },
        { name: 'Beas Junction', x: 590, y: 75, km: 102, labelPosition: 'top', highlight: 'Beas River Transit' },
        { name: 'Amritsar', x: 740, y: 65, km: 140, labelPosition: 'bottom', highlight: 'Golden Temple / City Drop' },
      ];
    }
    // Default: Flagship Ludhiana to Delhi NCR corridor (NH 44)
    return [
      { name: 'Ludhiana', x: 60, y: 160, km: 0, labelPosition: 'top', highlight: 'Doorstep Pickup' },
      { name: 'Khanna', x: 190, y: 145, km: 58, labelPosition: 'bottom', highlight: 'NH 44 Grain Corridor' },
      { name: 'Ambala Cantt', x: 330, y: 120, km: 114, labelPosition: 'top', highlight: 'Punjab-Haryana Border' },
      { name: 'Karnal Rest', x: 470, y: 95, km: 185, labelPosition: 'bottom', highlight: 'Midway Highway Oasis' },
      { name: 'Panipat/Murthal', x: 610, y: 75, km: 250, labelPosition: 'top', highlight: 'Murthal Toll & Hospitality' },
      {
        name: trip.to.toLowerCase().includes('airport') ? 'Delhi IGI T3' : 'Delhi NCR',
        x: 740,
        y: 60,
        km: 315,
        labelPosition: 'bottom',
        highlight: 'Final Destination Drop',
      },
    ];
  };

  const waypoints = getWaypoints();

  // Create smooth bezier curve connecting waypoints
  const generateSvgPath = (points: Waypoint[]): string => {
    if (points.length < 2) return '';
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i];
      const p1 = points[i + 1];
      const cx1 = p0.x + (p1.x - p0.x) * 0.5;
      const cy1 = p0.y;
      const cx2 = p0.x + (p1.x - p0.x) * 0.5;
      const cy2 = p1.y;
      d += ` C ${cx1} ${cy1}, ${cx2} ${cy2}, ${p1.x} ${p1.y}`;
    }
    return d;
  };

  const routePath = generateSvgPath(waypoints);
  const totalKm = waypoints[waypoints.length - 1].km;
  const highwayTag = isChandigarh ? 'NH 5 & SH 12A Express' : isAmritsar ? 'NH 44 Northbound' : 'NH 44 Grand Trunk Corridor';

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-[#121212]/10 dark:border-white/10 bg-[#F5F4F0]/80 dark:bg-[#0E1118] ${className}`}
    >
      {/* Top Header Bar for Map Component */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-[#121212]/8 dark:border-white/10 bg-white/60 dark:bg-[#12151D]/60 backdrop-blur-sm text-xs">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#E5A910] animate-pulse" />
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#121212] dark:text-white">
            COMPLETED ROUTE VECTOR MAP
          </span>
          <span className="text-[#6E727A] dark:text-white/40">·</span>
          <span className="font-mono text-[11px] text-[#6E727A] dark:text-white/60">
            {highwayTag}
          </span>
        </div>

        <div className="flex items-center gap-3 font-mono text-[11px] text-[#6E727A] dark:text-white/70">
          <span className="flex items-center gap-1">
            <Navigation className="w-3 h-3 text-[#E5A910]" />
            <strong className="text-[#121212] dark:text-white font-semibold">~{totalKm} km</strong> logged
          </span>
          <span className="text-white/20">·</span>
          <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="w-3 h-3" />
            Verified Transit
          </span>
        </div>
      </div>

      {/* SVG Map Canvas */}
      <div className="relative p-2 sm:p-4">
        {/* Subtle Map Coordinates / Gridlines */}
        <div className="absolute inset-0 pointer-events-none opacity-40">
          <div className="absolute top-2 left-4 text-[9px] font-mono text-[#6E727A]/60 dark:text-white/20 select-none">
            30°54'N 75°51'E · PUNJAB SECTOR
          </div>
          <div className="absolute bottom-2 right-4 text-[9px] font-mono text-[#6E727A]/60 dark:text-white/20 select-none">
            28°33'N 77°07'E · NCR SECTOR
          </div>
        </div>

        {/* Lightweight Scalable SVG Vector */}
        <svg
          viewBox="0 0 800 210"
          className="w-full h-auto max-h-[170px] sm:max-h-[190px] overflow-visible"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label={`Route map from ${trip.from} to ${trip.to}`}
        >
          <defs>
            {/* Gradient for Highway Route */}
            <linearGradient id={`routeGrad-${trip.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E5A910" />
              <stop offset="50%" stopColor="#F5A623" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>

            {/* Glowing filter for active road */}
            <filter id={`glow-${trip.id}`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Background Cartographic Grid Lines */}
          <g className="stroke-[#121212]/5 dark:stroke-white/5" strokeWidth="1">
            <line x1="50" y1="40" x2="750" y2="40" strokeDasharray="4 6" />
            <line x1="50" y1="90" x2="750" y2="90" strokeDasharray="4 6" />
            <line x1="50" y1="140" x2="750" y2="140" strokeDasharray="4 6" />
            <line x1="50" y1="190" x2="750" y2="190" strokeDasharray="4 6" />

            <line x1="200" y1="20" x2="200" y2="190" strokeDasharray="4 6" />
            <line x1="400" y1="20" x2="400" y2="190" strokeDasharray="4 6" />
            <line x1="600" y1="20" x2="600" y2="190" strokeDasharray="4 6" />
          </g>

          {/* Regional Territory Boundary Labels */}
          <text
            x="130"
            y="30"
            className="fill-[#6E727A]/40 dark:fill-white/15 text-[10px] font-mono uppercase font-bold tracking-widest"
          >
            PUNJAB CORRIDOR
          </text>
          <text
            x="390"
            y="30"
            className="fill-[#6E727A]/40 dark:fill-white/15 text-[10px] font-mono uppercase font-bold tracking-widest"
          >
            HARYANA GT HIGHWAY
          </text>
          <text
            x="640"
            y="30"
            className="fill-[#6E727A]/40 dark:fill-white/15 text-[10px] font-mono uppercase font-bold tracking-widest"
          >
            DELHI NCR
          </text>

          {/* Highway Bed Underlay (Wider shadow road) */}
          <path
            d={routePath}
            fill="none"
            className="stroke-[#121212]/15 dark:stroke-white/10"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Highway Asphalt Layer */}
          <path
            d={routePath}
            fill="none"
            className="stroke-[#121212]/80 dark:stroke-[#1A1E29]"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Stylized Active Highway Path Line */}
          <path
            d={routePath}
            fill="none"
            stroke={`url(#routeGrad-${trip.id})`}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter={`url(#glow-${trip.id})`}
          />

          {/* Highway Dashed Centerline */}
          <path
            d={routePath}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1"
            strokeDasharray="5 7"
            strokeOpacity="0.85"
          />

          {/* Waypoint Nodes & Pins */}
          {waypoints.map((wp, idx) => {
            const isStart = idx === 0;
            const isEnd = idx === waypoints.length - 1;
            const isSelected = activeWaypoint?.name === wp.name;

            return (
              <g
                key={wp.name}
                className="cursor-pointer transition-transform group"
                onClick={() => setActiveWaypoint(wp)}
                onMouseEnter={() => setActiveWaypoint(wp)}
              >
                {/* Outer Glow Halo for Start and End */}
                {(isStart || isEnd) && (
                  <circle
                    cx={wp.x}
                    cy={wp.y}
                    r={isEnd ? 14 : 12}
                    className={isEnd ? 'fill-emerald-500/20 animate-pulse' : 'fill-[#E5A910]/20'}
                  />
                )}

                {/* Node Base Pin */}
                <circle
                  cx={wp.x}
                  cy={wp.y}
                  r={isStart || isEnd ? 6.5 : isSelected ? 5.5 : 4}
                  className={`transition-all ${
                    isEnd
                      ? 'fill-emerald-500 stroke-white dark:stroke-[#0E1118]'
                      : isStart
                      ? 'fill-[#E5A910] stroke-white dark:stroke-[#0E1118]'
                      : isSelected
                      ? 'fill-white stroke-[#E5A910]'
                      : 'fill-[#121212] dark:fill-white stroke-white dark:stroke-[#0E1118]'
                  }`}
                  strokeWidth="2"
                />

                {/* Internal Center Dot */}
                <circle
                  cx={wp.x}
                  cy={wp.y}
                  r={isStart || isEnd ? 2.5 : 1.5}
                  className={isEnd ? 'fill-white' : isStart ? 'fill-[#0B0D12]' : 'fill-[#E5A910]'}
                />

                {/* City Name & Kilometer Label */}
                <text
                  x={wp.x}
                  y={wp.labelPosition === 'top' ? wp.y - 12 : wp.y + 18}
                  textAnchor="middle"
                  className={`text-[11px] font-sans transition-colors select-none ${
                    isStart || isEnd
                      ? 'font-bold fill-[#121212] dark:fill-white'
                      : isSelected
                      ? 'font-semibold fill-[#E5A910]'
                      : 'font-medium fill-[#6E727A] dark:fill-white/70'
                  }`}
                >
                  {wp.name}
                </text>

                {/* Kilometer Tag under or above label */}
                <text
                  x={wp.x}
                  y={wp.labelPosition === 'top' ? wp.y - 24 : wp.y + 29}
                  textAnchor="middle"
                  className="text-[9px] font-mono fill-[#6E727A]/80 dark:fill-white/40 select-none"
                >
                  {wp.km === 0 ? 'START' : `+${wp.km} km`}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Floating Tooltip / Waypoint Detail Badge */}
        {activeWaypoint && (
          <div className="mt-2 p-2 px-3 bg-white dark:bg-[#181C26] border border-[#121212]/10 dark:border-white/15 rounded-lg text-xs flex items-center justify-between gap-3 shadow-md animate-fadeIn">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#E5A910] shrink-0" />
              <div>
                <strong className="text-[#121212] dark:text-white font-bold">{activeWaypoint.name}</strong>
                <span className="text-[#6E727A] dark:text-white/60 text-[11px] ml-2">
                  {activeWaypoint.highlight}
                </span>
              </div>
            </div>
            <span className="text-[11px] font-mono text-[#E5A910] font-bold shrink-0">
              {activeWaypoint.km === 0 ? 'Origin Pickup' : `${activeWaypoint.km} KM from Ludhiana`}
            </span>
          </div>
        )}
      </div>

      {/* Map Bottom Metadata Strip */}
      <div className="px-4 py-2 bg-[#EFECE6]/50 dark:bg-[#12151D]/80 border-t border-[#121212]/8 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#6E727A] dark:text-white/60 font-mono">
        <div className="flex items-center gap-2">
          <span>Doorstep: <strong>{trip.from}</strong></span>
          <span>→</span>
          <span>Drop: <strong>{trip.to}</strong></span>
        </div>
        <div className="flex items-center gap-3">
          <span>Chauffeur: {trip.driverName}</span>
          <span>·</span>
          <span className="text-emerald-600 dark:text-emerald-400">All Tolls Fastag Cleared</span>
        </div>
      </div>
    </div>
  );
};
