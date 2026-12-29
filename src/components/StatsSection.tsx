import React, { useState } from 'react';
import { ShieldCheck, Clock, Users, MapPin, Award } from 'lucide-react';
import { TRUST_STATS } from '../data/taxiData';

export const StatsSection: React.FC = () => {
  const [cityMetricMode, setCityMetricMode] = useState<'direct' | 'network'>('direct');

  const stats = [
    {
      value: "10+",
      label: "YEARS EXPERIENCE",
      detail: "Chauffeured intercity highway mobility across NH 44 since 2014.",
      icon: Award,
    },
    {
      value: "5,000+",
      label: "HAPPY PASSENGERS",
      detail: "Families, airport commuters, and corporate travelers safely delivered.",
      icon: Users,
    },
    {
      value: "24/7",
      label: "CUSTOMER SUPPORT",
      detail: "Active Haibowal Ludhiana dispatch team available around the clock.",
      icon: Clock,
    },
    {
      value: "100%",
      label: "ON-TIME SERVICE",
      detail: "Guaranteed punctual pickups with flight delay monitoring.",
      icon: ShieldCheck,
    },
  ];

  return (
    <section className="relative z-20 bg-[#0E1118] text-white border-y border-white/10 py-10 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {stats.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="relative pl-5 sm:pl-7 border-l-2 border-[#E5A910] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight tabular-numbers">
                      {item.value}
                    </span>
                    <Icon className="w-4 h-4 text-[#E5A910] shrink-0 opacity-80" />
                  </div>
                  <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white/95">
                    {item.label}
                  </h3>
                </div>

                <p className="mt-2 text-xs text-[#9CA3AF] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>

        {/* City Coverage Footnote with Verification Toggle */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#9CA3AF]">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>
              Serving <strong className="text-white font-semibold">50+ Direct High-Frequency Corridors</strong> & Pan-India Outstation Connections.
            </span>
          </div>
          <span className="text-[11px] font-mono text-[#E5A910]">
            Haibowal, Ludhiana Central Dispatch Desk · Tel: +91 91500 00642
          </span>
        </div>
      </div>
    </section>
  );
};
