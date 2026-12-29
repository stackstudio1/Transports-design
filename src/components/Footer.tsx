import React from 'react';
import { CONTACT_INFO } from '../data/taxiData';
import { Phone, Mail, MapPin, ArrowUp, ShieldCheck, MessageSquare, ArrowUpRight } from 'lucide-react';
import { PageId } from '../types/navigation';

interface FooterProps {
  onNavigate?: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateTo = (page: PageId) => {
    if (onNavigate) {
      onNavigate(page);
    } else {
      window.location.hash = page;
    }
  };

  const services: { label: string; page: PageId }[] = [
    { label: 'One-Way Intercity Taxi', page: 'services' },
    { label: 'Round-Trip Outstation Tour', page: 'services' },
    { label: 'Delhi IGI Airport (T1/T2/T3) Drop', page: 'airport' },
    { label: 'Corporate Executive Travel', page: 'services' },
    { label: 'Railway Station & Hotel Pickup', page: 'services' },
  ];

  const popularRoutes: { label: string; page: PageId }[] = [
    { label: 'Ludhiana ⇄ Delhi NCR Express', page: 'routes' },
    { label: 'Ludhiana ⇄ Chandigarh Tricity', page: 'routes' },
    { label: 'Ludhiana ⇄ Amritsar Golden Temple', page: 'routes' },
    { label: 'Ludhiana ⇄ Gurugram CyberCity', page: 'routes' },
    { label: 'Ludhiana ⇄ Himachal Getaways', page: 'routes' },
  ];

  const companyLinks: { label: string; page: PageId }[] = [
    { label: 'About the Service', page: 'about' },
    { label: 'Our Fleet Showcase', page: 'fleet' },
    { label: 'How Reservation Works', page: 'services' },
    { label: 'Customer Reviews & Heritage', page: 'about' },
    { label: 'Dispatch & Contact Help', page: 'contact' },
  ];

  return (
    <footer className="bg-[#06080B] relative z-10 text-white border-t border-white/10 pt-16 pb-28 lg:pb-16 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 border-b border-white/10">
          {/* Brand & Narrative */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={`${import.meta.env.BASE_URL}assets/images/logo.svg`}
                alt="Ekta Tour & Travels"
                className="w-10 h-10 object-contain drop-shadow-[0_0_12px_rgba(0,210,255,0.6)]"
              />
              <span className="font-heading text-lg font-extrabold uppercase tracking-tight text-white">
                EKTA <span className="text-[#38BDF8]">TOUR &amp; TRAVELS</span>
              </span>
            </div>

            <p className="text-xs text-[#9CA3AF] leading-relaxed">
              Premier intercity highway chauffeur service connecting Ludhiana with Delhi NCR, Indira Gandhi International Airport, and major destinations across North India. Licensed commercial vehicles with fixed transparent tariffs.
            </p>

            <div className="flex items-center gap-2 text-xs text-white/80 pt-1">
              <ShieldCheck className="w-4 h-4 text-[#E5A910] shrink-0" />
              <span>Commercial All-India Tourist Permit (AITP)</span>
            </div>
          </div>

          {/* Navigation Column 1: SERVICES */}
          <div className="lg:col-span-2 space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#E5A910] block">
              SERVICES
            </span>
            <ul className="space-y-2 text-xs text-[#9CA3AF]">
              {services.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => navigateTo(item.page)}
                    className="hover:text-white hover:text-[#E5A910] transition-colors text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Column 2: ROUTES */}
          <div className="lg:col-span-2 space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#E5A910] block">
              ROUTES
            </span>
            <ul className="space-y-2 text-xs text-[#9CA3AF]">
              {popularRoutes.map((route) => (
                <li key={route.label}>
                  <button
                    type="button"
                    onClick={() => navigateTo(route.page)}
                    className="hover:text-white hover:text-[#E5A910] transition-colors text-left"
                  >
                    {route.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Column 3: COMPANY */}
          <div className="lg:col-span-2 space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#E5A910] block">
              COMPANY
            </span>
            <ul className="space-y-2 text-xs text-[#9CA3AF]">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => navigateTo(link.page)}
                    className="hover:text-white hover:text-[#E5A910] transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Column 4: CONTACT */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#E5A910] block">
              CONTACT & DISPATCH
            </span>
            <div className="space-y-2.5 text-xs text-[#9CA3AF]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E5A910] shrink-0 mt-0.5" />
                <span className="text-white/90">{CONTACT_INFO.address}, {CONTACT_INFO.city}, {CONTACT_INFO.state}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E5A910] shrink-0" />
                <div className="flex flex-col">
                  <a href={`tel:${CONTACT_INFO.primaryPhoneRaw}`} className="text-white hover:text-[#E5A910] font-mono font-semibold">
                    {CONTACT_INFO.primaryPhone} (24/7)
                  </a>
                  <a href={`tel:${CONTACT_INFO.secondaryPhoneRaw}`} className="text-white/70 hover:text-white font-mono text-[11px]">
                    {CONTACT_INFO.secondaryPhone} (Inquiries)
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-[#25D366] shrink-0" />
                <a
                  href={`https://wa.me/919150000642?text=${encodeURIComponent('Hello Ludhiana Delhi Taxi, I would like to book a ride.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#25D366] hover:underline font-mono"
                >
                  WhatsApp: +91 91500 00642
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#E5A910] shrink-0" />
                <a href={`mailto:${CONTACT_INFO.email}`} className="text-white/80 hover:text-white">
                  {CONTACT_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9CA3AF]">
          <div className="flex flex-wrap items-center gap-4">
            <span>© {new Date().getFullYear()} {CONTACT_INFO.brandName} Intercity Taxi Services.</span>
            <span className="text-white/20">·</span>
            <a href="#about" className="hover:text-white transition-colors">Privacy Policy</a>
            <span className="text-white/20">·</span>
            <a href="#about" className="hover:text-white transition-colors">Terms & Conditions</a>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-[#9CA3AF] hidden md:inline">Fixed Tariff Guarantee · Zero Return Surcharge</span>
            <button
              onClick={scrollToTop}
              className="p-2 bg-[#12151D] hover:bg-[#E5A910] hover:text-[#0B0D12] text-white border border-white/10 rounded-lg transition-colors"
              aria-label="Back to top"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
