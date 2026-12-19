import React, { useMemo, useState } from 'react';
import { ArrowRight, Heart, Plus, Search } from 'lucide-react';
import {
  CATEGORY_OPTIONS,
  formatMoney,
  HERO_IMAGE,
  OCCASION_OPTIONS,
} from '../data/studioCatalog';
import type {
  CurrencyCode,
  FlowerCategory,
  FlowerListing,
  FlowerOccasion,
} from '../types';
import { SmartImage } from './SmartImage';

interface ShopViewProps {
  listings: FlowerListing[];
  loadingListings: boolean;
  currency: CurrencyCode;
  onChangeCurrency: (currency: CurrencyCode) => void;
  favoriteIds: Set<string>;
  onToggleFavorite: (flower: FlowerListing) => void;
  onSelectFlower: (flower: FlowerListing) => void;
  onQuickAdd: (flower: FlowerListing) => void;
  onNavigateSell: () => void;
  onNavigateSubscriptions: () => void;
  onNavigateGrowers: () => void;
  initialCategory?: 'all' | FlowerCategory;
}

export const ShopView: React.FC<ShopViewProps> = ({
  listings,
  loadingListings,
  currency,
  onChangeCurrency,
  favoriteIds,
  onToggleFavorite,
  onSelectFlower,
  onQuickAdd,
  onNavigateSell,
  onNavigateSubscriptions,
  onNavigateGrowers,
  initialCategory = 'all',
}) => {
  const [category, setCategory] = useState<'all' | FlowerCategory>(initialCategory);
  const [occasion, setOccasion] = useState<'all' | FlowerOccasion>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price_asc' | 'price_desc'>('featured');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = listings.filter((item) => {
      if (item.status === 'paused') return false;
      if (category !== 'all' && item.category !== category) return false;
      if (occasion !== 'all' && item.occasion !== occasion) return false;
      if (q) {
        const hay = `${item.title} ${item.origin} ${item.sellerName} ${item.description} ${item.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price_asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price_desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [listings, category, occasion, searchQuery, sortBy]);

  return (
    <div className="space-y-16 md:space-y-24 pb-16">
      {/* Section 1: Editorial Storefront Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 md:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center py-2 lg:py-10">
            <p className="text-xs font-medium text-[#5A635B] tracking-wide">
              Farm-direct marketplace · iOS, Android &amp; Web
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.4rem,4.4vw,3.85rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#161B17]">
              Highland flowers, straight from grower to table.
            </h1>
            <p className="mt-5 text-[15px] md:text-base text-[#5A635B] leading-relaxed max-w-md">
              Order dawn-harvested bouquets, letterbox stems, and living orchids from independent florists—or open your own shop to sell fresh arrangements locally.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#catalog"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-lg bg-[#1F4432] text-white text-sm font-medium hover:bg-[#163325] transition-colors whitespace-nowrap shrink-0"
              >
                Shop Arrangements
              </a>
              <button
                type="button"
                onClick={onNavigateSell}
                className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-[#161B17] hover:text-[#1F4432] underline underline-offset-4 decoration-[#D4DAD0] hover:decoration-[#1F4432] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Sell Your Flowers</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-[#ECEFE9] aspect-[16/10] lg:aspect-auto lg:min-h-[480px]">
            <SmartImage
              src={HERO_IMAGE}
              alt="Sculptural arrangement of highland cream garden roses, blush ranunculus, white delphinium, and silver eucalyptus"
              fallbackTitle="Moitalel Flowers"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Full-width 4-column quiet marketplace assurance strip below hero split */}
        <div className="mt-10 pt-7 border-t border-[#E2E6DF] grid grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
          <div>
            <p className="font-medium text-[#161B17]">Dawn-cut freshness</p>
            <p className="mt-1 text-xs text-[#5A635B]">Graded and hydrated within 4 hours</p>
          </div>
          <div>
            <p className="font-medium text-[#161B17]">Same-day local couriers</p>
            <p className="mt-1 text-xs text-[#5A635B]">Free delivery on orders over {formatMoney(75, currency)}</p>
          </div>
          <div>
            <p className="font-medium text-[#161B17]">Independent growers</p>
            <p className="mt-1 text-xs text-[#5A635B]">Buy directly or list your own harvest</p>
          </div>
          <div>
            <p className="font-medium text-[#161B17]">Flexible subscriptions</p>
            <p className="mt-1 text-xs text-[#5A635B]">Pause, skip, or change cadence anytime</p>
          </div>
        </div>
      </section>

      {/* Section 2: Featured Marketplace Collection */}
      <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#161B17]">
              Seasonal Collection
            </h2>
            <p className="mt-1 text-sm text-[#5A635B] tabular-nums">
              {filtered.length} {filtered.length === 1 ? 'arrangement' : 'arrangements'} ready to order
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:flex-initial">
              <Search className="w-4 h-4 text-[#7E887F] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search blooms or origin..."
                aria-label="Search flowers"
                className="w-full sm:w-56 h-10 pl-9 pr-3 rounded-lg border border-[#D4DAD0] bg-white text-sm text-[#161B17] placeholder:text-[#7E887F] focus:border-[#1F4432] focus:outline-none"
              />
            </div>

            <select
              value={occasion}
              onChange={(e) => setOccasion(e.target.value as 'all' | FlowerOccasion)}
              aria-label="Filter by occasion"
              className="h-10 px-3 rounded-lg border border-[#D4DAD0] bg-white text-sm text-[#161B17] focus:border-[#1F4432] focus:outline-none cursor-pointer"
            >
              {OCCASION_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'featured' | 'price_asc' | 'price_desc')}
              aria-label="Sort arrangements"
              className="h-10 px-3 rounded-lg border border-[#D4DAD0] bg-white text-sm text-[#161B17] focus:border-[#1F4432] focus:outline-none cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>

            <div className="inline-flex items-center p-1 rounded-lg bg-[#ECEFE9]" role="group" aria-label="Currency selector">
              {(['USD', 'KES'] as CurrencyCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeCurrency(code)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    currency === code
                      ? 'bg-white text-[#161B17] shadow-xs'
                      : 'text-[#5A635B] hover:text-[#161B17]'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Category Filter Segmented Tabs */}
        <div className="mt-6 flex items-center gap-1.5 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          {CATEGORY_OPTIONS.map((opt) => {
            const active = category === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setCategory(opt.id)}
                className={`min-h-[38px] px-4 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1F4432] text-white'
                    : 'bg-white border border-[#E2E6DF] text-[#5A635B] hover:text-[#161B17] hover:border-[#BFC7BA]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {loadingListings ? (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="animate-pulse">
                <div className="aspect-[4/3] rounded-xl bg-[#E8ECE5]" />
                <div className="mt-3 h-3 w-32 bg-[#E8ECE5] rounded" />
                <div className="mt-2 h-5 w-48 bg-[#E8ECE5] rounded" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-12 py-16 text-center bg-white border border-[#E2E6DF] rounded-2xl">
            <p className="font-display text-xl text-[#161B17]">No matching blooms found</p>
            <p className="mt-2 text-sm text-[#5A635B]">
              Try resetting your filters or list a fresh arrangement in the Seller Studio.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setOccasion('all');
                setSearchQuery('');
              }}
              className="mt-5 px-5 py-2.5 rounded-lg bg-[#1F4432] text-white text-sm font-medium hover:bg-[#163325] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 md:gap-x-8">
            {filtered.map((flower) => {
              const saved = favoriteIds.has(flower.id);
              const soldOut = flower.status === 'sold_out' || flower.stock <= 0;
              return (
                <article key={flower.id} className="group flex flex-col">
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#ECEFE9]">
                    <button
                      type="button"
                      onClick={() => onSelectFlower(flower)}
                      className="block w-full h-full cursor-pointer text-left"
                      aria-label={`View details for ${flower.title}`}
                    >
                      <SmartImage
                        src={flower.imagePreset}
                        alt={flower.title}
                        fallbackTitle={flower.title}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(flower)}
                      aria-label={saved ? `Remove ${flower.title} from saved` : `Save ${flower.title}`}
                      className={`absolute top-3 right-3 min-h-[38px] min-w-[38px] flex items-center justify-center rounded-full backdrop-blur-sm transition-colors cursor-pointer ${
                        saved
                          ? 'bg-white text-[#8A3B4E]'
                          : 'bg-white/85 text-[#5A635B] hover:text-[#161B17]'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between gap-2 text-xs text-[#5A635B]">
                    <span className="truncate">
                      {flower.origin} · {flower.stemCount} stems
                    </span>
                    <span className="shrink-0">
                      {soldOut ? 'Sold out' : flower.deliveryWindow}
                    </span>
                  </div>

                  <div className="mt-1 flex items-baseline justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectFlower(flower)}
                      className="font-display text-lg font-medium text-[#161B17] hover:text-[#1F4432] transition-colors text-left truncate cursor-pointer"
                    >
                      {flower.title}
                    </button>
                    <span className="text-[15px] font-semibold text-[#161B17] tabular-nums shrink-0">
                      {formatMoney(flower.price, currency)}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-3 pt-3 border-t border-[#E2E6DF]">
                    <span className="text-xs text-[#5A635B] truncate">{flower.sellerName}</span>
                    <button
                      type="button"
                      disabled={soldOut}
                      onClick={() => onQuickAdd(flower)}
                      className="inline-flex items-center gap-1 min-h-[34px] px-3 py-1.5 rounded-md text-xs font-medium text-[#1F4432] bg-[#1F4432]/8 hover:bg-[#1F4432] hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{soldOut ? 'Unavailable' : 'Quick Add'}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Section 3: Two-Sided Marketplace Story & Subscriptions Band */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-[#E2E6DF] pt-14 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <div className="bg-white border border-[#E2E6DF] rounded-2xl p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#5A635B]">Weekly, bi-weekly &amp; monthly</p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-[#161B17]">
                Fresh flowers on your schedule
              </h3>
              <p className="mt-3 text-sm text-[#5A635B] leading-relaxed">
                Choose your palette, stem volume, and cadence. Inspired by the world’s favorite letterbox flower clubs, every box arrives with care notes and saves up to 15%.
              </p>
            </div>
            <div className="mt-6">
              <button
                type="button"
                onClick={onNavigateSubscriptions}
                className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-lg bg-[#1F4432] text-white text-sm font-medium hover:bg-[#163325] transition-colors cursor-pointer"
              >
                Explore Subscriptions
              </button>
            </div>
          </div>

          <div className="bg-[#F0F2EE] rounded-2xl p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#5A635B]">For growers &amp; independent florists</p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-[#161B17]">
                Sell your harvest on Moitalel Flowers
              </h3>
              <p className="mt-3 text-sm text-[#5A635B] leading-relaxed">
                Publish arrangements in under a minute, manage stock across mobile and desktop, and fulfill buyer orders directly from your Seller Studio.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onNavigateSell}
                className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-lg bg-[#161B17] text-white text-sm font-medium hover:bg-[#2B332C] transition-colors cursor-pointer"
              >
                Open Seller Studio
              </button>
              <button
                type="button"
                onClick={onNavigateGrowers}
                className="text-sm font-medium text-[#161B17] underline underline-offset-4 decoration-[#C8CFC4] hover:decoration-[#161B17] cursor-pointer"
              >
                Meet partner farms
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
