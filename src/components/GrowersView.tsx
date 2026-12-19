import React from 'react';
import { ArrowRight } from 'lucide-react';
import { GROWER_PROFILES } from '../data/studioCatalog';
import type { FlowerCategory } from '../types';
import { SmartImage } from './SmartImage';

interface GrowersViewProps {
  onShopCategory: (category: FlowerCategory) => void;
  onBecomeSeller: () => void;
}

export const GrowersView: React.FC<GrowersViewProps> = ({
  onShopCategory,
  onBecomeSeller,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-12">
      <div className="border-b border-[#E2E6DF] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#5A635B]">Origin &amp; provenance</p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-medium text-[#161B17]">
            Kenyan flower farms
          </h1>
          <p className="mt-2 text-sm text-[#5A635B] leading-relaxed">
            Meet established flower farms in Kenya's growing regions. These are independently operated farms; Moitalel Flowers does not claim a supply partnership unless one is agreed directly.
          </p>
        </div>
        <button
          type="button"
          onClick={onBecomeSeller}
          className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#1F4432] text-white text-sm font-medium hover:bg-[#163325] transition-colors cursor-pointer shrink-0"
        >
          List Your Farm
        </button>
      </div>

      <div className="space-y-12">
        {GROWER_PROFILES.map((grower, index) => (
          <article
            key={grower.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-12 border-b border-[#E2E6DF] last:border-b-0"
          >
            <div
              className={`lg:col-span-6 aspect-[4/3] rounded-2xl overflow-hidden bg-[#ECEFE9] ${
                index % 2 === 1 ? 'lg:order-2' : ''
              }`}
            >
              <SmartImage
                src={grower.image}
                alt={grower.name}
                fallbackTitle={grower.name}
              />
            </div>

            <div className={`lg:col-span-6 space-y-4 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
              <p className="text-xs text-[#5A635B] tabular-nums">
                {grower.region}, {grower.country} · {grower.elevation} · {grower.harvestSchedule}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#161B17]">
                {grower.name}
              </h2>
              <p className="text-sm font-medium text-[#1F4432]">{grower.specialty}</p>
              <p className="text-sm text-[#5A635B] leading-relaxed max-w-lg">{grower.story}</p>
              {grower.website && (
                <a href={grower.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 min-h-[40px] mr-5 text-sm font-medium text-[#1F4432] underline underline-offset-4 decoration-[#D4DAD0] hover:decoration-[#1F4432]">
                  Official farm website <ArrowRight className="w-4 h-4" />
                </a>
              )}
              <button
                type="button"
                onClick={() => onShopCategory(grower.featuredCategory)}
                className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-medium text-[#161B17] hover:text-[#1F4432] underline underline-offset-4 decoration-[#D4DAD0] hover:decoration-[#1F4432] cursor-pointer"
              >
                <span>Shop {grower.featuredCategory}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
