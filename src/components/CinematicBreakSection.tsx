import React from 'react';
import { Navigation, Compass, Shield } from 'lucide-react';

export const CinematicBreakSection: React.FC = () => {
  return (
    <section className="relative min-h-[60vh] lg:min-h-[70vh] flex items-center justify-center bg-[#07090D] text-white overflow-hidden border-y border-white/10 select-none">
      {/* Background Cinematic Atmosphere with Ambient Highway Illumination */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Subtle Atmospheric Night Highway Road Photography */}
        <div className="absolute inset-0 opacity-20 mix-blend-luminosity">
          <img
            src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1920&q=80"
            alt="Highway Horizon"
            className="w-full h-full object-cover object-center"
            loading="lazy"
          />
        </div>

        {/* Soft highway horizon glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#E5A910]/6 rounded-full blur-[160px]" />
        <div className="absolute -bottom-20 left-10 w-[500px] h-[300px] bg-emerald-500/5 rounded-full blur-[140px]" />

        {/* Stylized Perspective Road Geometry in SVG */}
        <svg
          className="absolute inset-0 w-full h-full opacity-30"
          viewBox="0 0 1440 600"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* Vanishing Point Road Edges */}
          <line x1="720" y1="200" x2="-200" y2="600" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
          <line x1="720" y1="200" x2="1640" y2="600" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />

          {/* Inner Lane Boundaries */}
          <line x1="720" y1="200" x2="150" y2="600" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          <line x1="720" y1="200" x2="1290" y2="600" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

          {/* Animated Gold Centerline */}
          <line
            x1="720"
            y1="200"
            x2="720"
            y2="600"
            stroke="#E5A910"
            strokeWidth="3"
            strokeDasharray="18 24"
            strokeOpacity="0.75"
            className="animate-highway"
          />

          {/* Horizontal Distance Interval Horizons */}
          <line x1="680" y1="230" x2="760" y2="230" stroke="rgba(229,169,16,0.3)" strokeWidth="1" />
          <line x1="630" y1="280" x2="810" y2="280" stroke="rgba(229,169,16,0.25)" strokeWidth="1" />
          <line x1="550" y1="360" x2="890" y2="360" stroke="rgba(229,169,16,0.2)" strokeWidth="1" />
          <line x1="430" y1="480" x2="1010" y2="480" stroke="rgba(229,169,16,0.15)" strokeWidth="1" />
        </svg>

        {/* Grain overlay for film texture */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07090D] via-transparent to-[#07090D] opacity-90" />
      </div>

      {/* Editorial Content Statement */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6 py-20">
        <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#E5A910] uppercase">
          <Navigation className="w-3.5 h-3.5" />
          <span>NH 44 · 315 KM TRANSIT CORRIDOR</span>
        </div>

        <h2 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight text-white leading-[1.05]">
          The road is part <br />
          <span className="text-[#E5A910]">of the experience.</span>
        </h2>

        <p className="text-base sm:text-lg text-[#9CA3AF] max-w-2xl mx-auto leading-relaxed font-light">
          Whether departing Ludhiana before sunrise for an international flight or returning from Delhi late into the night, our chauffeured journey delivers peace of mind at every kilometer.
        </p>

        {/* Milestone Corridor Coordinate Strip */}
        <div className="pt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-mono text-white/80">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#E5A910]" />
            LUDHIANA (HAIBOWAL HUB)
          </span>
          <span className="text-white/20">───</span>
          <span>AMBALA CANTT JUNCTION</span>
          <span className="text-white/20">───</span>
          <span>MURTHAL OASIS</span>
          <span className="text-white/20">───</span>
          <span className="flex items-center gap-1.5 text-emerald-400">
            DELHI IGI T3 TERMINALS
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
          </span>
        </div>
      </div>
    </section>
  );
};
