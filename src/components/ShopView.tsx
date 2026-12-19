import React, { useMemo, useState } from 'react';
import { ArrowRight, Heart, Plus, Search } from 'lucide-react';
import {
  CATEGORY_OPTIONS,
  formatMoney,
  FREE_DELIVERY_THRESHOLD,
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
      <section className="relative overflow-hidden bg-[#F2EEE7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-[0.88fr_1.12fr] gap-8 lg:gap-14 items-center">
            <div className="relative z-10 py-5 md:py-10">
              <p className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#8A3B4E]">
                <span className="w-7 h-px bg-[#8A3B4E]" />
                Grown in Kenya · Made to be remembered
              </p>
              <h1 className="mt-6 font-display text-[clamp(3rem,5.5vw,5.7rem)] font-medium leading-[0.94] tracking-[-0.055em] text-[#26372B]">
                A little beauty,
                <span className="block italic text-[#9A5960]">delivered.</span>
              </h1>
              <p className="mt-6 max-w-md text-sm md:text-base leading-7 text-[#62675E]">
                Thoughtful flowers, gathered from Kenya’s growing regions and arranged for the moments worth celebrating — and the ordinary days worth making special.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href="#catalog" className="inline-flex items-center gap-3 rounded-full bg-[#294333] px-7 py-3.5 text-sm font-medium text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#1E3427]">
                  Explore the collection <ArrowRight className="h-4 w-4" />
                </a>
                <button type="button" onClick={onNavigateSell} className="inline-flex items-center gap-2 rounded-full border border-[#B8B6A9] px-6 py-3.5 text-sm font-medium text-[#354638] transition-colors hover:border-[#294333] hover:bg-white/60">
                  Grow with us
                </button>
              </div>
              <div className="mt-10 flex items-center gap-5 border-t border-[#D9D5CA] pt-5">
                <div>
                  <p className="font-display text-2xl text-[#294333]">01</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-[#77796F]">Local growers</p>
                </div>
                <div className="h-9 w-px bg-[#D9D5CA]" />
                <div>
                  <p className="font-display text-2xl text-[#294333]">02</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-[#77796F]">Made by hand</p>
                </div>
                <div className="h-9 w-px bg-[#D9D5CA]" />
                <div>
                  <p className="font-display text-2xl text-[#294333]">03</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-[#77796F]">Delivered with care</p>
                </div>
              </div>
            </div>
            <div className="relative min-h-[350px] sm:min-h-[470px] lg:min-h-[590px]">
              <div className="absolute inset-0 overflow-hidden rounded-[48%_48%_8px_8px] bg-[#DDD8CC]">
                <SmartImage src={HERO_IMAGE} alt="An abundant hand-tied arrangement of fresh Kenyan flowers" fallbackTitle="Moitalel Flowers" className="h-full w-full object-cover" />
              </div>
              <div className="absolute -bottom-3 left-3 sm:left-8 rounded-2xl border border-white/70 bg-[#FBFAF6]/95 px-5 py-4 shadow-lg backdrop-blur">
                <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8A3B4E]">The Moitalel edit</p>
                <p className="mt-1 font-display text-lg text-[#293B2E]">Flowers with feeling.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-1">
        <div className="grid grid-cols-2 gap-x-6 gap-y-5 border-b border-[#E2E6DF] py-7 md:grid-cols-4 md:gap-8">
          <div><p className="text-sm font-semibold text-[#26372B]">From Kenyan growers</p><p className="mt-1 text-xs leading-5 text-[#77796F]">Closer to the source, fresher by design.</p></div>
          <div><p className="text-sm font-semibold text-[#26372B]">Arranged with care</p><p className="mt-1 text-xs leading-5 text-[#77796F]">Considered colour, texture and balance.</p></div>
          <div><p className="text-sm font-semibold text-[#26372B]">Delivery that fits</p><p className="mt-1 text-xs leading-5 text-[#77796F]">Local delivery options shown on each bloom.</p></div>
          <div><p className="text-sm font-semibold text-[#26372B]">Made for every day</p><p className="mt-1 text-xs leading-5 text-[#77796F]">Gifts, gatherings and a little self-kindness.</p></div>
        </div>
      </section>

      {/* Section 2: Featured Marketplace Collection */}
      <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#161B17]">
              The flower collection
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
                placeholder="Find your flowers..."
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
                  <div className="relative aspect-[4/5] rounded-[18px] overflow-hidden bg-[#ECEFE9]">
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

                  <div className="mt-4 flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.1em] text-[#7A8076]">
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
                      className="font-display text-xl font-medium text-[#26372B] hover:text-[#1F4432] transition-colors text-left truncate cursor-pointer"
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
