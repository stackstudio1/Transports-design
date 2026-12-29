/**
 * Centralized business data configuration for Ludhiana to Delhi Taxi Services.
 * All details can be effortlessly updated here without modifying UI components.
 */

export interface ContactInfo {
  brandName: string;
  brandSub: string;
  primaryPhone: string;
  primaryPhoneRaw: string;
  secondaryPhone: string;
  secondaryPhoneRaw: string;
  whatsappNumber: string;
  email: string;
  address: string;
  city: string;
  state: string;
  country: string;
  operatingHours: string;
}

export const CONTACT_INFO: ContactInfo = {
  brandName: "EKTA TOUR & TRAVELS",
  brandSub: "LUDHIANA TO DELHI TAXI SERVICES",
  primaryPhone: "+91-9150000642",
  primaryPhoneRaw: "+919150000642",
  secondaryPhone: "+91-6280600642",
  secondaryPhoneRaw: "+916280600642",
  whatsappNumber: "+919150000642",
  email: "infohkcabs@gmail.com",
  address: "Haibowal, Ludhiana, Punjab",
  city: "Ludhiana",
  state: "Punjab",
  country: "India",
  operatingHours: "24/7 Available Round The Clock",
};

export interface TrustStat {
  value: string;
  label: string;
  description: string;
  isCityStat?: boolean;
}

export const TRUST_STATS: TrustStat[] = [
  {
    value: "10+",
    label: "YEARS IN SERVICE",
    description: "A decade of dependable, chauffeured intercity highway mobility.",
  },
  {
    value: "5000+",
    label: "HAPPY CUSTOMERS",
    description: "Families, corporate travelers, and airport passengers transported safely.",
  },
  {
    value: "24/7",
    label: "DEDICATED SUPPORT",
    description: "Always reachable dispatch team for emergency and midnight travel.",
  },
  {
    // Note: The website has both 50+ and 500+ mentions.
    // Configured with toggleable display and transparent explanation.
    value: "500+",
    label: "CITIES COVERED",
    description: "Direct transit corridors and pan-India outstation network coverage.",
    isCityStat: true,
  },
];

export interface RouteCheckpoint {
  id: string;
  name: string;
  region: string;
  distanceKm: number;
  highlight: string;
}

export const ROUTE_DATA = {
  origin: "Ludhiana",
  originState: "Punjab",
  destination: "Delhi",
  destinationState: "Delhi NCR",
  distanceEstimated: "~315 km",
  timeEstimated: "~5.5 – 6.5 Hours",
  highway: "NH 44 (Grand Trunk Road Corridor)",
  routeCheckpoints: [
    {
      id: "ludhiana",
      name: "Ludhiana",
      region: "Punjab",
      distanceKm: 0,
      highlight: "Doorstep pickup across Ludhiana city, Civil Lines, Model Town, Haibowal, and industrial zones.",
    },
    {
      id: "khanna",
      name: "Khanna / Sirhind",
      region: "Punjab",
      distanceKm: 58,
      highlight: "Smooth GT corridor transit past Punjab's historic grain and trade centres.",
    },
    {
      id: "ambala",
      name: "Ambala Cantt",
      region: "Haryana Border",
      distanceKm: 114,
      highlight: "Strategic highway junction connecting Punjab, Chandigarh, and Himachal arteries.",
    },
    {
      id: "karnal",
      name: "Kurukshetra / Karnal",
      region: "Haryana",
      distanceKm: 185,
      highlight: "Prime highway rest stop with clean sanitised restrooms, authentic dhabas, and cafés.",
    },
    {
      id: "panipat",
      name: "Panipat / Murthal",
      region: "NCR Belt",
      distanceKm: 250,
      highlight: "Famous Murthal hospitality halt; smooth transition into Delhi Metropolitan ring roads.",
    },
    {
      id: "delhi",
      name: "Delhi / IGI Airport",
      region: "Delhi NCR",
      distanceKm: 315,
      highlight: "Direct drop to Terminal 1, 2, 3 (IGI Airport), New Delhi Railway Station, Gurgaon, or Noida.",
    },
  ],
};

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  recommendedFleet: string;
  idealFor: string;
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: "one-way",
    number: "01",
    title: "ONE WAY TAXI",
    tagline: "Pay only for the distance you travel, no return fare pressure.",
    description:
      "Travel conveniently from Ludhiana to Delhi and other destinations with reliable one-way taxi service. Dedicated private car with doorstep pickup and exact drop at your final destination.",
    features: [
      "Zero hidden return charges",
      "Doorstep pickup in Ludhiana",
      "Direct drop to any Delhi or NCR address",
      "Toll & tax transparency",
    ],
    recommendedFleet: "Sedan or SUV",
    idealFor: "Solo travelers, business commuters, one-way relocations",
  },
  {
    id: "round-trip",
    number: "02",
    title: "ROUND TRIP SERVICE",
    tagline: "Dedicated chauffeur and vehicle at your disposal for complete flexibility.",
    description:
      "Comfortable return travel with flexible timing, professional drivers and convenient pickup and drop-off. Ideal when you have appointments, family events, or multiple stopovers.",
    features: [
      "Retain the same chauffeur throughout",
      "Flexible halt times & multiple stops",
      "Overnight booking flexibility",
      "Stress-free return travel",
    ],
    recommendedFleet: "Sedan or Premium MPV",
    idealFor: "Multi-day business trips, family weddings, medical visits",
  },
  {
    id: "airport-taxi",
    number: "03",
    title: "AIRPORT TAXI SERVICE",
    tagline: "Guaranteed on-time drop & pickup at Indira Gandhi International Airport.",
    description:
      "Timely airport transfers with clean AC cars and dependable pickup and drop-off. Never worry about missing an international flight or navigating airport arrivals alone.",
    features: [
      "Buffer timing calculation for highway traffic",
      "Direct drop at T1, T2, or T3 gates",
      "Luggage assistance included",
      "Flight delay tracking for pickups",
    ],
    recommendedFleet: "Executive Sedan or Spacious SUV",
    idealFor: "International travelers, student departures, returning NRIs",
  },
  {
    id: "local-city",
    number: "04",
    title: "LOCAL CITY TAXI",
    tagline: "Effortless, premium mobility for your daily city requirements.",
    description:
      "Daily city travel for shopping, meetings, appointments and other local journeys. Clean, air-conditioned cars available for hourly packages or custom intra-city routes.",
    features: [
      "Hourly and full-day city rental packages",
      "Well-mannered local chauffeurs",
      "Air-conditioned sanitized cabins",
      "Hassle-free parking management",
    ],
    recommendedFleet: "Compact Sedan or Sedan",
    idealFor: "Shopping sprees, local hospital visits, client meetings",
  },
  {
    id: "corporate-taxi",
    number: "05",
    title: "CORPORATE TAXI SERVICE",
    tagline: "Executive road travel crafted for businesses and executives.",
    description:
      "Professional travel solutions for meetings, business trips and corporate travellers. Punctual departures, discreet drivers, and invoice transparency for smooth expensing.",
    features: [
      "Punctual executive-class chauffeurs",
      "GST billing and corporate invoicing",
      "Quiet, work-friendly cabin environment",
      "Priority fleet dispatch",
    ],
    recommendedFleet: "Executive Sedan or Premium MPV",
    idealFor: "Corporate executives, industrial delegates, factory visits",
  },
  {
    id: "family-trip",
    number: "06",
    title: "FAMILY TRIP TAXI",
    tagline: "Comfort and safety for parents, children, and elders.",
    description:
      "Spacious, clean and well-maintained cars for vacations, outstation trips, sightseeing and family travel. Smooth suspension and ample boot space for luggage and souvenirs.",
    features: [
      "Spacious boot capacity for suitcases & strollers",
      "Gentle highway driving style",
      "Frequent refreshment halt requests welcomed",
      "Child & senior-citizen friendly",
    ],
    recommendedFleet: "Spacious SUV or Premium MPV",
    idealFor: "Family vacations, pilgrimage tours, weekend getaways",
  },
];

export interface FleetVehicle {
  id: string;
  category: string;
  subtitle: string;
  passengerCapacity: string;
  luggageCapacity: string;
  acType: string;
  comfortFeatures: string[];
  idealUse: string;
  modelsRepresentative: string;
}

export const FLEET_CATEGORIES: FleetVehicle[] = [
  {
    id: "sedan",
    category: "EXECUTIVE SEDAN",
    subtitle: "Sleek, efficient, and exceptionally comfortable for small parties.",
    passengerCapacity: "Up to 4 Passengers",
    luggageCapacity: "2 Large + 1 Small Bags",
    acType: "Front & Rear Climate Control",
    comfortFeatures: [
      "Plush fabric/leatherette upholstery",
      "Mobile device charging ports",
      "Generous legroom for long highway drives",
      "Quiet noise-insulated cabin",
    ],
    idealUse: "Solo travelers, couples, airport transfers, quick business commutes",
    modelsRepresentative: "Clean contemporary sedan class (Dzire, Etios, Aura equivalent)",
  },
  {
    id: "suv",
    category: "COMFORT SUV",
    subtitle: "Elevated road view, flexible 3-row layout, and ample space for families.",
    passengerCapacity: "Up to 6-7 Passengers",
    luggageCapacity: "3-4 Large Bags",
    acType: "Dual Zone Powerful AC with roof vents",
    comfortFeatures: [
      "High ground clearance for Indian highways",
      "Reclining second & third row seats",
      "Extra boot space when seats folded",
      "USB charging for all rows",
    ],
    idealUse: "Families with elders/children, groups with extensive luggage, outstation trips",
    modelsRepresentative: "Spacious outstation SUV class (Ertiga, XL6 equivalent)",
  },
  {
    id: "premium",
    category: "PREMIUM MPV",
    subtitle: "The gold standard in long-distance intercity highway luxury.",
    passengerCapacity: "Up to 6-7 Passengers",
    luggageCapacity: "4-5 Large Suitcases",
    acType: "Independent Multi-zone Automatic Climate Control",
    comfortFeatures: [
      "Captain chairs with armrests and deep recline",
      "Ultra-smooth highway suspension",
      "Superior sound insulation & reading lights",
      "Ample headroom and foot-space",
    ],
    idealUse: "VIP corporate delegates, international airport connections, luxury long hauls",
    modelsRepresentative: "Top-tier highway touring vehicle (Innova Crysta class)",
  },
];

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
  timing: string;
}

export const HOW_IT_WORKS: HowItWorksStep[] = [
  {
    step: "01",
    title: "ENTER YOUR TRIP",
    description: "Provide your pickup point in Ludhiana, drop location in Delhi, travel date, time, and passenger count.",
    timing: "Takes ~30 seconds",
  },
  {
    step: "02",
    title: "CONFIRM YOUR RIDE",
    description: "Select your preferred vehicle class. Receive an upfront, transparent quote with zero hidden charges.",
    timing: "Instant response",
  },
  {
    step: "03",
    title: "DRIVER ASSIGNED",
    description: "Chauffeur details, vehicle registration number, and live tracking contact sent directly to your phone.",
    timing: "Advance dispatch",
  },
  {
    step: "04",
    title: "ENJOY THE JOURNEY",
    description: "Relax in a sanitized AC car as our experienced highway driver navigates the route with total comfort.",
    timing: "Smooth transit",
  },
];

export interface WhyChoosePillar {
  title: string;
  highlight: string;
  description: string;
}

export const WHY_CHOOSE_PILLARS: WhyChoosePillar[] = [
  {
    title: "SAFE TRAVEL",
    highlight: "Verified highway specialists",
    description: "Every chauffeur is thoroughly background-verified with years of experience navigating the NH 44 corridor safely day and night.",
  },
  {
    title: "FAST PICKUPS",
    highlight: "Punctual doorstep dispatch",
    description: "Vehicles arrive 15 minutes prior to scheduled departure. Zero waiting anxiety at your residence, hotel, or office.",
  },
  {
    title: "QUICK RIDE",
    highlight: "Optimized route navigation",
    description: "Fastag-enabled toll clearance and real-time highway monitoring ensure you reach Delhi without unnecessary detours or halts.",
  },
  {
    title: "MAINTAINED AC FLEET",
    highlight: "Strict vehicle hygiene",
    description: "Every car undergoes routine mechanical service and thorough sanitization prior to every long-distance booking.",
  },
  {
    title: "24/7 AVAILABILITY",
    highlight: "Round-the-clock operations",
    description: "Immediate response team available 24 hours a day, 365 days a year for early dawn flights or urgent late-night trips.",
  },
  {
    title: "TRANSPARENT VALUE",
    highlight: "Honest communication",
    description: "Clear communication regarding toll taxes, state permits, and parking. No surprise surcharges at the end of the trip.",
  },
];

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  cityRoute: string;
  quote: string;
  dateTag: string;
  rating: number;
  route: string;
  date: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "amit-sharma",
    name: "AMIT SHARMA",
    role: "Business Professional",
    cityRoute: "Ludhiana → Delhi Connaught Place",
    quote:
      "I had a great experience with Ludhiana to Delhi Taxi Services. The driver was professional, punctual and courteous. The car was clean and comfortable, and the entire journey was smooth and hassle-free.",
    dateTag: "Frequent Corporate Traveler",
    rating: 5,
    route: "Ludhiana → Delhi",
    date: "Frequent Traveler",
  },
  {
    id: "neha",
    name: "NEHA",
    role: "Business Professional",
    cityRoute: "Ludhiana → IGI Airport T3",
    quote:
      "Very reliable service and a comfortable travel experience. The driver was polite and professional, and the pickup and drop were perfectly on time.",
    dateTag: "Airport Transfer Passenger",
    rating: 5,
    route: "Ludhiana → IGI Airport",
    date: "Airport Transit",
  },
  {
    id: "gurpreet",
    name: "GURPREET",
    role: "Business Owner",
    cityRoute: "Ludhiana → Delhi NCR Round Trip",
    quote:
      "Excellent taxi service from Ludhiana to Delhi. The booking process was simple, the driver arrived on time, and the AC car was clean and comfortable.",
    dateTag: "Commercial Client",
    rating: 5,
    route: "Ludhiana → Delhi NCR",
    date: "Verified Booking",
  },
];

export interface DestinationRoute {
  id: string;
  from: string;
  to: string;
  category: "Primary Route" | "Regional Outstation" | "Airport Transit";
  note: string;
  availableVehicles: string;
  distance: string;
  duration: string;
  startingPrice: string;
  description: string;
}

export const DESTINATIONS: DestinationRoute[] = [
  {
    id: "ludhiana-delhi",
    from: "Ludhiana",
    to: "Delhi City & NCR",
    category: "Primary Route",
    note: "Flagship daily highway service with door-to-door coverage.",
    availableVehicles: "Sedan, SUV, Premium MPV",
    distance: "315 km",
    duration: "5.5 – 6.5 hrs",
    startingPrice: "₹3,450",
    description: "Door-to-door pickup across all zones of Ludhiana with guaranteed drop anywhere in Delhi NCR via NH 44.",
  },
  {
    id: "ludhiana-igi-airport",
    from: "Ludhiana",
    to: "IGI Airport (T1, T2, T3)",
    category: "Airport Transit",
    note: "Punctual international flight connection service with luggage support.",
    availableVehicles: "Sedan, SUV, Premium MPV",
    distance: "320 km",
    duration: "5.5 – 6.0 hrs",
    startingPrice: "₹3,450",
    description: "Dedicated airport transfer planned with traffic buffer for on-time drop at Terminal 1, 2, or 3 departure gates.",
  },
  {
    id: "delhi-ludhiana",
    from: "Delhi / Airport",
    to: "Ludhiana",
    category: "Primary Route",
    note: "Convenient return pickup from any Delhi NCR address or terminal.",
    availableVehicles: "Sedan, SUV, Premium MPV",
    distance: "315 km",
    duration: "5.5 – 6.5 hrs",
    startingPrice: "₹3,450",
    description: "Chauffeured return pickup directly from your hotel, office, or airport arrival terminal back to Ludhiana doorstep.",
  },
  {
    id: "ludhiana-chandigarh",
    from: "Ludhiana",
    to: "Chandigarh / Mohali",
    category: "Regional Outstation",
    note: "Express transit for business meetings and Tricity connectivity.",
    availableVehicles: "Sedan, SUV",
    distance: "105 km",
    duration: "1.5 – 2.0 hrs",
    startingPrice: "₹1,800",
    description: "Fast express connectivity between Ludhiana industrial hubs and Chandigarh / Mohali corporate districts.",
  },
  {
    id: "ludhiana-amritsar",
    from: "Ludhiana",
    to: "Amritsar / Golden Temple",
    category: "Regional Outstation",
    note: "Sightseeing and pilgrimage day or overnight outstation trips.",
    availableVehicles: "Sedan, SUV, Premium MPV",
    distance: "140 km",
    duration: "2.5 – 3.0 hrs",
    startingPrice: "₹2,400",
    description: "Spacious family travel for Golden Temple visits, Wagah border ceremonies, and Amritsar city exploration.",
  },
  {
    id: "ludhiana-himachal",
    from: "Ludhiana",
    to: "Himachal (Shimla / Manali)",
    category: "Regional Outstation",
    note: "Skilled mountain-route drivers for scenic hill station getaways.",
    availableVehicles: "SUV, Premium MPV",
    distance: "220+ km",
    duration: "5.0 – 8.0 hrs",
    startingPrice: "₹4,200",
    description: "Experienced hill-terrain chauffeurs with high-ground-clearance SUVs for holidays in Shimla, Kasauli, or Manali.",
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ_LIST: FAQItem[] = [
  {
    question: "How can I book a taxi from Ludhiana to Delhi?",
    answer:
      "You can book instantly by calling our 24/7 hotline at +91-9150000642 or +91-6280600642, messaging us on WhatsApp, or using the booking form on this website. Our dispatch team confirms vehicle availability and driver details immediately.",
  },
  {
    question: "Is taxi service available 24/7?",
    answer:
      "Yes. We operate round-the-clock, 365 days a year. Whether you need a midnight pickup for an early morning flight or a dawn departure from Ludhiana, our chauffeurs and support team are always active.",
  },
  {
    question: "Do you provide one-way taxi service?",
    answer:
      "Yes, our one-way taxi service from Ludhiana to Delhi is one of our most popular options. You only pay for your journey without being charged for the vehicle's return trip.",
  },
  {
    question: "Do you provide round-trip taxis?",
    answer:
      "Yes. We offer flexible round-trip packages where the dedicated car and driver remain at your disposal for your meetings, shopping, or family visits in Delhi and bring you back comfortably.",
  },
  {
    question: "Do you provide airport transfers?",
    answer:
      "Yes. We specialize in transfers directly to Indira Gandhi International Airport (Terminal 1, Terminal 2, and Terminal 3). We calculate optimal highway buffer times so you reach your departure gate safely and without rush.",
  },
  {
    question: "Can I book a taxi for a family trip?",
    answer:
      "Certainly. We have spacious SUVs and multi-utility vehicles (such as Ertiga and Innova class) equipped with expansive boot space for family luggage, child-friendly seating, and gentle highway driving.",
  },
  {
    question: "Do you provide corporate taxi services?",
    answer:
      "Yes. We provide executive travel solutions for business professionals, corporate delegates, and factory visits. We offer punctual, quiet rides and GST invoicing for business expense accounts.",
  },
  {
    question: "How can I contact the taxi service?",
    answer:
      "You can reach us by phone at +91-9150000642 or +91-6280600642, message us on WhatsApp (+91-9150000642), or email infohkcabs@gmail.com. Our operating hub is located at Haibowal, Ludhiana, Punjab.",
  },
];
