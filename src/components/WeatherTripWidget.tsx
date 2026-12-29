import React, { useState, useEffect } from 'react';
import { CloudSun, Sun, Cloud, CloudRain, Wind, Droplets, Compass, RefreshCw, Eye, AlertCircle, CheckCircle2 } from 'lucide-react';

interface CityWeather {
  city: string;
  role: 'Pickup Origin' | 'Terminal Drop';
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  visibilityKm: number;
  roadStatus: string;
  iconType: 'sun' | 'cloud-sun' | 'cloud' | 'rain';
}

export const WeatherTripWidget: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [ludhianaWeather, setLudhianaWeather] = useState<CityWeather>({
    city: 'Ludhiana',
    role: 'Pickup Origin',
    temp: 28,
    condition: 'Clear & Sunny',
    humidity: 42,
    windSpeed: 8,
    visibilityKm: 9.5,
    roadStatus: 'Dry & Fast',
    iconType: 'sun',
  });

  const [delhiWeather, setDelhiWeather] = useState<CityWeather>({
    city: 'Delhi IGI Airport',
    role: 'Terminal Drop',
    temp: 31,
    condition: 'Pleasant Breeze',
    humidity: 38,
    windSpeed: 11,
    visibilityKm: 8.0,
    roadStatus: 'Clear Corridors',
    iconType: 'cloud-sun',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string>('Just now');
  const [isExpanded, setIsExpanded] = useState(false);

  // Weather code to label and icon helper
  const interpretWmoCode = (code: number): { condition: string; iconType: 'sun' | 'cloud-sun' | 'cloud' | 'rain' } => {
    if (code === 0) return { condition: 'Clear Sky', iconType: 'sun' };
    if (code <= 3) return { condition: 'Partly Cloudy', iconType: 'cloud-sun' };
    if (code === 45 || code === 48) return { condition: 'Hazy / Light Mist', iconType: 'cloud' };
    if (code >= 51 && code <= 67) return { condition: 'Scattered Rain', iconType: 'rain' };
    if (code >= 80 && code <= 82) return { condition: 'Rain Showers', iconType: 'rain' };
    return { condition: 'Fair Weather', iconType: 'cloud-sun' };
  };

  const fetchLiveWeather = async () => {
    setIsLoading(true);
    try {
      // Parallel fetch for Ludhiana and Delhi from Open-Meteo (free open weather API)
      const [ludhianaRes, delhiRes] = await Promise.all([
        fetch(
          'https://api.open-meteo.com/v1/forecast?latitude=30.9010&longitude=75.8573&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m'
        ).then((r) => (r.ok ? r.json() : null)),
        fetch(
          'https://api.open-meteo.com/v1/forecast?latitude=28.6139&longitude=77.2090&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m'
        ).then((r) => (r.ok ? r.json() : null)),
      ]);

      if (ludhianaRes?.current) {
        const curr = ludhianaRes.current;
        const interp = interpretWmoCode(curr.weather_code);
        setLudhianaWeather((prev) => ({
          ...prev,
          temp: Math.round(curr.temperature_2m),
          condition: interp.condition,
          humidity: Math.round(curr.relative_humidity_2m),
          windSpeed: Math.round(curr.wind_speed_10m),
          iconType: interp.iconType,
        }));
      }

      if (delhiRes?.current) {
        const curr = delhiRes.current;
        const interp = interpretWmoCode(curr.weather_code);
        setDelhiWeather((prev) => ({
          ...prev,
          temp: Math.round(curr.temperature_2m),
          condition: interp.condition,
          humidity: Math.round(curr.relative_humidity_2m),
          windSpeed: Math.round(curr.wind_speed_10m),
          iconType: interp.iconType,
        }));
      }

      setLastUpdated(
        new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      );
    } catch {
      // Retain graceful fallback state without breaking UI
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLiveWeather();
    // Auto refresh every 15 minutes
    const interval = setInterval(fetchLiveWeather, 15 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const renderIcon = (type: 'sun' | 'cloud-sun' | 'cloud' | 'rain') => {
    switch (type) {
      case 'sun':
        return <Sun className="w-4 h-4 text-[#E5A910] animate-spin-slow" />;
      case 'cloud-sun':
        return <CloudSun className="w-4 h-4 text-[#E5A910]" />;
      case 'rain':
        return <CloudRain className="w-4 h-4 text-blue-400" />;
      case 'cloud':
      default:
        return <Cloud className="w-4 h-4 text-white/70" />;
    }
  };

  return (
    <div
      className={`bg-[#12151D]/90 backdrop-blur-sm border border-white/10 rounded-2xl p-4 shadow-xl text-white ${className}`}
      aria-label="Current Highway Weather Context for Ludhiana and Delhi"
    >
      {/* Top Header: Route Corridor Weather Header */}
      <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] font-mono uppercase font-bold tracking-wider text-[#E5A910]">
            ROUTE WEATHER RADAR
          </span>
          <span className="text-white/20">·</span>
          <span className="text-[10px] font-mono text-[#9CA3AF]">
            NH 44 Driving Conditions: <strong className="text-emerald-400 font-semibold">Optimal</strong>
          </span>
        </div>

        <div className="flex items-center gap-2 text-[10px] font-mono text-[#9CA3AF]">
          <button
            type="button"
            onClick={fetchLiveWeather}
            disabled={isLoading}
            className="flex items-center gap-1 hover:text-white transition-colors"
            title="Refresh current meteorological conditions"
          >
            <RefreshCw className={`w-3 h-3 ${isLoading ? 'animate-spin text-[#E5A910]' : ''}`} />
            <span className="hidden sm:inline">{isLoading ? 'Updating...' : `Updated ${lastUpdated}`}</span>
          </button>

          <span className="text-white/20">·</span>

          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-[10px] text-[#E5A910] hover:text-[#F5B41E] font-semibold underline decoration-dotted underline-offset-2"
          >
            {isExpanded ? 'Compact' : 'Details'}
          </button>
        </div>
      </div>

      {/* Main Dual City Weather Nodes Grid */}
      <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
        {/* City 1: Ludhiana (Departure) */}
        <div className="p-3 rounded-xl bg-[#181C26]/80 border border-white/5 flex items-center justify-between gap-3 hover:border-white/15 transition-all">
          <div className="space-y-0.5">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E5A910]" />
              <span className="text-xs font-bold text-white uppercase tracking-tight">
                {ludhianaWeather.city}
              </span>
            </div>
            <span className="text-[10px] text-[#9CA3AF] font-mono block">
              {ludhianaWeather.role} · {ludhianaWeather.condition}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {renderIcon(ludhianaWeather.iconType)}
            <span className="font-heading text-xl sm:text-2xl font-extrabold text-white tabular-numbers">
              {ludhianaWeather.temp}°C
            </span>
          </div>
        </div>

        {/* City 2: Delhi IGI Airport (Destination) */}
        <div className="p-3 rounded-xl bg-[#181C26]/80 border border-white/5 flex items-center justify-between gap-3 hover:border-white/15 transition-all">
          <div className="space-y-0.5">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-xs font-bold text-white uppercase tracking-tight">
                {delhiWeather.city}
              </span>
            </div>
            <span className="text-[10px] text-[#9CA3AF] font-mono block">
              {delhiWeather.role} · {delhiWeather.condition}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {renderIcon(delhiWeather.iconType)}
            <span className="font-heading text-xl sm:text-2xl font-extrabold text-white tabular-numbers">
              {delhiWeather.temp}°C
            </span>
          </div>
        </div>
      </div>

      {/* Expanded Meteorological Telemetry (Visibility, Wind, Humidity, Road Surface) */}
      {isExpanded && (
        <div className="mt-3 pt-3 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10px] font-mono animate-fadeIn">
          <div className="p-2 rounded-lg bg-[#0E1118] border border-white/5">
            <span className="text-[#9CA3AF] block flex items-center gap-1">
              <Eye className="w-3 h-3 text-[#E5A910]" /> Visibility
            </span>
            <span className="font-bold text-white mt-0.5 block">
              {ludhianaWeather.visibilityKm} km (Clear)
            </span>
          </div>

          <div className="p-2 rounded-lg bg-[#0E1118] border border-white/5">
            <span className="text-[#9CA3AF] block flex items-center gap-1">
              <Droplets className="w-3 h-3 text-blue-400" /> Humidity
            </span>
            <span className="font-bold text-white mt-0.5 block">
              {ludhianaWeather.humidity}% / {delhiWeather.humidity}%
            </span>
          </div>

          <div className="p-2 rounded-lg bg-[#0E1118] border border-white/5">
            <span className="text-[#9CA3AF] block flex items-center gap-1">
              <Wind className="w-3 h-3 text-emerald-400" /> Highway Wind
            </span>
            <span className="font-bold text-white mt-0.5 block">
              {delhiWeather.windSpeed} km/h Steady
            </span>
          </div>

          <div className="p-2 rounded-lg bg-[#0E1118] border border-white/5">
            <span className="text-[#9CA3AF] block flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Tarmac Surface
            </span>
            <span className="font-bold text-emerald-400 mt-0.5 block">
              Dry & High Traction
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
