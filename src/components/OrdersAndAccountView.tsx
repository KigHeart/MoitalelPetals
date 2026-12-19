import React, { useEffect, useState } from 'react';
import { LogOut, Trash2 } from 'lucide-react';
import { formatMoney } from '../data/studioCatalog';
import type {
  CurrencyCode,
  FavoriteFlower,
  FlowerOrder,
  OrderStatus,
  UserProfile,
} from '../types';
import { PWAInstallButton } from './PWAInstallButton';
import { SmartImage } from './SmartImage';

interface OrdersViewProps {
  isSignedIn: boolean;
  currency: CurrencyCode;
  orders: FlowerOrder[];
  onSignIn: () => Promise<void>;
  onCancelOrder: (orderId: string) => Promise<void>;
  onNavigateShop: () => void;
}

const TIMELINE_STEPS: OrderStatus[] = [
  'confirmed',
  'preparing',
  'out_for_delivery',
  'delivered',
];

export const OrdersView: React.FC<OrdersViewProps> = ({
  isSignedIn,
  currency,
  orders,
  onSignIn,
  onCancelOrder,
  onNavigateShop,
}) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-8">
      <div className="border-b border-[#E2E6DF] pb-6">
        <p className="text-xs font-medium text-[#5A635B]">Order tracking</p>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-medium text-[#161B17]">
          Your orders
        </h1>
      </div>

      {!isSignedIn ? (
        <div className="bg-white border border-[#E2E6DF] rounded-2xl p-8 text-center">
          <p className="font-display text-xl text-[#161B17]">Sign in to track your deliveries</p>
          <p className="mt-2 text-sm text-[#5A635B]">
            Your purchases stay synced across web, iOS, and Android.
          </p>
          <button
            type="button"
            onClick={() => void onSignIn()}
            className="mt-5 px-5 py-2.5 rounded-lg bg-[#1F4432] text-white text-sm font-medium hover:bg-[#163325] cursor-pointer"
          >
            Continue with Google
          </button>
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-white border border-[#E2E6DF] rounded-2xl p-10 text-center">
          <p className="font-display text-xl text-[#161B17]">No orders yet</p>
          <p className="mt-2 text-sm text-[#5A635B]">
            Explore seasonal bouquets and same-day highland roses.
          </p>
          <button
            type="button"
            onClick={onNavigateShop}
            className="mt-5 px-5 py-2.5 rounded-lg bg-[#1F4432] text-white text-sm font-medium hover:bg-[#163325] cursor-pointer"
          >
            Shop Flowers
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => {
            const stepIndex = TIMELINE_STEPS.indexOf(order.status);
            return (
              <article
                key={order.id}
                className="bg-white border border-[#E2E6DF] rounded-2xl p-5 sm:p-6 space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#F0F2EE] shrink-0">
                    <SmartImage
                      src={order.imagePreset}
                      alt={order.flowerTitle}
                      fallbackTitle={order.flowerTitle}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[#5A635B] tabular-nums">
                      Order #{order.id.slice(0, 10).toUpperCase()} · {order.sellerName} · Delivery {order.deliveryDate}
                    </p>
                    <h2 className="mt-1 font-display text-xl font-medium text-[#161B17]">
                      {order.flowerTitle} × {order.quantity}
                    </h2>
                    <p className="text-xs text-[#5A635B] mt-0.5">
                      {order.recipientName} · {order.deliveryAddress}
                    </p>
                  </div>
                  <div className="sm:text-right shrink-0">
                    <p className="text-lg font-semibold text-[#161B17] tabular-nums">
                      {formatMoney(order.totalPrice, currency)}
                    </p>
                    <p className="text-xs text-[#1F4432] font-medium capitalize">
                      {order.status.replace(/_/g, ' ')}
                    </p>
                  </div>
                </div>

                {order.status !== 'cancelled' && (
                  <div className="grid grid-cols-4 gap-2 pt-2 border-t border-[#E2E6DF]">
                    {TIMELINE_STEPS.map((st, idx) => (
                      <div key={st} className="space-y-1.5">
                        <div
                          className={`h-1.5 rounded-full ${
                            idx <= stepIndex ? 'bg-[#1F4432]' : 'bg-[#E8ECE5]'
                          }`}
                        />
                        <p className="text-[11px] text-[#5A635B] capitalize truncate">
                          {st.replace(/_/g, ' ')}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {order.status === 'confirmed' && (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => void onCancelOrder(order.id)}
                      className="text-xs font-medium text-[#8A3B4E] hover:underline cursor-pointer"
                    >
                      Cancel order
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};

interface AccountViewProps {
  isSignedIn: boolean;
  profile: UserProfile | null;
  currency: CurrencyCode;
  favorites: FavoriteFlower[];
  orderCount: number;
  onChangeCurrency: (code: CurrencyCode) => void;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onSaveProfile: (patch: { displayName: string; shopName: string; location: string }) => Promise<void>;
  onRemoveFavorite: (favId: string) => Promise<void>;
  onNavigateOrders: () => void;
  onNavigateSell: () => void;
}

export const AccountView: React.FC<AccountViewProps> = ({
  isSignedIn,
  profile,
  currency,
  favorites,
  orderCount,
  onChangeCurrency,
  onSignIn,
  onSignOut,
  onSaveProfile,
  onRemoveFavorite,
  onNavigateOrders,
  onNavigateSell,
}) => {
  const [displayName, setDisplayName] = useState(profile?.displayName || '');
  const [shopName, setShopName] = useState(profile?.shopName || '');
  const [location, setLocation] = useState(profile?.location || '');
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');

  useEffect(() => {
    setDisplayName(profile?.displayName || '');
    setShopName(profile?.shopName || '');
    setLocation(profile?.location || '');
  }, [profile]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedNotice('');
    try {
      await onSaveProfile({
        displayName: displayName.trim().slice(0, 80),
        shopName: shopName.trim().slice(0, 80),
        location: location.trim().slice(0, 80),
      });
      setSavedNotice('Account details updated.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-10">
      <div className="border-b border-[#E2E6DF] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#5A635B]">Profile &amp; preferences</p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-medium text-[#161B17]">
            Account
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <PWAInstallButton variant="subtle" />
          {isSignedIn && (
            <button
              type="button"
              onClick={() => void onSignOut()}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-lg border border-[#D4DAD0] bg-white text-xs font-medium text-[#161B17] hover:bg-[#F0F2EE] cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign out</span>
            </button>
          )}
        </div>
      </div>

      {!isSignedIn ? (
        <div className="bg-white border border-[#E2E6DF] rounded-2xl p-8 text-center">
          <h2 className="font-display text-2xl font-medium text-[#161B17]">
            Sign in to Moitalel Flowers
          </h2>
          <p className="mt-2 text-sm text-[#5A635B] max-w-md mx-auto">
            Access your saved bouquets, manage recurring subscriptions, track orders, and publish flowers for sale across web, iOS, and Android.
          </p>
          <button
            type="button"
            onClick={() => void onSignIn()}
            className="mt-6 min-h-[46px] px-6 rounded-lg bg-[#1F4432] text-white text-sm font-medium hover:bg-[#163325] cursor-pointer"
          >
            Continue with Google
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleSave}
            className="lg:col-span-6 bg-white border border-[#E2E6DF] rounded-2xl p-6 space-y-4"
          >
            <h2 className="font-display text-xl font-medium text-[#161B17]">Profile details</h2>
            <div>
              <label htmlFor="acc-name" className="block text-xs font-medium text-[#161B17] mb-1">
                Display name
              </label>
              <input
                id="acc-name"
                type="text"
                required
                maxLength={80}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full h-11 px-3 rounded-lg border border-[#D4DAD0] bg-[#F8F9F7] text-sm focus:bg-white focus:border-[#1F4432] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="acc-shop" className="block text-xs font-medium text-[#161B17] mb-1">
                Seller shop name (optional)
              </label>
              <input
                id="acc-shop"
                type="text"
                maxLength={80}
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
                placeholder="e.g., Rift Valley Blooms"
                className="w-full h-11 px-3 rounded-lg border border-[#D4DAD0] bg-[#F8F9F7] text-sm focus:bg-white focus:border-[#1F4432] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="acc-loc" className="block text-xs font-medium text-[#161B17] mb-1">
                Default city / neighborhood
              </label>
              <input
                id="acc-loc"
                type="text"
                maxLength={80}
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g., Westlands, Nairobi"
                className="w-full h-11 px-3 rounded-lg border border-[#D4DAD0] bg-[#F8F9F7] text-sm focus:bg-white focus:border-[#1F4432] focus:outline-none"
              />
            </div>
            <div>
              <p className="text-xs font-medium text-[#161B17] mb-2">Preferred currency</p>
              <div className="inline-flex items-center p-1 rounded-lg bg-[#ECEFE9]">
                {(['USD', 'KES'] as CurrencyCode[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onChangeCurrency(code)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                      currency === code ? 'bg-white text-[#161B17] shadow-xs' : 'text-[#5A635B]'
                    }`}
                  >
                    {code === 'USD' ? 'USD ($)' : 'KES (KSh)'}
                  </button>
                ))}
              </div>
            </div>
            {savedNotice && <p className="text-xs text-[#1F4432]">{savedNotice}</p>}
            <button
              type="submit"
              disabled={saving}
              className="w-full min-h-[44px] rounded-lg bg-[#1F4432] text-white text-sm font-medium hover:bg-[#163325] cursor-pointer"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </form>

          <div className="lg:col-span-6 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={onNavigateOrders}
                className="text-left bg-white border border-[#E2E6DF] rounded-xl p-5 hover:border-[#BFC7BA] cursor-pointer"
              >
                <p className="text-xs text-[#5A635B]">My orders</p>
                <p className="mt-1 text-2xl font-semibold text-[#161B17] tabular-nums">
                  {orderCount}
                </p>
              </button>
              <button
                type="button"
                onClick={onNavigateSell}
                className="text-left bg-white border border-[#E2E6DF] rounded-xl p-5 hover:border-[#BFC7BA] cursor-pointer"
              >
                <p className="text-xs text-[#5A635B]">Seller studio</p>
                <p className="mt-1 text-sm font-medium text-[#1F4432]">Manage shop →</p>
              </button>
            </div>

            <div className="bg-white border border-[#E2E6DF] rounded-2xl p-6">
              <h2 className="font-display text-xl font-medium text-[#161B17]">Saved bouquets</h2>
              {favorites.length === 0 ? (
                <p className="mt-3 text-sm text-[#5A635B]">
                  Tap the heart on any arrangement to keep it saved here.
                </p>
              ) : (
                <ul className="mt-4 divide-y divide-[#E2E6DF]">
                  {favorites.map((fav) => (
                    <li key={fav.id} className="py-3 flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#F0F2EE] shrink-0">
                        <SmartImage src={fav.imagePreset} alt={fav.title} fallbackTitle={fav.title} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-[#161B17] truncate">{fav.title}</p>
                        <p className="text-xs text-[#5A635B] tabular-nums">
                          {fav.origin} · {formatMoney(fav.price, currency)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void onRemoveFavorite(fav.id)}
                        aria-label={`Remove ${fav.title} from saved`}
                        className="p-2 text-[#7E887F] hover:text-[#8A3B4E] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
