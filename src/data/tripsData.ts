export interface TripRecord {
  id: string;
  customerName: string;
  customerPhone: string;
  from: string;
  to: string;
  tripType: 'One Way' | 'Round Trip';
  date: string;
  time: string;
  passengers: string;
  vehicleClass: string;
  vehicleModel: string;
  vehicleNumber: string;
  driverName: string;
  driverPhone: string;
  status: 'upcoming' | 'in_transit' | 'completed' | 'cancelled';
  fareAmount: number;
  tollCharges: number;
  taxes: number;
  totalPaid: number;
  paymentMethod: string;
  invoiceNumber: string;
  bookingTimestamp: string;
  completedDate?: string;
  specialInstructions?: string;
}

export const INITIAL_TRIPS: TripRecord[] = [
  {
    id: 'LD-9241',
    customerName: 'Amit Sharma',
    customerPhone: '+91 98765 12340',
    from: 'Model Town, Ludhiana',
    to: 'Indira Gandhi Int\'l Airport (T3), Delhi',
    tripType: 'One Way',
    date: '2026-10-04',
    time: '06:00 AM',
    passengers: '2 Passengers',
    vehicleClass: 'Executive Sedan',
    vehicleModel: 'Maruti Suzuki Dzire AC',
    vehicleNumber: 'PB 10 CQ 9421',
    driverName: 'Gurvinder Singh',
    driverPhone: '+91 91500 00642',
    status: 'in_transit',
    fareAmount: 3450,
    tollCharges: 450,
    taxes: 195,
    totalPaid: 4095,
    paymentMethod: 'UPI Online (Prepaid)',
    invoiceNumber: 'INV-2026-9241',
    bookingTimestamp: '2026-10-03 18:30',
    specialInstructions: 'Need direct Terminal 3 international departures drop-off.',
  },
  {
    id: 'LD-8815',
    customerName: 'Neha Verma',
    customerPhone: '+91 98140 88219',
    from: 'Haibowal, Ludhiana',
    to: 'Connaught Place, New Delhi',
    tripType: 'Round Trip',
    date: '2026-10-05',
    time: '09:30 AM',
    passengers: '3 Passengers',
    vehicleClass: 'Comfort SUV',
    vehicleModel: 'Maruti Ertiga ZXi Dual AC',
    vehicleNumber: 'PB 10 BX 3312',
    driverName: 'Harpreet Singh',
    driverPhone: '+91 62806 00642',
    status: 'upcoming',
    fareAmount: 6800,
    tollCharges: 900,
    taxes: 385,
    totalPaid: 8085,
    paymentMethod: 'Pay on Arrival / Drop',
    invoiceNumber: 'INV-2026-8815',
    bookingTimestamp: '2026-10-03 20:15',
    specialInstructions: 'Return scheduled for following evening at 7:00 PM.',
  },
  {
    id: 'LD-7104',
    customerName: 'Gurpreet Singh',
    customerPhone: '+91 98150 44210',
    from: 'Civil Lines, Ludhiana',
    to: 'Aerocity Hotel Zone, New Delhi',
    tripType: 'One Way',
    date: '2026-09-28',
    time: '05:30 AM',
    passengers: '2 Passengers',
    vehicleClass: 'Executive Sedan',
    vehicleModel: 'Hyundai Aura / Dzire AC',
    vehicleNumber: 'PB 10 DN 1108',
    driverName: 'Davinder Singh',
    driverPhone: '+91 91500 00642',
    status: 'completed',
    fareAmount: 3450,
    tollCharges: 450,
    taxes: 195,
    totalPaid: 4095,
    paymentMethod: 'Online NetBanking',
    invoiceNumber: 'INV-2026-7104',
    bookingTimestamp: '2026-09-27 14:00',
    completedDate: '2026-09-28 11:45 AM',
    specialInstructions: 'Luggage assistance required for international transit.',
  },
  {
    id: 'LD-6430',
    customerName: 'Rajinder Kumar',
    customerPhone: '+91 98880 77123',
    from: 'Focal Point Industrial Zone, Ludhiana',
    to: 'Gurugram CyberCity Phase 2',
    tripType: 'Round Trip',
    date: '2026-09-15',
    time: '04:30 AM',
    passengers: '4 Passengers',
    vehicleClass: 'Premium MPV',
    vehicleModel: 'Toyota Innova Crysta Touring AC',
    vehicleNumber: 'PB 10 EA 5509',
    driverName: 'Jaswant Singh',
    driverPhone: '+91 62806 00642',
    status: 'completed',
    fareAmount: 8500,
    tollCharges: 1100,
    taxes: 480,
    totalPaid: 10080,
    paymentMethod: 'Corporate Invoiced Account',
    invoiceNumber: 'INV-2026-6430',
    bookingTimestamp: '2026-09-14 11:20',
    completedDate: '2026-09-16 02:15 PM',
    specialInstructions: 'Corporate delegate meeting transfer with GST input invoice.',
  },
];
