import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { BookingModal } from './components/BookingModal';
import { TrackingDashboardModal } from './components/TrackingDashboardModal';
import { MyTripsModal } from './components/MyTripsModal';
import { TripRecord, INITIAL_TRIPS } from './data/tripsData';
import { PageId } from './types/navigation';

import { HomePage } from './pages/HomePage';
import { FleetPage } from './pages/FleetPage';
import { RoutesPage } from './pages/RoutesPage';
import { ServicesPage } from './pages/ServicesPage';
import { AirportPage } from './pages/AirportPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

function MainApp() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const [isMyTripsOpen, setIsMyTripsOpen] = useState(false);
  const [trackingBookingId, setTrackingBookingId] = useState('LD-9241');

  const getPageFromHash = (): PageId => {
    const rawHash = window.location.hash.replace('#', '').toLowerCase();
    const validPages: PageId[] = ['home', 'fleet', 'routes', 'services', 'airport', 'about', 'contact'];
    if (validPages.includes(rawHash as PageId)) {
      return rawHash as PageId;
    }
    // Backward compatibility for section hashes
    if (rawHash === 'stage-arrive') return 'home';
    if (rawHash === 'stage-ride') return 'fleet';
    if (rawHash === 'stage-choose' || rawHash === 'stage-book') return 'services';
    if (rawHash === 'airport-feature') return 'airport';
    if (rawHash === 'stage-destination') return 'about';
    return 'home';
  };

  const [currentPage, setCurrentPage] = useState<PageId>(getPageFromHash);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const [trips, setTrips] = useState<TripRecord[]>(() => {
    try {
      const saved = localStorage.getItem('ld_user_trips');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fallback
    }
    return INITIAL_TRIPS;
  });

  const handleAddTrip = (newTrip: TripRecord) => {
    setTrips((prev) => {
      const updated = [newTrip, ...prev];
      try {
        localStorage.setItem('ld_user_trips', JSON.stringify(updated));
      } catch {
        // ignore storage errors
      }
      return updated;
    });
  };

  const [modalInitialData, setModalInitialData] = useState<{
    from?: string;
    to?: string;
    tripType?: 'One Way' | 'Round Trip';
    date?: string;
    time?: string;
    passengers?: string;
    fleet?: string;
    promoCode?: string;
    discountPercent?: number;
  }>({});

  const handleSimulateCompleteTrip = () => {
    const targetIdx = trips.findIndex((t) => t.status === 'in_transit' || t.status === 'upcoming');
    if (targetIdx >= 0) {
      const updated = [...trips];
      updated[targetIdx] = {
        ...updated[targetIdx],
        status: 'completed',
        completedDate:
          new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) +
          ' ' +
          new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setTrips(updated);
      try {
        localStorage.setItem('ld_user_trips', JSON.stringify(updated));
      } catch {
        // ignore
      }
    } else {
      const simTrip: TripRecord = {
        id: `LD-${Math.floor(1000 + Math.random() * 9000)}`,
        customerName: 'Loyal Executive',
        customerPhone: '+91 91500 00642',
        from: 'Civil Lines, Ludhiana',
        to: 'Indira Gandhi Int\'l Airport (T3), Delhi',
        tripType: 'One Way',
        date: '2026-10-01',
        time: '06:30 AM',
        passengers: '2 Passengers',
        vehicleClass: 'Executive Sedan',
        vehicleModel: 'Maruti Suzuki Dzire AC',
        vehicleNumber: `PB 10 CQ ${Math.floor(1000 + Math.random() * 9000)}`,
        driverName: 'Gurvinder Singh',
        driverPhone: '+91 91500 00642',
        status: 'completed',
        fareAmount: 3450,
        tollCharges: 450,
        taxes: 195,
        totalPaid: 4095,
        paymentMethod: 'UPI Online (Prepaid)',
        invoiceNumber: `INV-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        bookingTimestamp: '2026-10-01 05:45',
        completedDate: '2026-10-01 11:30 AM',
      };
      handleAddTrip(simTrip);
    }
  };

  const handleOpenBooking = (data?: {
    from?: string;
    to?: string;
    tripType?: 'One Way' | 'Round Trip';
    date?: string;
    time?: string;
    passengers?: string;
    fleet?: string;
    promoCode?: string;
    discountPercent?: number;
  }) => {
    if (data) {
      setModalInitialData(data);
    } else {
      setModalInitialData({
        from: 'Ludhiana (Doorstep / City Center)',
        to: 'Delhi (IGI Airport / NCR)',
        tripType: 'One Way',
      });
    }
    setIsModalOpen(true);
  };

  const handleOpenTracking = (bookingId?: string) => {
    if (bookingId) {
      setTrackingBookingId(bookingId);
    }
    setIsTrackingOpen(true);
  };

  const handleSelectRoute = (from: string, to: string) => {
    setModalInitialData({
      from,
      to,
      tripType: 'One Way',
    });
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0B0D12] text-[#F3F4F6] flex flex-col font-sans selection:bg-[#E5A910] selection:text-black transition-colors duration-300">
      {/* Sticky Header with Navigation and Active Page Indicator */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenBooking={() => handleOpenBooking()}
        onOpenTracking={() => handleOpenTracking()}
        onOpenMyTrips={() => setIsMyTripsOpen(true)}
        tripsCount={trips.length}
      />

      {/* Distinct Dedicated Pages */}
      <main className="flex-1 relative z-10">
        {currentPage === 'home' && (
          <HomePage
            onOpenBooking={handleOpenBooking}
            onNavigate={handleNavigate}
            completedTripsCount={trips.filter((t) => t.status === 'completed').length}
            onApplyPromoCode={(code, discount) => {
              setModalInitialData((prev) => ({
                ...prev,
                promoCode: code,
                discountPercent: discount,
              }));
              setIsModalOpen(true);
            }}
            onSimulateCompleteTrip={handleSimulateCompleteTrip}
          />
        )}

        {currentPage === 'fleet' && (
          <FleetPage
            onOpenBooking={handleOpenBooking}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'routes' && (
          <RoutesPage
            onOpenBooking={handleOpenBooking}
            onNavigate={handleNavigate}
            onSelectRoute={handleSelectRoute}
          />
        )}

        {currentPage === 'services' && (
          <ServicesPage
            onOpenBooking={handleOpenBooking}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'airport' && (
          <AirportPage
            onOpenBooking={handleOpenBooking}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            onOpenBooking={handleOpenBooking}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            onOpenBooking={handleOpenBooking}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      {/* Sophisticated Dark Footer with Page Navigators */}
      <Footer onNavigate={handleNavigate} />

      {/* Mobile Sticky Quick Booking Bar */}
      <MobileStickyBar onOpenBooking={() => handleOpenBooking()} />

      {/* Interactive Reservation Confirmation Modal */}
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onOpenTracking={(id) => handleOpenTracking(id)}
        onOpenMyTrips={() => setIsMyTripsOpen(true)}
        onBookingConfirmed={handleAddTrip}
        initialData={modalInitialData}
      />

      {/* Real-time Ride Tracking & Driver Status Dashboard */}
      <TrackingDashboardModal
        isOpen={isTrackingOpen}
        onClose={() => setIsTrackingOpen(false)}
        initialBookingId={trackingBookingId}
      />

      {/* My Trips Ledger & PDF Invoicing Modal */}
      <MyTripsModal
        isOpen={isMyTripsOpen}
        onClose={() => setIsMyTripsOpen(false)}
        trips={trips}
        onOpenBooking={(prefill) => handleOpenBooking(prefill)}
        onOpenTracking={(bookingId) => handleOpenTracking(bookingId)}
        onSimulateCompleteTrip={handleSimulateCompleteTrip}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MainApp />
    </ThemeProvider>
  );
}
