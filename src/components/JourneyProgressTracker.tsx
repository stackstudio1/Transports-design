import React, { useState, useEffect } from 'react';
import { Navigation } from 'lucide-react';
import { PageId } from '../types/navigation';

interface Stage {
  id: string;
  number: string;
  label: string;
  name: string;
  page: PageId;
}

const JOURNEY_STAGES: Stage[] = [
  { id: 'arrive', number: '01', label: 'ARRIVE', name: 'Start & Book', page: 'home' },
  { id: 'choose', number: '02', label: 'CHOOSE', name: 'Services & Routes', page: 'services' },
  { id: 'book', number: '03', label: 'BOOK', name: 'Simple Process', page: 'services' },
  { id: 'ride', number: '04', label: 'RIDE', name: 'Fleet & Comfort', page: 'fleet' },
  { id: 'destination', number: '05', label: 'DESTINATION', name: 'Reviews & Arrival', page: 'about' },
];

interface JourneyProgressTrackerProps {
  onNavigate?: (page: PageId) => void;
}

export const JourneyProgressTracker: React.FC<JourneyProgressTrackerProps> = ({ onNavigate }) => {
  const [activeStage, setActiveStage] = useState<string>('arrive');
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
      setScrollProgress(progress);

      // Determine active section based on scroll position
      const stageElements = JOURNEY_STAGES.map((s) => {
        const el = document.getElementById(`stage-${s.id}`);
        return {
          id: s.id,
          top: el ? el.getBoundingClientRect().top : 99999,
        };
      });

      // Find the element currently closest to the top third of the viewport
      const current = stageElements.reduce((prev, curr) => {
        if (curr.top <= 250 && curr.top > -500) {
          return curr;
        }
        return prev;
      }, stageElements[0]);

      if (current) {
        setActiveStage(current.id);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToStage = (stage: Stage) => {
    const el = document.getElementById(`stage-${stage.id}`);
    if (el) {
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    } else if (onNavigate) {
      onNavigate(stage.page);
    }
  };

  return (
    <>
      {/* Top Floating Slim Progress Line */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-white/5 pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#E5A910] via-[#F5B41E] to-emerald-400 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Desktop Persistent Vertical Journey Indicator (Docked on Right Side - Compact & Restrained) */}
      <nav
        aria-label="Journey Progress Navigation"
        className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden 2xl:flex flex-col items-end select-none pointer-events-auto"
      >
        <div className="px-2.5 py-3 rounded-xl bg-[#0B0D12]/70 backdrop-blur-md border border-white/8 shadow-xl flex flex-col gap-2">
          <div className="text-[8px] font-mono uppercase tracking-widest text-[#9CA3AF]/70 px-1 pb-1 border-b border-white/8 flex items-center gap-1">
            <span className="w-1 h-1 rounded-full bg-[#E5A910] animate-pulse" />
            <span>ROUTE</span>
          </div>

          <div className="relative flex flex-col gap-1.5">
            {JOURNEY_STAGES.map((stage) => {
              const isActive = activeStage === stage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => scrollToStage(stage)}
                  className={`group flex items-center justify-end gap-2 text-right transition-all py-0.5 px-1 rounded ${
                    isActive ? 'text-[#E5A910]' : 'text-[#9CA3AF]/70 hover:text-white'
                  }`}
                  title={`${stage.number} ${stage.label} — ${stage.name}`}
                >
                  <span className="font-mono text-[9px] font-semibold tracking-wider leading-none">
                    {stage.label}
                  </span>

                  <div
                    className={`w-2 h-2 rounded-full transition-all flex items-center justify-center shrink-0 ${
                      isActive
                        ? 'bg-[#E5A910] ring-2 ring-[#E5A910]/30 scale-110'
                        : 'bg-white/20 group-hover:bg-white/40'
                    }`}
                  >
                    {isActive && <span className="w-0.5 h-0.5 rounded-full bg-[#0B0D12]" />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Dynamic Progress indicator */}
          <div className="pt-1 border-t border-white/8 text-[8px] font-mono text-center text-[#9CA3AF]/80">
            <span className="text-white font-bold">{Math.round(scrollProgress)}%</span>
          </div>
        </div>
      </nav>
    </>
  );
};
