import React, { useState } from 'react';
import { FAQ_LIST, FAQItem } from '../data/taxiData';
import { Plus, Minus, HelpCircle, Phone, ArrowUpRight } from 'lucide-react';
import { CONTACT_INFO } from '../data/taxiData';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="py-20 lg:py-28 bg-[#0B0D12] text-white border-b border-white/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-3 text-xs font-mono font-bold tracking-widest text-[#E5A910] uppercase">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>CLEAR ANSWERS</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white">
            Frequently Asked <span className="text-[#E5A910]">Questions.</span>
          </h2>
          <p className="text-sm text-[#9CA3AF] mt-3">
            Factual guidelines on routes, airport transfers, tariffs, and booking confirmation.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {FAQ_LIST.map((faq: FAQItem, idx: number) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`border rounded-2xl transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-[#12151D] border-[#E5A910]/40 shadow-lg'
                    : 'bg-[#0E1118] border-white/10 hover:border-white/20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="font-heading text-base sm:text-lg font-bold text-white tracking-tight">
                    {faq.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-[#E5A910] text-[#0B0D12]'
                        : 'bg-[#181C26] text-[#9CA3AF] group-hover:text-white'
                    }`}
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm text-[#D1D5DB] leading-relaxed border-t border-white/5 animate-fadeIn">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions banner */}
        <div className="mt-10 p-6 rounded-2xl bg-[#12151D] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="font-heading text-base font-bold text-white uppercase">
              Still have a specific question about your journey?
            </h4>
            <p className="text-xs text-[#9CA3AF] mt-0.5">
              Speak directly with our 24/7 Haibowal central dispatch desk for instant custom quotes.
            </p>
          </div>
          <a
            href={`tel:${CONTACT_INFO.primaryPhoneRaw}`}
            className="btn-3d-gold inline-flex items-center gap-2 px-6 py-3 text-xs font-extrabold uppercase tracking-wider rounded-xl shrink-0"
            title={`Call ${CONTACT_INFO.primaryPhone}`}
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call {CONTACT_INFO.primaryPhone}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
