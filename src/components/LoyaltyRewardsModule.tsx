import React, { useState } from 'react';
import {
  Award,
  Crown,
  Sparkles,
  ShieldCheck,
  ChevronRight,
  Copy,
  Check,
  ArrowRight,
  TrendingUp,
  Gift,
  Zap,
  Info,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { LoyaltyTier, LOYALTY_TIERS, calculateLoyaltyStatus } from '../data/loyaltyData';

interface LoyaltyRewardsModuleProps {
  completedTripsCount: number;
  onApplyPromoCode: (promoCode: string, discountPercent: number) => void;
  onSimulateCompleteTrip?: () => void;
}

export const LoyaltyRewardsModule: React.FC<LoyaltyRewardsModuleProps> = ({
  completedTripsCount,
  onApplyPromoCode,
  onSimulateCompleteTrip,
}) => {
  const [showAllTiers, setShowAllTiers] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const loyaltyStatus = calculateLoyaltyStatus(completedTripsCount);
  const { currentTier, nextTier, tripsToNextTier, progressPercent, estimatedKilometers } = loyaltyStatus;

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const getTierIcon = (tierId: string) => {
    switch (tierId) {
      case 'elite':
        return <Crown className="w-5 h-5 text-[#E5A910]" />;
      case 'platinum':
        return <Sparkles className="w-5 h-5 text-purple-400" />;
      case 'gold':
        return <Award className="w-5 h-5 text-amber-400" />;
      default:
        return <ShieldCheck className="w-5 h-5 text-slate-400" />;
    }
  };

  return (
    <div className="bg-white dark:bg-[#15181F] border border-[#121212]/10 dark:border-white/10 rounded-2xl p-5 sm:p-6 shadow-sm space-y-5 transition-all">
      {/* Top Banner: Member Tier & Unlocked Privileges */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#121212]/8 dark:border-white/10">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-[#121212] dark:bg-white/10 flex items-center justify-center shrink-0 border border-[#121212]/15 dark:border-white/15 shadow-inner">
            {getTierIcon(currentTier.id)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono uppercase font-bold tracking-widest text-[#E5A910]">
                {currentTier.badgeLabel}
              </span>
              <span className="text-xs text-[#6E727A] dark:text-white/60">·</span>
              <span className="text-xs font-semibold text-[#121212] dark:text-white">
                NH 44 Highway Patron
              </span>
            </div>
            <h3 className="font-heading text-xl sm:text-2xl font-bold uppercase tracking-tight text-[#121212] dark:text-white">
              {currentTier.name}
            </h3>
            <p className="text-xs text-[#6E727A] dark:text-white/60 mt-0.5">
              {currentTier.tagline}
            </p>
          </div>
        </div>

        {/* Promo Code & Booking Action */}
        <div className="flex flex-wrap items-center gap-2 self-start md:self-center">
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#EFECE6]/80 dark:bg-white/5 border border-[#121212]/10 dark:border-white/10 rounded-xl">
            <span className="text-[11px] text-[#6E727A] dark:text-white/60">Tier Code:</span>
            <span className="font-mono text-xs font-bold text-[#E5A910] tracking-wider">
              {currentTier.promoCode}
            </span>
            <button
              type="button"
              onClick={() => handleCopyCode(currentTier.promoCode)}
              className="p-1 hover:text-[#E5A910] text-[#6E727A] dark:text-white/70 transition-colors"
              title="Copy promo code"
              aria-label="Copy loyalty promo code"
            >
              {copiedCode === currentTier.promoCode ? (
                <Check className="w-3.5 h-3.5 text-emerald-500" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={() => onApplyPromoCode(currentTier.promoCode, currentTier.discountPercent)}
            className="btn-3d-gold inline-flex items-center gap-1.5 px-4 py-2 text-xs font-extrabold uppercase rounded-xl whitespace-nowrap"
          >
            <span>Book With Discount</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Stats Quick Readout */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
        <div className="p-3 bg-[#F5F4F0]/60 dark:bg-[#1E222A] rounded-xl border border-[#121212]/5 dark:border-white/5">
          <span className="text-[10px] uppercase font-bold text-[#6E727A] dark:text-white/50 block">
            Completed Journeys
          </span>
          <span className="font-heading text-lg sm:text-xl font-bold text-[#121212] dark:text-white tabular-numbers">
            {completedTripsCount} Trips
          </span>
        </div>

        <div className="p-3 bg-[#F5F4F0]/60 dark:bg-[#1E222A] rounded-xl border border-[#121212]/5 dark:border-white/5">
          <span className="text-[10px] uppercase font-bold text-[#6E727A] dark:text-white/50 block">
            Highway Distance
          </span>
          <span className="font-heading text-lg sm:text-xl font-bold text-[#121212] dark:text-white tabular-numbers">
            ~{estimatedKilometers.toLocaleString()} km
          </span>
        </div>

        <div className="p-3 bg-[#F5F4F0]/60 dark:bg-[#1E222A] rounded-xl border border-[#121212]/5 dark:border-white/5">
          <span className="text-[10px] uppercase font-bold text-[#6E727A] dark:text-white/50 block">
            Active Discount
          </span>
          <span className="font-heading text-lg sm:text-xl font-bold text-[#E5A910] tabular-numbers">
            {currentTier.discountPercent > 0 ? `${currentTier.discountPercent}% OFF` : 'Standard Rate'}
          </span>
        </div>

        <div className="p-3 bg-[#F5F4F0]/60 dark:bg-[#1E222A] rounded-xl border border-[#121212]/5 dark:border-white/5">
          <span className="text-[10px] uppercase font-bold text-[#6E727A] dark:text-white/50 block">
            Next Tier Target
          </span>
          <span className="font-heading text-lg sm:text-xl font-bold text-[#121212] dark:text-white tabular-numbers">
            {nextTier ? `${tripsToNextTier} ${tripsToNextTier === 1 ? 'Trip' : 'Trips'}` : 'Max Tier'}
          </span>
        </div>
      </div>

      {/* Visual Journey Progress Bar to Next Tier */}
      <div className="space-y-2 pt-1">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5 font-semibold text-[#121212] dark:text-white">
            <TrendingUp className="w-3.5 h-3.5 text-[#E5A910]" />
            <span>
              {nextTier
                ? `${tripsToNextTier} more completed trip${tripsToNextTier > 1 ? 's' : ''} to unlock ${nextTier.name} (${nextTier.discountPercent}% OFF)`
                : 'Highest Sovereign Tier Reached! Maximum benefits unlocked.'}
            </span>
          </div>
          {nextTier && (
            <span className="font-mono text-xs font-bold text-[#E5A910]">
              {progressPercent}%
            </span>
          )}
        </div>

        {/* Highway Progress Track */}
        <div className="relative w-full h-3 bg-[#EFECE6] dark:bg-[#1E222A] rounded-full overflow-hidden border border-[#121212]/10 dark:border-white/10">
          <div
            className="h-full bg-gradient-to-r from-[#E5A910] to-[#F5A623] transition-all duration-500 rounded-full"
            style={{ width: `${nextTier ? progressPercent : 100}%` }}
          />
        </div>

        {/* Milestone Pin Points */}
        <div className="grid grid-cols-4 text-center pt-1 text-[10px] sm:text-xs">
          {LOYALTY_TIERS.map((tier) => {
            const isReached = completedTripsCount >= tier.minTrips;
            const isCurrent = currentTier.id === tier.id;

            return (
              <div key={tier.id} className="flex flex-col items-center">
                <span
                  className={`w-2 h-2 rounded-full mb-1 transition-colors ${
                    isCurrent
                      ? 'bg-[#E5A910] ring-4 ring-[#E5A910]/20'
                      : isReached
                      ? 'bg-emerald-500'
                      : 'bg-neutral-300 dark:bg-white/20'
                  }`}
                />
                <span
                  className={`font-semibold ${
                    isCurrent
                      ? 'text-[#E5A910] font-bold'
                      : isReached
                      ? 'text-[#121212] dark:text-white'
                      : 'text-[#6E727A] dark:text-white/40'
                  }`}
                >
                  {tier.name.split(' ')[0]}
                </span>
                <span className="text-[10px] text-[#6E727A] dark:text-white/50">
                  {tier.minTrips}+ Trips ({tier.discountPercent}%)
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive simulation helper for verification */}
      {onSimulateCompleteTrip && (
        <div className="flex items-center justify-between p-2.5 bg-[#EFECE6]/40 dark:bg-white/5 rounded-xl border border-dashed border-[#121212]/15 dark:border-white/10 text-xs">
          <div className="flex items-center gap-1.5 text-[#6E727A] dark:text-white/60">
            <Zap className="w-3.5 h-3.5 text-[#E5A910]" />
            <span>Interactive Simulator: Test progression through loyalty tiers</span>
          </div>
          <button
            type="button"
            onClick={onSimulateCompleteTrip}
            className="btn-3d-dark px-3 py-1.5 rounded-lg font-bold text-[11px]"
          >
            +1 Completed Ride
          </button>
        </div>
      )}

      {/* Expandable All Tiers Breakdown */}
      <div className="pt-2 border-t border-[#121212]/8 dark:border-white/10">
        <button
          type="button"
          onClick={() => setShowAllTiers(!showAllTiers)}
          className="w-full flex items-center justify-between text-xs font-bold text-[#121212] dark:text-white hover:text-[#E5A910] dark:hover:text-[#E5A910] transition-colors py-1"
        >
          <div className="flex items-center gap-2">
            <Gift className="w-4 h-4 text-[#E5A910]" />
            <span>VIEW ALL 4 REWARD TIERS & MEMBER PRIVILEGES</span>
          </div>
          <div className="flex items-center gap-1">
            <span>{showAllTiers ? 'Hide Tiers' : 'Show All'}</span>
            {showAllTiers ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {showAllTiers && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-4 pt-2 animate-fadeIn">
            {LOYALTY_TIERS.map((tier) => {
              const isCurrent = currentTier.id === tier.id;
              const isReached = completedTripsCount >= tier.minTrips;

              return (
                <div
                  key={tier.id}
                  className={`p-4 rounded-xl border transition-all flex flex-col justify-between ${
                    isCurrent
                      ? 'border-[#E5A910] bg-[#E5A910]/5 dark:bg-[#E5A910]/10 shadow-sm ring-1 ring-[#E5A910]'
                      : isReached
                      ? 'border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-500/5'
                      : 'border-[#121212]/10 dark:border-white/10 bg-[#FBFBFA] dark:bg-[#1A1D24]'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-heading text-sm font-bold uppercase tracking-tight text-[#121212] dark:text-white">
                        {tier.name}
                      </span>
                      {isCurrent ? (
                        <span className="text-[9px] font-mono uppercase font-bold bg-[#E5A910] text-[#0B0D12] px-1.5 py-0.5 rounded">
                          ACTIVE
                        </span>
                      ) : isReached ? (
                        <span className="text-[9px] font-mono uppercase font-bold bg-emerald-600 text-white px-1.5 py-0.5 rounded">
                          UNLOCKED
                        </span>
                      ) : (
                        <span className="text-[9px] font-mono uppercase text-[#6E727A] dark:text-white/50">
                          {tier.minTrips}+ Trips
                        </span>
                      )}
                    </div>

                    <div className="flex items-baseline gap-1">
                      <span className="font-heading text-2xl font-bold text-[#E5A910] tabular-numbers">
                        {tier.discountPercent}%
                      </span>
                      <span className="text-[11px] uppercase tracking-wider text-[#6E727A] dark:text-white/60">
                        OFF
                      </span>
                    </div>

                    <p className="text-[11px] text-[#6E727A] dark:text-white/60">
                      Code: <span className="font-mono font-bold text-[#121212] dark:text-white">{tier.promoCode}</span>
                    </p>

                    <ul className="space-y-1.5 pt-2 border-t border-[#121212]/5 dark:border-white/5 text-[11px] text-[#121212]/80 dark:text-white/80">
                      {tier.perks.map((perk, i) => (
                        <li key={i} className="flex items-start gap-1.5 leading-snug">
                          <Check className="w-3 h-3 text-[#E5A910] shrink-0 mt-0.5" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 mt-3 border-t border-[#121212]/5 dark:border-white/5">
                    {isReached ? (
                      <button
                        type="button"
                        onClick={() => onApplyPromoCode(tier.promoCode, tier.discountPercent)}
                        className="w-full py-1.5 px-2 bg-[#E5A910] hover:bg-[#F5B41E] text-[#0B0D12] rounded-lg text-xs font-bold transition-colors"
                      >
                        Apply {tier.promoCode}
                      </button>
                    ) : (
                      <span className="block text-center text-[10px] text-[#6E727A] dark:text-white/40">
                        Requires {tier.minTrips - completedTripsCount} more trips
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
