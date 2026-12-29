import React from 'react';
import { AboutSection } from '../components/AboutSection';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';
import { CinematicBreakSection } from '../components/CinematicBreakSection';
import { ReviewsSection } from '../components/ReviewsSection';
import { PageId } from '../types/navigation';
import { ShieldCheck, Award, Users, Clock, ArrowUpRight } from 'lucide-react';
import { CONTACT_INFO } from '../data/taxiData';

interface AboutPageProps {
  onOpenBooking: (prefill?: any) => void;
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenBooking, onNavigate }) => {
  return (
    <div className="pt-24 lg:pt-28 bg-[#0B0D12] text-white min-h-screen">
      {/* Header Banner */}
      <div className="bg-[#090B10] border-b border-white/10 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#E5A910] uppercase mb-2">
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:underline text-[#9CA3AF]"
                >
                  Home
                </button>
                <span>/</span>
                <span className="font-bold">About & Trust</span>
              </div>
              <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-white">
                About <span className="text-[#E5A910]">Our Heritage</span>
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#9CA3AF] max-w-2xl leading-relaxed">
                Operating out of Haibowal, Ludhiana for over a decade. We are Punjab’s trusted intercity highway transit partner, renowned for punctuality, commercial safety compliance, and transparent pricing.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="btn-3d-gold px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider rounded-xl inline-flex items-center gap-2 shrink-0"
            >
              <span>Book Your Chauffeur</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Heritage & Company Overview */}
      <AboutSection />

      {/* Why Choose Us Editorial Comparison */}
      <WhyChooseUsSection />

      {/* Cinematic Journey Experience */}
      <CinematicBreakSection />

      {/* Customer Reviews & Testimonials Carousel */}
      <ReviewsSection />
    </div>
  );
};
