import React, { useState } from 'react';
import { CheckCircle2, Pause, Play } from 'lucide-react';
import {
  CADENCE_OPTIONS,
  formatMoney,
  PALETTE_OPTIONS,
  SIZE_MULTIPLIERS,
  SUBSCRIPTION_PLANS,
} from '../data/studioCatalog';
import type {
  BouquetSize,
  CurrencyCode,
  FlowerSubscription,
  PalettePreference,
  SubscriptionCadence,
} from '../types';
import { SmartImage } from './SmartImage';

interface SubscriptionsViewProps {
  isSignedIn: boolean;
  defaultAddress: string;
  currency: CurrencyCode;
  subscriptions: FlowerSubscription[];
  onSignIn: () => Promise<void>;
  onCreateSubscription: (payload: {
    planName: string;
    cadence: SubscriptionCadence;
    size: BouquetSize;
    palettePreference: PalettePreference;
    pricePerDelivery: number;
    nextDeliveryDate: string;
    deliveryAddress: string;
  }) => Promise<void>;
  onToggleSubscriptionStatus: (sub: FlowerSubscription) => Promise<void>;
}

function getNextWeekIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 5);
  return d.toISOString().split('T')[0];
}

export const SubscriptionsView: React.FC<SubscriptionsViewProps> = ({
  isSignedIn,
  defaultAddress,
  currency,
  subscriptions,
  onSignIn,
  onCreateSubscription,
  onToggleSubscriptionStatus,
}) => {
  const [selectedPlanId, setSelectedPlanId] = useState(SUBSCRIPTION_PLANS[1].id);
  const [cadence, setCadence] = useState<SubscriptionCadence>('biweekly');
  const [size, setSize] = useState<BouquetSize>('standard');
  const [palette, setPalette] = useState<PalettePreference>('seasonal');
  const [nextDate, setNextDate] = useState(getNextWeekIso());
  const [address, setAddress] = useState(defaultAddress || '');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const plan = SUBSCRIPTION_PLANS.find((p) => p.id === selectedPlanId) || SUBSCRIPTION_PLANS[0];
  const cadenceInfo = CADENCE_OPTIONS.find((c) => c.id === cadence)!;
  const pricePerDelivery =
    Math.round((plan.basePrice * SIZE_MULTIPLIERS[size].factor * cadenceInfo.factor) / 50) * 50;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!isSignedIn) {
      await onSignIn();
      return;
    }

    if (address.trim().length < 5) {
      setError('Enter the delivery address for your recurring stems.');
      return;
    }

    setSubmitting(true);
    try {
      await onCreateSubscription({
        planName: plan.name,
        cadence,
        size,
        palettePreference: palette,
        pricePerDelivery,
        nextDeliveryDate: nextDate,
        deliveryAddress: address.trim().slice(0, 240),
      });
      setSuccess(`${plan.name} activated. First delivery scheduled for ${nextDate}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to start subscription.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-12">
      <div className="border-b border-[#E2E6DF] pb-6 max-w-2xl">
        <p className="text-xs font-medium text-[#5A635B]">Recurring deliveries</p>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-medium text-[#161B17]">
          Flower subscriptions
        </h1>
        <p className="mt-2 text-sm text-[#5A635B] leading-relaxed">
          Fresh highland blooms delivered weekly, every two weeks, or monthly. Skip a delivery, pause, or switch color palettes anytime.
        </p>
      </div>

      {/* Plan Selection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {SUBSCRIPTION_PLANS.map((item) => {
          const active = item.id === selectedPlanId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedPlanId(item.id)}
              className={`text-left rounded-2xl overflow-hidden border transition-colors cursor-pointer bg-white ${
                active ? 'border-[#1F4432] ring-1 ring-[#1F4432]' : 'border-[#E2E6DF] hover:border-[#BFC7BA]'
              }`}
            >
              <div className="aspect-[4/3] bg-[#F0F2EE]">
                <SmartImage src={item.image} alt={item.name} fallbackTitle={item.name} />
              </div>
              <div className="p-5">
                <p className="text-xs text-[#5A635B]">{item.highlight}</p>
                <h2 className="mt-1 font-display text-xl font-medium text-[#161B17]">{item.name}</h2>
                <p className="mt-2 text-xs text-[#5A635B] leading-relaxed">{item.description}</p>
                <p className="mt-4 text-sm font-semibold text-[#161B17] tabular-nums">
                  From {formatMoney(item.basePrice, currency)} / delivery
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Configurator & Active Subscriptions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white border border-[#E2E6DF] rounded-2xl p-6 sm:p-7 space-y-6"
        >
          <h2 className="font-display text-2xl font-medium text-[#161B17]">
            Configure {plan.name}
          </h2>

          <div>
            <p className="text-xs font-medium text-[#161B17] mb-2">Delivery frequency</p>
            <div className="grid grid-cols-3 gap-2.5">
              {CADENCE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setCadence(opt.id)}
                  className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                    cadence === opt.id
                      ? 'border-[#1F4432] bg-[#1F4432]/5'
                      : 'border-[#E2E6DF] hover:border-[#BFC7BA]'
                  }`}
                >
                  <span className="block text-sm font-medium text-[#161B17]">{opt.label}</span>
                  <span className="block text-[11px] text-[#5A635B] mt-0.5">{opt.savings}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-[#161B17] mb-2">Bouquet proportion</p>
            <div className="grid grid-cols-3 gap-2.5">
              {(['standard', 'deluxe', 'grand'] as BouquetSize[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                    size === s
                      ? 'border-[#1F4432] bg-[#1F4432]/5'
                      : 'border-[#E2E6DF] hover:border-[#BFC7BA]'
                  }`}
                >
                  <span className="block text-sm font-medium text-[#161B17]">
                    {SIZE_MULTIPLIERS[s].label}
                  </span>
                  <span className="block text-[11px] text-[#5A635B] mt-0.5">
                    {SIZE_MULTIPLIERS[s].stemsNote}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-[#161B17] mb-2">Color palette</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {PALETTE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPalette(opt.id)}
                  className={`p-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                    palette === opt.id
                      ? 'border-[#1F4432] bg-[#1F4432]/5'
                      : 'border-[#E2E6DF] hover:border-[#BFC7BA]'
                  }`}
                >
                  <span className="block text-xs font-medium text-[#161B17]">{opt.label}</span>
                  <span className="block text-[11px] text-[#5A635B] mt-0.5">{opt.note}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="sub-date" className="block text-xs font-medium text-[#161B17] mb-1">
                First delivery date
              </label>
              <input
                id="sub-date"
                type="date"
                required
                min={new Date().toISOString().split('T')[0]}
                value={nextDate}
                onChange={(e) => setNextDate(e.target.value)}
                className="w-full h-11 px-3 rounded-lg border border-[#D4DAD0] bg-[#F8F9F7] text-sm focus:bg-white focus:border-[#1F4432] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="sub-address" className="block text-xs font-medium text-[#161B17] mb-1">
                Delivery address
              </label>
              <input
                id="sub-address"
                type="text"
                required
                maxLength={240}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Street, apartment, city"
                className="w-full h-11 px-3 rounded-lg border border-[#D4DAD0] bg-[#F8F9F7] text-sm focus:bg-white focus:border-[#1F4432] focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="text-xs text-[#8A3B4E] bg-[#8A3B4E]/10 px-3 py-2 rounded-lg">
              {error}
            </p>
          )}
          {success && (
            <p role="status" className="flex items-center gap-2 text-xs text-[#1F4432] bg-[#1F4432]/10 px-3 py-2 rounded-lg">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{success}</span>
            </p>
          )}

          <div className="pt-4 border-t border-[#E2E6DF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs text-[#5A635B]">Per delivery ({cadenceInfo.label})</p>
              <p className="text-2xl font-semibold text-[#161B17] tabular-nums">
                {formatMoney(pricePerDelivery, currency)}
              </p>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="min-h-[46px] px-6 rounded-lg bg-[#1F4432] text-white text-sm font-medium hover:bg-[#163325] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {isSignedIn ? (submitting ? 'Saving...' : 'Start Subscription') : 'Sign in & Subscribe'}
            </button>
          </div>
        </form>

        <aside className="lg:col-span-5 bg-white border border-[#E2E6DF] rounded-2xl p-6">
          <h2 className="font-display text-xl font-medium text-[#161B17]">Your active plans</h2>
          {!isSignedIn ? (
            <p className="mt-3 text-sm text-[#5A635B]">
              Sign in with Google to view, pause, or resume your recurring deliveries.
            </p>
          ) : subscriptions.length === 0 ? (
            <p className="mt-3 text-sm text-[#5A635B]">
              No active subscriptions yet. Choose a seasonal plan to start regular deliveries.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-[#E2E6DF]">
              {subscriptions.map((sub) => (
                <li key={sub.id} className="py-4 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-[#161B17]">{sub.planName}</p>
                    <p className="text-xs text-[#5A635B] mt-0.5 tabular-nums">
                      {sub.cadence} · {sub.size} · {formatMoney(sub.pricePerDelivery, currency)}
                    </p>
                    <p className="text-xs text-[#5A635B] mt-1">
                      Next: {sub.nextDeliveryDate} · Status: {sub.status}
                    </p>
                  </div>
                  {sub.status !== 'cancelled' && (
                    <button
                      type="button"
                      onClick={() => void onToggleSubscriptionStatus(sub)}
                      className="inline-flex items-center gap-1 min-h-[36px] px-3 rounded-lg border border-[#D4DAD0] text-xs font-medium text-[#161B17] hover:bg-[#F0F2EE] cursor-pointer shrink-0"
                    >
                      {sub.status === 'active' ? (
                        <>
                          <Pause className="w-3.5 h-3.5" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" />
                          <span>Resume</span>
                        </>
                      )}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </aside>
      </div>
    </div>
  );
};
