/**
 * Loyalty Rewards and Tier System Configuration
 * Tracks customer journey milestones, unlocked discounts, and corporate travel privileges.
 */

export interface LoyaltyTier {
  id: 'silver' | 'gold' | 'platinum' | 'elite';
  name: string;
  tagline: string;
  minTrips: number;
  maxTrips: number | null; // null for highest tier
  discountPercent: number;
  promoCode: string;
  accentColor: string;
  bgGradient: string;
  borderColor: string;
  badgeLabel: string;
  perks: string[];
}

export const LOYALTY_TIERS: LoyaltyTier[] = [
  {
    id: 'silver',
    name: 'Silver Traveler',
    tagline: 'Entry Tier · Highway Explorer',
    minTrips: 0,
    maxTrips: 2,
    discountPercent: 0,
    promoCode: 'WELCOME100',
    accentColor: '#9CA3AF',
    bgGradient: 'from-slate-800/40 to-slate-900/40',
    borderColor: 'border-slate-400/30',
    badgeLabel: 'SILVER STATUS',
    perks: [
      'Standard intercity transparent fares (all tolls included)',
      '24/7 dedicated Haibowal dispatch & telephone support',
      'Doorstep pickup anywhere in Ludhiana & Delhi NCR',
      'Official corporate GST tax invoices for travel claims',
    ],
  },
  {
    id: 'gold',
    name: 'Gold Highway Club',
    tagline: 'Frequent Traveler · 3+ Journeys',
    minTrips: 3,
    maxTrips: 5,
    discountPercent: 5,
    promoCode: 'GOLD5',
    accentColor: '#F59E0B',
    bgGradient: 'from-amber-950/30 to-amber-900/20',
    borderColor: 'border-amber-500/40',
    badgeLabel: 'GOLD TIER',
    perks: [
      '5% flat discount on all Ludhiana ⇄ Delhi transfers',
      '30 minutes complimentary airport delay waiting time at IGI T3',
      'Priority vehicle allocation during peak festival periods',
      'Free trip rescheduling up to 4 hours before departure',
    ],
  },
  {
    id: 'platinum',
    name: 'Platinum Executive',
    tagline: 'Executive Patron · 6+ Journeys',
    minTrips: 6,
    maxTrips: 9,
    discountPercent: 10,
    promoCode: 'PLATINUM10',
    accentColor: '#A855F7',
    bgGradient: 'from-purple-950/30 to-purple-900/20',
    borderColor: 'border-purple-500/40',
    badgeLabel: 'PLATINUM STATUS',
    perks: [
      '10% flat discount on all outstation and airport routes',
      'Complimentary vehicle upgrade (Sedan → SUV) when available',
      'Zero cancellation charges on verified schedule changes',
      'Handpicked top-rated senior chauffeurs with 8+ yrs NH 44 experience',
    ],
  },
  {
    id: 'elite',
    name: 'Elite Sovereign Club',
    tagline: 'Prestigious Fleet Partner · 10+ Journeys',
    minTrips: 10,
    maxTrips: null,
    discountPercent: 15,
    promoCode: 'ELITE15',
    accentColor: '#D93829',
    bgGradient: 'from-red-950/40 to-[#121212]',
    borderColor: 'border-[#D93829]/60',
    badgeLabel: 'ELITE SOVEREIGN',
    perks: [
      '15% flat lifetime discount on all intercity highway routes',
      'Dedicated personal transport concierge on direct WhatsApp hotline',
      '60 minutes complimentary flight delay waiting time at IGI Airport',
      'Guaranteed newest fleet models with executive leather amenities',
    ],
  },
];

export interface LoyaltyStatus {
  currentTier: LoyaltyTier;
  nextTier: LoyaltyTier | null;
  completedTripsCount: number;
  tripsToNextTier: number;
  progressPercent: number;
  estimatedKilometers: number;
  estimatedLifetimeSavings: number;
}

export function calculateLoyaltyStatus(completedTripsCount: number): LoyaltyStatus {
  let currentTier = LOYALTY_TIERS[0];
  let nextTier: LoyaltyTier | null = LOYALTY_TIERS[1];

  for (let i = 0; i < LOYALTY_TIERS.length; i++) {
    const tier = LOYALTY_TIERS[i];
    if (completedTripsCount >= tier.minTrips) {
      currentTier = tier;
      nextTier = i < LOYALTY_TIERS.length - 1 ? LOYALTY_TIERS[i + 1] : null;
    }
  }

  let progressPercent = 100;
  let tripsToNextTier = 0;

  if (nextTier) {
    const tierRange = nextTier.minTrips - currentTier.minTrips;
    const currentProgress = completedTripsCount - currentTier.minTrips;
    progressPercent = Math.min(100, Math.max(0, Math.round((currentProgress / tierRange) * 100)));
    tripsToNextTier = nextTier.minTrips - completedTripsCount;
  }

  const estimatedKilometers = completedTripsCount * 315; // NH 44 distance
  const estimatedLifetimeSavings = Math.round(completedTripsCount * 3450 * (currentTier.discountPercent / 100));

  return {
    currentTier,
    nextTier,
    completedTripsCount,
    tripsToNextTier,
    progressPercent,
    estimatedKilometers,
    estimatedLifetimeSavings,
  };
}
