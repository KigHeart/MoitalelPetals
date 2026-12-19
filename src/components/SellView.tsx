import React, { useState } from 'react';
import { PackageCheck, Pause, Play, Trash2 } from 'lucide-react';
import {
  formatMoney,
  IMAGE_PRESETS,
} from '../data/studioCatalog';
import type {
  CurrencyCode,
  FlowerCategory,
  FlowerListing,
  FlowerOccasion,
  FlowerOrder,
  OrderStatus,
} from '../types';
import { SmartImage } from './SmartImage';

interface SellViewProps {
  isSignedIn: boolean;
  userId: string | null;
  defaultSellerName: string;
  defaultOrigin: string;
  currency: CurrencyCode;
  myListings: FlowerListing[];
  incomingOrders: FlowerOrder[];
  onSignIn: () => Promise<void>;
  onCreateListing: (payload: {
    title: string;
    sellerName: string;
    origin: string;
    description: string;
    category: FlowerCategory;
    occasion: FlowerOccasion;
    price: number;
    stemCount: number;
    freshnessDays: number;
    stock: number;
    deliveryWindow: string;
    imagePreset: string;
  }) => Promise<void>;
  onToggleListingStatus: (listing: FlowerListing) => Promise<void>;
  onDeleteListing: (listingId: string) => Promise<void>;
  onUpdateOrderStatus: (orderId: string, nextStatus: OrderStatus) => Promise<void>;
}

const NEXT_STATUS_LABEL: Partial<Record<OrderStatus, { next: OrderStatus; label: string }>> = {
  confirmed: { next: 'preparing', label: 'Start Preparing' },
  preparing: { next: 'out_for_delivery', label: 'Dispatch Courier' },
  out_for_delivery: { next: 'delivered', label: 'Mark Delivered' },
};

export const SellView: React.FC<SellViewProps> = ({
  isSignedIn,
  defaultSellerName,
  defaultOrigin,
  currency,
  myListings,
  incomingOrders,
  onSignIn,
  onCreateListing,
  onToggleListingStatus,
  onDeleteListing,
  onUpdateOrderStatus,
}) => {
  const [title, setTitle] = useState('');
  const [sellerName, setSellerName] = useState(defaultSellerName || '');
  const [origin, setOrigin] = useState(defaultOrigin || 'Naivasha Highlands, KE');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<FlowerCategory>('bouquets');
  const [occasion, setOccasion] = useState<FlowerOccasion>('everyday');
  const [price, setPrice] = useState('2500');
  const [stemCount, setStemCount] = useState('16');
  const [freshnessDays, setFreshnessDays] = useState('10');
  const [stock, setStock] = useState('12');
  const [deliveryWindow, setDeliveryWindow] = useState('Same-day · 2–5 hrs');
  const [imagePreset, setImagePreset] = useState<string>(IMAGE_PRESETS[0].url);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!isSignedIn) {
      await onSignIn();
      return;
    }

    const parsedPrice = Number(price);
    const parsedStems = Math.round(Number(stemCount));
    const parsedFresh = Math.round(Number(freshnessDays));
    const parsedStock = Math.round(Number(stock));

    if (title.trim().length < 2) {
      setError('Give your arrangement a descriptive title.');
      return;
    }
    if (description.trim().length < 6) {
      setError('Add a short description noting stems, scent, or care.');
      return;
    }
    if (!Number.isFinite(parsedPrice) || parsedPrice < 100 || parsedPrice > 500000) {
      setError('Price must be between KSh 100 and KSh 500,000.');
      return;
    }

    setSubmitting(true);
    try {
      await onCreateListing({
        title: title.trim(),
        sellerName: (sellerName.trim() || defaultSellerName || 'Independent Grower').slice(0, 80),
        origin: origin.trim().slice(0, 80),
        description: description.trim().slice(0, 500),
        category,
        occasion,
        price: parsedPrice,
        stemCount: Math.max(1, Math.min(200, parsedStems || 12)),
        freshnessDays: Math.max(1, Math.min(365, parsedFresh || 10)),
        stock: Math.max(1, Math.min(500, parsedStock || 1)),
        deliveryWindow: deliveryWindow.trim().slice(0, 40) || 'Same-day courier',
        imagePreset,
      });
      setTitle('');
      setDescription('');
      setSuccess('Listing published live to the Moitalel Flowers marketplace.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to publish listing.');
    } finally {
      setSubmitting(false);
    }
  };

  const activeRevenue = incomingOrders
    .filter((o) => o.status !== 'cancelled')
    .reduce((sum, o) => sum + o.totalPrice, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E2E6DF] pb-6">
        <div>
          <p className="text-xs font-medium text-[#5A635B]">Seller Studio</p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-medium text-[#161B17]">
            List &amp; sell your flowers
          </h1>
          <p className="mt-2 text-sm text-[#5A635B] max-w-xl">
            Publish fresh bouquets, single-origin bunches, or potted orchids directly to shoppers across web, iOS, and Android.
          </p>
        </div>
        {!isSignedIn && (
          <button
            type="button"
            onClick={() => void onSignIn()}
            className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#1F4432] text-white text-sm font-medium hover:bg-[#163325] transition-colors cursor-pointer shrink-0"
          >
            Sign in with Google to Sell
          </button>
        )}
      </div>

      {/* Seller Summary Metrics */}
      {isSignedIn && (
        <div className="grid grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-white border border-[#E2E6DF] rounded-xl p-5">
            <p className="text-xs text-[#5A635B]">Active listings</p>
            <p className="mt-1 text-2xl font-semibold text-[#161B17] tabular-nums">
              {myListings.filter((l) => l.status === 'active').length}
            </p>
          </div>
          <div className="bg-white border border-[#E2E6DF] rounded-xl p-5">
            <p className="text-xs text-[#5A635B]">Buyer orders</p>
            <p className="mt-1 text-2xl font-semibold text-[#161B17] tabular-nums">
              {incomingOrders.length}
            </p>
          </div>
          <div className="bg-white border border-[#E2E6DF] rounded-xl p-5">
            <p className="text-xs text-[#5A635B]">Order value</p>
            <p className="mt-1 text-2xl font-semibold text-[#161B17] tabular-nums">
              {formatMoney(activeRevenue, currency)}
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Publish New Arrangement Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-6 bg-white border border-[#E2E6DF] rounded-2xl p-6 sm:p-7 space-y-5"
        >
          <div>
            <h2 className="font-display text-xl font-medium text-[#161B17]">
              Publish a new arrangement
            </h2>
            <p className="mt-1 text-xs text-[#5A635B]">
              Enter your selling price in Kenyan Shillings (KSh) for local buyers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="sell-title" className="block text-xs font-medium text-[#161B17] mb-1">
                Bouquet title
              </label>
              <input
                id="sell-title"
                type="text"
                required
                maxLength={80}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Sunset Peony & Olive Bundle"
                className="w-full h-11 px-3 rounded-lg border border-[#D4DAD0] bg-[#F8F9F7] text-sm focus:bg-white focus:border-[#1F4432] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="sell-shop" className="block text-xs font-medium text-[#161B17] mb-1">
                Shop or grower name
              </label>
              <input
                id="sell-shop"
                type="text"
                required
                maxLength={80}
                value={sellerName}
                onChange={(e) => setSellerName(e.target.value)}
                placeholder="Your flower studio"
                className="w-full h-11 px-3 rounded-lg border border-[#D4DAD0] bg-[#F8F9F7] text-sm focus:bg-white focus:border-[#1F4432] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="sell-origin" className="block text-xs font-medium text-[#161B17] mb-1">
                Farm / origin location
              </label>
              <input
                id="sell-origin"
                type="text"
                required
                maxLength={80}
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                placeholder="Limuru, KE"
                className="w-full h-11 px-3 rounded-lg border border-[#D4DAD0] bg-[#F8F9F7] text-sm focus:bg-white focus:border-[#1F4432] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="sell-cat" className="block text-xs font-medium text-[#161B17] mb-1">
                Category
              </label>
              <select
                id="sell-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as FlowerCategory)}
                className="w-full h-11 px-3 rounded-lg border border-[#D4DAD0] bg-[#F8F9F7] text-sm focus:bg-white focus:border-[#1F4432] focus:outline-none"
              >
                <option value="bouquets">Bouquets</option>
                <option value="roses">Roses</option>
                <option value="wildflowers">Wildflowers</option>
                <option value="orchids">Orchids</option>
                <option value="letterbox">Letterbox</option>
                <option value="dried">Dried</option>
              </select>
            </div>

            <div>
              <label htmlFor="sell-occ" className="block text-xs font-medium text-[#161B17] mb-1">
                Occasion
              </label>
              <select
                id="sell-occ"
                value={occasion}
                onChange={(e) => setOccasion(e.target.value as FlowerOccasion)}
                className="w-full h-11 px-3 rounded-lg border border-[#D4DAD0] bg-[#F8F9F7] text-sm focus:bg-white focus:border-[#1F4432] focus:outline-none"
              >
                <option value="everyday">Everyday</option>
                <option value="birthday">Birthday</option>
                <option value="anniversary">Anniversary</option>
                <option value="home">For the Home</option>
                <option value="wedding">Wedding</option>
                <option value="sympathy">Sympathy</option>
              </select>
            </div>

            <div>
              <label htmlFor="sell-price" className="block text-xs font-medium text-[#161B17] mb-1">
                Price (KSh)
              </label>
              <input
                id="sell-price"
                type="number"
                min={100}
                max={500000}
                step={50}
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full h-11 px-3 rounded-lg border border-[#D4DAD0] bg-[#F8F9F7] text-sm tabular-nums focus:bg-white focus:border-[#1F4432] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="sell-stock" className="block text-xs font-medium text-[#161B17] mb-1">
                Available stock
              </label>
              <input
                id="sell-stock"
                type="number"
                min={1}
                max={500}
                required
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="w-full h-11 px-3 rounded-lg border border-[#D4DAD0] bg-[#F8F9F7] text-sm tabular-nums focus:bg-white focus:border-[#1F4432] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="sell-stems" className="block text-xs font-medium text-[#161B17] mb-1">
                Stem count
              </label>
              <input
                id="sell-stems"
                type="number"
                min={1}
                max={200}
                required
                value={stemCount}
                onChange={(e) => setStemCount(e.target.value)}
                className="w-full h-11 px-3 rounded-lg border border-[#D4DAD0] bg-[#F8F9F7] text-sm tabular-nums focus:bg-white focus:border-[#1F4432] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="sell-fresh" className="block text-xs font-medium text-[#161B17] mb-1">
                Vase life (days)
              </label>
              <input
                id="sell-fresh"
                type="number"
                min={1}
                max={365}
                required
                value={freshnessDays}
                onChange={(e) => setFreshnessDays(e.target.value)}
                className="w-full h-11 px-3 rounded-lg border border-[#D4DAD0] bg-[#F8F9F7] text-sm tabular-nums focus:bg-white focus:border-[#1F4432] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="sell-window" className="block text-xs font-medium text-[#161B17] mb-1">
                Delivery window
              </label>
              <input
                id="sell-window"
                type="text"
                required
                maxLength={40}
                value={deliveryWindow}
                onChange={(e) => setDeliveryWindow(e.target.value)}
                placeholder="Same-day · 2–5 hrs"
                className="w-full h-11 px-3 rounded-lg border border-[#D4DAD0] bg-[#F8F9F7] text-sm focus:bg-white focus:border-[#1F4432] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="sell-desc" className="block text-xs font-medium text-[#161B17] mb-1">
                Description &amp; stem notes
              </label>
              <textarea
                id="sell-desc"
                rows={3}
                required
                maxLength={500}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe included stems, fragrance, wrapping, and harvest timing..."
                className="w-full px-3 py-2 rounded-lg border border-[#D4DAD0] bg-[#F8F9F7] text-sm focus:bg-white focus:border-[#1F4432] focus:outline-none"
              />
            </div>
          </div>

          {/* Studio Photo Selector */}
          <div>
            <p className="text-xs font-medium text-[#161B17] mb-2">Choose showcase photo</p>
            <div className="grid grid-cols-3 gap-2.5">
              {IMAGE_PRESETS.map((preset) => {
                const selected = imagePreset === preset.url;
                return (
                  <button
                    key={preset.url}
                    type="button"
                    title={preset.label}
                    onClick={() => setImagePreset(preset.url)}
                    aria-label={preset.label}
                    className={`aspect-[4/3] rounded-lg overflow-hidden border-2 transition-colors cursor-pointer ${
                      selected ? 'border-[#1F4432]' : 'border-transparent opacity-80 hover:opacity-100'
                    }`}
                  >
                    <SmartImage src={preset.url} alt={preset.label} />
                  </button>
                );
              })}
            </div>
          </div>

          {error && (
            <p role="alert" className="text-xs text-[#8A3B4E] bg-[#8A3B4E]/10 px-3 py-2 rounded-lg">
              {error}
            </p>
          )}
          {success && (
            <p role="status" className="text-xs text-[#1F4432] bg-[#1F4432]/10 px-3 py-2 rounded-lg">
              {success}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-[46px] rounded-lg bg-[#1F4432] text-white text-sm font-medium hover:bg-[#163325] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {isSignedIn
              ? submitting
                ? 'Publishing...'
                : 'Publish Live Listing'
              : 'Sign in & Publish'}
          </button>
        </form>

        {/* Right Column: Active Listings & Incoming Orders */}
        <div className="lg:col-span-6 space-y-8">
          <section className="bg-white border border-[#E2E6DF] rounded-2xl p-6">
            <h2 className="font-display text-xl font-medium text-[#161B17]">Your listings</h2>
            {!isSignedIn ? (
              <p className="mt-3 text-sm text-[#5A635B]">
                Sign in to manage your published arrangements and inventory.
              </p>
            ) : myListings.length === 0 ? (
              <p className="mt-3 text-sm text-[#5A635B]">
                You haven’t published any flowers yet. Create your first listing using the form.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-[#E2E6DF]">
                {myListings.map((item) => (
                  <li key={item.id} className="py-4 flex items-center gap-4">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-[#F0F2EE] shrink-0">
                      <SmartImage src={item.imagePreset} alt={item.title} fallbackTitle={item.title} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#161B17] truncate">{item.title}</p>
                      <p className="text-xs text-[#5A635B] mt-0.5 tabular-nums">
                        {formatMoney(item.price, currency)} · {item.stock} in stock · {item.status}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => void onToggleListingStatus(item)}
                        aria-label={item.status === 'active' ? 'Pause listing' : 'Activate listing'}
                        className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg border border-[#E2E6DF] text-[#5A635B] hover:text-[#161B17] hover:bg-[#F0F2EE] cursor-pointer"
                      >
                        {item.status === 'active' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => void onDeleteListing(item.id)}
                        aria-label={`Delete ${item.title}`}
                        className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg border border-[#E2E6DF] text-[#5A635B] hover:text-[#8A3B4E] hover:bg-[#8A3B4E]/5 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="bg-white border border-[#E2E6DF] rounded-2xl p-6">
            <h2 className="font-display text-xl font-medium text-[#161B17]">Incoming orders</h2>
            {!isSignedIn ? (
              <p className="mt-3 text-sm text-[#5A635B]">
                Sign in to view and fulfill orders placed for your listings.
              </p>
            ) : incomingOrders.length === 0 ? (
              <p className="mt-3 text-sm text-[#5A635B]">
                No orders yet. When buyers order your flowers, they’ll appear here for fulfillment.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-[#E2E6DF]">
                {incomingOrders.map((order) => {
                  const action = NEXT_STATUS_LABEL[order.status];
                  return (
                    <li key={order.id} className="py-4 space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-medium text-[#161B17]">
                            {order.flowerTitle} × {order.quantity}
                          </p>
                          <p className="text-xs text-[#5A635B] mt-0.5">
                            {order.recipientName} · {order.deliveryDate} · {order.status.replace(/_/g, ' ')}
                          </p>
                        </div>
                        <span className="text-sm font-semibold text-[#161B17] tabular-nums">
                          {formatMoney(order.totalPrice, currency)}
                        </span>
                      </div>
                      <p className="text-xs text-[#5A635B]">{order.deliveryAddress} · {order.recipientPhone}</p>
                      {action && (
                        <button
                          type="button"
                          onClick={() => void onUpdateOrderStatus(order.id, action.next)}
                          className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 rounded-lg bg-[#1F4432] text-white text-xs font-medium hover:bg-[#163325] cursor-pointer"
                        >
                          <PackageCheck className="w-3.5 h-3.5" />
                          <span>{action.label}</span>
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
