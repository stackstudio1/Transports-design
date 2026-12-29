import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/taxiData';
import { Star, ChevronLeft, ChevronRight, Quote, CheckCircle2 } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  const [featuredIndex, setFeaturedIndex] = useState(0);

  const prevReview = () => {
    setFeaturedIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setFeaturedIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const featured = TESTIMONIALS[featuredIndex];
  const supporting = TESTIMONIALS.filter((_, idx) => idx !== featuredIndex).slice(0, 2);

  return (
    <section id="stage-destination" className="py-20 lg:py-28 bg-[#0E1118] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#E5A910] uppercase">
              <Star className="w-3.5 h-3.5 fill-[#E5A910]" />
              <span>STAGE 05 · DESTINATION · PASSENGER VOICES</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white">
              Words From <span className="text-[#E5A910]">The Road.</span>
            </h2>
          </div>

          {/* Carousel Buttons */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-[#9CA3AF]">
              0{featuredIndex + 1} / 0{TESTIMONIALS.length}
            </span>
            <button
              onClick={prevReview}
              className="p-2.5 bg-[#181C26] hover:bg-[#E5A910] hover:text-[#0B0D12] text-white border border-white/10 rounded-xl transition-colors"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextReview}
              className="p-2.5 bg-[#181C26] hover:bg-[#E5A910] hover:text-[#0B0D12] text-white border border-white/10 rounded-xl transition-colors"
              aria-label="Next review"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Large Featured Review */}
        <div className="bg-[#12151D] border border-white/10 rounded-2xl p-7 sm:p-10 lg:p-12 mb-6 shadow-xl relative overflow-hidden">
          <Quote className="w-16 h-16 text-[#E5A910]/10 absolute top-6 right-6 pointer-events-none" />

          <div className="max-w-4xl space-y-6">
            {/* Star Rating */}
            <div className="flex items-center gap-1">
              {[...Array(featured.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-[#E5A910] fill-[#E5A910]" />
              ))}
              <span className="ml-2 text-xs font-mono font-semibold text-white/80">
                5.0 Verified Chauffeur Rating
              </span>
            </div>

            {/* Featured Quote Text */}
            <p className="font-heading text-xl sm:text-2xl lg:text-3xl font-bold uppercase tracking-tight text-white leading-snug">
              "{featured.quote}"
            </p>

            {/* Author Meta */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#1A1E29] border border-white/10 flex items-center justify-center font-bold text-sm text-[#E5A910]">
                  {featured.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-1.5 font-heading text-sm font-bold uppercase text-white">
                    <span>{featured.name}</span>
                    <span title="Verified Passenger">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    </span>
                  </div>
                  <span className="text-[#9CA3AF] text-[11px]">{featured.role}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[#9CA3AF] font-mono text-[11px]">
                <span className="px-2 py-0.5 bg-white/5 rounded border border-white/10 text-white">
                  {featured.route}
                </span>
                <span>·</span>
                <span>{featured.date}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Smaller Supporting Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {supporting.map((review) => (
            <div
              key={review.name}
              className="bg-[#12151D] border border-white/10 rounded-2xl p-6 flex flex-col justify-between hover:border-white/20 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-[#E5A910] fill-[#E5A910]" />
                    ))}
                  </div>
                  <span className="text-[10px] font-mono text-[#E5A910] bg-[#E5A910]/10 px-2 py-0.5 rounded">
                    {review.route}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-white/90 leading-relaxed italic">
                  "{review.quote}"
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between text-xs text-[#9CA3AF]">
                <span className="font-bold text-white uppercase text-[11px]">
                  {review.name}
                </span>
                <span className="text-[10px] font-mono">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
