export interface TrackedBooking {
  bookingId: string;
  customerName: string;
  customerPhone: string;
  from: string;
  to: string;
  tripType: 'One Way' | 'Round Trip';
  travelDate: string;
  travelTime: string;
  passengers: string;
  vehicleClass: string;
  vehicleModel: string;
  vehicleNumber: string;
  driverName: string;
  driverPhone: string;
  driverRating: string;
  driverExperience: string;
  currentStatus: 'driver_assigned' | 'en_route_pickup' | 'on_highway' | 'approaching_destination' | 'completed';
  statusTitle: string;
  statusDescription: string;
  eta: string;
  distanceCoveredKm: number;
  totalDistanceKm: number;
  currentLocationName: string;
  lastUpdated: string;
  highwayRoute: string;
}

export const MOCK_BOOKINGS: Record<string, TrackedBooking> = {
  'LD-9241': {
    bookingId: 'LD-9241',
    customerName: 'Amit Sharma',
    customerPhone: '+91 98765 12340',
    from: 'Model Town, Ludhiana',
    to: 'Indira Gandhi Int\'l Airport (T3), Delhi',
    tripType: 'One Way',
    travelDate: 'Today',
    travelTime: '06:00 AM',
    passengers: '2 Passengers',
    vehicleClass: 'Executive Sedan',
    vehicleModel: 'Maruti Suzuki Dzire AC',
    vehicleNumber: 'PB 10 CQ 9421',
    driverName: 'Gurvinder Singh',
    driverPhone: '+91 91500 00642',
    driverRating: '4.95',
    driverExperience: '9 Years on GT Road Corridor',
    currentStatus: 'on_highway',
    statusTitle: 'Cruising on NH 44 Highway',
    statusDescription: 'Vehicle passed Kurukshetra; cruising smoothly along Karnal bypass.',
    eta: '2 hrs 15 mins to Terminal 3',
    distanceCoveredKm: 185,
    totalDistanceKm: 315,
    currentLocationName: 'Karnal Midway Oasis, Haryana',
    lastUpdated: 'Live GPS Ping 1 min ago',
    highwayRoute: 'NH 44 Grand Trunk Road Express',
  },
  'LD-8815': {
    bookingId: 'LD-8815',
    customerName: 'Neha Verma',
    customerPhone: '+91 98140 88219',
    from: 'Haibowal, Ludhiana',
    to: 'Connaught Place, New Delhi',
    tripType: 'Round Trip',
    travelDate: 'Today',
    travelTime: '09:30 AM',
    passengers: '3 Passengers',
    vehicleClass: 'Comfort SUV',
    vehicleModel: 'Maruti Ertiga ZXi Dual AC',
    vehicleNumber: 'PB 10 BX 3312',
    driverName: 'Harpreet Singh',
    driverPhone: '+91 62806 00642',
    driverRating: '4.92',
    driverExperience: '7 Years Outstation Specialist',
    currentStatus: 'en_route_pickup',
    statusTitle: 'Driver En Route to Doorstep',
    statusDescription: 'Chauffeur is navigating through Ludhiana city approach.',
    eta: 'Arriving in 12 mins at your pickup address',
    distanceCoveredKm: 8,
    totalDistanceKm: 315,
    currentLocationName: 'Ferozepur Road approach, Ludhiana',
    lastUpdated: 'Live GPS Ping just now',
    highwayRoute: 'NH 44 Corridor via Ambala',
  },
};

export const STATUS_STAGES = [
  {
    key: 'driver_assigned',
    label: 'Driver Assigned',
    desc: 'Chauffeur and commercial vehicle dispatched from Ludhiana hub.',
    defaultEta: 'Pickup vehicle preparing',
    distanceKm: 0,
    location: 'Ludhiana Dispatch Station',
  },
  {
    key: 'en_route_pickup',
    label: 'En Route to Pickup',
    desc: 'Chauffeur arriving at your residence/hotel in Ludhiana.',
    defaultEta: 'Arriving in ~15 minutes',
    distanceKm: 12,
    location: 'Ludhiana City Corridor',
  },
  {
    key: 'on_highway',
    label: 'On Highway NH 44',
    desc: 'Smooth highway journey in progress past Punjab & Haryana.',
    defaultEta: '~2 hours remaining',
    distanceKm: 185,
    location: 'Karnal / Kurukshetra Midway, NH 44',
  },
  {
    key: 'approaching_destination',
    label: 'Approaching Delhi NCR',
    desc: 'Crossing Delhi border ring road toward your terminal or drop point.',
    defaultEta: '~25 minutes remaining',
    distanceKm: 290,
    location: 'Mukarba Chowk / Delhi Border',
  },
  {
    key: 'completed',
    label: 'Trip Completed',
    desc: 'Safely arrived at destination. Zero pending luggage.',
    defaultEta: 'Arrived safely',
    distanceKm: 315,
    location: 'Destination Drop-Off',
  },
] as const;
