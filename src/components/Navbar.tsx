import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, Menu, X, ArrowUpRight, Sun, Moon, Navigation, Clock, Plane } from 'lucide-react';
import { CONTACT_INFO } from '../data/taxiData';
import { useTheme } from '../context/ThemeContext';
import { SegmentedNumberDisplay } from './SegmentedNumberDisplay';
import { PageId } from '../types/navigation';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenBooking: () => void;
  onOpenTracking: () => void;
  onOpenMyTrips?: () => void;
  tripsCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenBooking,
  onOpenTracking,
  onOpenMyTrips,
  tripsCount = 0,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string; id: PageId; href: string }[] = [
    { label: 'Home', id: 'home', href: '#home' },
    { label: 'Fleet', id: 'fleet', href: '#fleet' },
    { label: 'Routes', id: 'routes', href: '#routes' },
    { label: 'Services', id: 'services', href: '#services' },
    { label: 'Airport', id: 'airport', href: '#airport' },
    { label: 'About', id: 'about', href: '#about' },
    { label: 'Contact', id: 'contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0B0D12]/92 backdrop-blur-md border-b border-white/10 py-3 shadow-xl'
            : 'bg-[#0B0D12]/60 backdrop-blur-sm py-4 border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo with Ekta Tour & Travels Badge */}
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2.5 text-left group shrink-0 mr-4 cursor-pointer"
              title="Ekta Tour & Travels"
            >
              <img
                src={`${import.meta.env.BASE_URL}assets/images/logo.svg`}
                alt="Ekta Tour & Travels"
                className="w-8 h-8 sm:w-9 sm:h-9 object-contain drop-shadow-[0_0_12px_rgba(0,210,255,0.7)] group-hover:scale-105 transition-transform"
              />
              <span className="font-heading font-extrabold text-xs sm:text-sm uppercase tracking-wider text-white group-hover:text-[#38BDF8] transition-colors whitespace-nowrap hidden xs:inline-block">
                EKTA <span className="text-[#38BDF8]">TRAVELS</span>
              </span>
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center gap-5 text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
              {navLinks.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className={`transition-colors py-1 relative group uppercase ${
                      isActive ? 'text-[#E5A910] font-bold' : 'hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`absolute bottom-0 left-0 h-[2px] bg-[#E5A910] transition-all duration-200 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            {/* Desktop Actions - Shifted to the right */}
            <div className="hidden sm:flex items-center justify-end gap-3 ml-auto">
              {/* Dispatch Hotline Quick Contact - Combined Unified Pill */}
              <a
                href={`tel:${CONTACT_INFO.primaryPhoneRaw}`}
                className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-[#181C26] hover:bg-[#202533] border border-white/10 hover:border-[#E5A910]/40 rounded-xl text-xs font-semibold text-white transition-all shadow-sm group active:scale-[0.98]"
                title="24/7 Haibowal Dispatch Desk · Call +91 91500 00642"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <Phone className="w-3.5 h-3.5 text-[#E5A910] group-hover:scale-110 transition-transform" />
                <span className="font-mono tabular-numbers text-xs font-bold text-white group-hover:text-[#E5A910] transition-colors">
                  +91 91500 00642
                </span>
              </a>

              {/* Track Active Ride Action */}
              <button
                type="button"
                onClick={onOpenTracking}
                className="btn-3d-dark flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white/90 rounded-lg whitespace-nowrap"
                title="Track Active Ride Telemetry & Driver"
              >
                <Navigation className="w-3.5 h-3.5 text-[#E5A910]" />
                <span>Track Ride</span>
              </button>

              {/* My Trips Ledger */}
              {onOpenMyTrips && (
                <button
                  type="button"
                  onClick={onOpenMyTrips}
                  className="btn-3d-dark flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white/90 rounded-lg whitespace-nowrap"
                  title="View Past Journeys, Invoices & Loyalty"
                >
                  <Clock className="w-3.5 h-3.5 text-[#E5A910]" />
                  <span>My Trips</span>
                  {tripsCount > 0 && (
                    <span className="ml-1 px-1.5 py-0.2 text-[10px] font-mono font-bold bg-[#E5A910] text-[#0B0D12] rounded">
                      {tripsCount}
                    </span>
                  )}
                </button>
              )}

              {/* WhatsApp Quick Chat */}
              <a
                href={`https://wa.me/919150000642?text=${encodeURIComponent('Hello, I would like to book a taxi from Ludhiana to Delhi.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d-green p-2 rounded-lg text-white"
                aria-label="WhatsApp Dispatch"
                title="Instant WhatsApp Dispatch"
              >
                <MessageSquare className="w-4 h-4" />
              </a>

              {/* Primary Booking CTA */}
              <button
                onClick={onOpenBooking}
                className="btn-3d-gold inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2 text-xs font-extrabold uppercase tracking-wider rounded-lg whitespace-nowrap group"
              >
                <span>BOOK A RIDE</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>

            {/* Mobile Header Actions (Anchored to the right of the mobile screen) */}
            <div className="flex sm:hidden items-center gap-2 ml-auto">
              <a
                href={`tel:${CONTACT_INFO.primaryPhoneRaw}`}
                className="btn-3d-dark p-2 text-[#E5A910] rounded-lg"
                aria-label="Call Dispatch"
              >
                <Phone className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenBooking}
                className="btn-3d-gold px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider rounded-lg"
              >
                BOOK
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="btn-3d-dark p-2 text-white rounded-lg"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-black/80 backdrop-blur-md animate-fadeIn"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="absolute right-0 top-0 bottom-0 w-4/5 max-w-sm bg-[#12151D] p-6 shadow-2xl flex flex-col justify-between border-l border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded bg-[#E5A910] text-[#0B0D12] flex items-center justify-center font-bold text-xs">
                    LD
                  </div>
                  <span className="font-heading text-sm font-bold text-white uppercase tracking-tight">
                    Ludhiana to Delhi Taxi
                  </span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 text-[#9CA3AF] hover:text-white rounded-lg hover:bg-white/10"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Navigation List */}
              <div className="py-5 flex flex-col gap-2">
                {navLinks.map((item) => {
                  const isActive = currentPage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onNavigate(item.id);
                      }}
                      className={`text-sm py-2 px-3 rounded-xl transition-colors flex items-center justify-between text-left ${
                        isActive
                          ? 'bg-[#E5A910]/15 text-[#E5A910] font-bold border border-[#E5A910]/30'
                          : 'text-white/90 hover:text-[#E5A910] hover:bg-white/5'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#9CA3AF]" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile Actions Drawer Footer */}
            <div className="space-y-2.5 pt-5 border-t border-white/10">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3 bg-[#E5A910] hover:bg-[#F5B41E] text-[#0B0D12] text-xs font-extrabold uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 shadow-md"
              >
                <span>BOOK A TAXI NOW</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTracking();
                }}
                className="w-full py-2.5 bg-white/5 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 border border-white/10 hover:bg-white/10 transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-[#E5A910]" />
                <span>Track Active Ride Status</span>
              </button>

              {onOpenMyTrips && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenMyTrips();
                  }}
                  className="w-full py-2.5 bg-white/5 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <Clock className="w-3.5 h-3.5 text-[#E5A910]" />
                  <span>My Trips & PDF Receipts ({tripsCount})</span>
                </button>
              )}

              <a
                href={`tel:${CONTACT_INFO.primaryPhoneRaw}`}
                className="w-full py-2.5 bg-white/5 text-white text-xs font-medium rounded-xl flex items-center justify-center gap-2 border border-white/10 hover:bg-white/10 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#E5A910]" />
                <span>Call {CONTACT_INFO.primaryPhone}</span>
              </a>

              <a
                href={`https://wa.me/919150000642?text=${encodeURIComponent('Hello, I want to book a taxi from Ludhiana to Delhi.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 bg-[#25D366] text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-sm"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp Instant Dispatch</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
