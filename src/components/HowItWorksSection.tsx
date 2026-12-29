import React from 'react';
import { MapPin, Navigation, CheckCircle2, Car, ArrowRight, ShieldCheck, PhoneCall, CalendarCheck } from 'lucide-react';

interface HowItWorksSectionProps {
  onOpenBooking: () => void;
}

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({ onOpenBooking }) => {
  const steps = [
    {
      step: "STEP 01",
      number: "01",
      title: "Choose Pickup.",
      description: "Specify your doorstep address in Ludhiana—Model Town, Civil Lines, Haibowal, or industrial zones. Select your preferred departure date and time.",
      icon: MapPin,
    },
    {
      step: "STEP 02",
      number: "02",
      title: "Choose Destination.",
      description: "Select your arrival point—Delhi IGI Airport (T1, T2, T3), New Delhi Railway Station, NCR business hubs, or regional outstation routes.",
      icon: Navigation,
    },
    {
      step: "STEP 03",
      number: "03",
      title: "Confirm Your Ride.",
      description: "Receive a guaranteed fixed fare with zero advance deposit. Driver and vehicle details are dispatched instantly to your phone and WhatsApp.",
      icon: CheckCircle2,
    },
    {
      step: "STEP 04",
      number: "04",
      title: "Enjoy The Journey.",
      description: "Your verified highway chauffeur arrives 15 minutes early. Sit back in a sanitized, climate-controlled cabin with full Fastag clearance.",
      icon: Car,
    },
  ];

  return (
    <section id="stage-book" className="py-20 lg:py-28 bg-[#0B0D12] text-white border-b border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#E5A910] uppercase">
              <span className="w-2 h-2 rounded-full bg-[#E5A910]" />
              <span>STAGE 03 · BOOK</span>
            </div>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-white leading-[1.05]">
              ONE RIDE. <br />
              <span className="text-[#E5A910]">ZERO HASSLE.</span>
            </h2>
          </div>

          <div className="max-w-md space-y-2">
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              No complicated apps or surge pricing surprises. The simplest possible reservation pathway backed by 24/7 human dispatch.
            </p>
            <span className="text-xs text-[#E5A910] font-mono flex items-center gap-1.5 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Zero Advance Payment · Pay On Safe Drop</span>
            </span>
          </div>
        </div>

        {/* 4-Step Pathway with Connecting Animated Highway Line */}
        <div className="relative">
          {/* Desktop Connecting Highway Path Line */}
          <div className="hidden xl:block absolute top-10 left-[10%] right-[10%] h-[2px] bg-white/10 -z-0">
            <div className="h-full bg-gradient-to-r from-[#E5A910] via-[#E5A910] to-emerald-400 w-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 relative z-10">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="bg-[#12151D] border border-white/10 rounded-2xl p-6 sm:p-7 flex flex-col justify-between hover:border-[#E5A910]/40 transition-all group shadow-lg"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-xl bg-[#1A1E29] border border-white/10 group-hover:border-[#E5A910] group-hover:bg-[#E5A910] transition-colors flex items-center justify-center text-[#E5A910] group-hover:text-[#0B0D12] shadow-md">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-heading text-xs font-mono font-bold uppercase text-[#E5A910] tracking-wider px-2 py-0.5 rounded bg-white/5 border border-white/10">
                        {step.step}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-heading text-lg sm:text-xl font-extrabold uppercase tracking-tight text-white group-hover:text-[#E5A910] transition-colors">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-xs text-[#9CA3AF] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-5 mt-4 border-t border-white/5 flex items-center justify-between text-xs text-[#9CA3AF]">
                    <span className="font-mono text-[11px] text-white/60">NH 44 Ready</span>
                    <span className="text-[#E5A910] font-mono text-[11px] font-bold">0{step.number} / 04</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Prompt with 3D Depth & Press Effect */}
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={onOpenBooking}
            className="btn-3d-gold inline-flex items-center gap-2 px-9 py-4 text-xs font-extrabold uppercase tracking-wider rounded-xl group"
          >
            <span>START YOUR RESERVATION NOW</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};
