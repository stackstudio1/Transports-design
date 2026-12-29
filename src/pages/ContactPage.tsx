import React from 'react';
import { ContactSection } from '../components/ContactSection';
import { FaqSection } from '../components/FaqSection';
import { PageId } from '../types/navigation';
import { MapPin, Phone, MessageSquare, Mail, Clock, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { CONTACT_INFO } from '../data/taxiData';

interface ContactPageProps {
  onOpenBooking: (prefill?: any) => void;
  onNavigate: (page: PageId) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onOpenBooking, onNavigate }) => {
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
                <span className="font-bold">Contact & Dispatch</span>
              </div>
              <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-white">
                24/7 <span className="text-[#E5A910]">Dispatch Desk</span>
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#9CA3AF] max-w-2xl leading-relaxed">
                Connect directly with our 24/7 coordination team in Haibowal, Ludhiana. Instant custom quotes, flight tracking updates, and outstation inquiries.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={`https://wa.me/919150000642?text=${encodeURIComponent('Hello, I need assistance with a taxi ride.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d-green px-6 py-3.5 text-xs font-bold uppercase tracking-wider rounded-xl inline-flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Contact Section with Segmented Phone Windows */}
      <ContactSection />

      {/* Comprehensive FAQ Section */}
      <FaqSection />
    </div>
  );
};
