import React, { useState } from 'react';
import { Check, Heart, Minus, Plus, X } from 'lucide-react';
import {
  computeBouquetPrice,
  formatMoney,
  SIZE_MULTIPLIERS,
  VASE_ADDON_PRICE,
} from '../data/studioCatalog';
import type { BouquetSize, CurrencyCode, FlowerListing } from '../types';
import { SmartImage } from './SmartImage';

interface ProductDetailModalProps {
  flower: FlowerListing;
  currency: CurrencyCode;
  isFavorite: boolean;
  onToggleFavorite: (flower: FlowerListing) => void;
  onAddToCart: (payload: {
    flower: FlowerListing;
    size: BouquetSize;
    vaseAdded: boolean;
    quantity: number;
    giftNote: string;
  }) => void;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  flower,
  currency,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onClose,
}) => {
  const [size, setSize] = useState<BouquetSize>('standard');
  const [vaseAdded, setVaseAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [giftNote, setGiftNote] = useState('');

  const unitPrice = computeBouquetPrice(flower.price, size, vaseAdded);
  const total = unitPrice * quantity;
  const maxQty = Math.max(1, Math.min(20, flower.stock || 1));

  const handleSubmit = () => {
    onAddToCart({
      flower,
      size,
      vaseAdded,
      quantity,
      giftNote: giftNote.trim().slice(0, 280),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/50 backdrop-blur-sm md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] bg-white rounded-t-3xl md:rounded-2xl overflow-hidden flex flex-col md:grid md:grid-cols-12 border border-[#E2E6DF] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag handle on mobile */}
        <div className="md:hidden pt-3 pb-1 bg-white">
          <div className="w-10 h-1 bg-[#D4DAD0] rounded-full mx-auto" />
        </div>

        {/* Left Image Column */}
        <div className="md:col-span-6 bg-[#F0F2EE] relative max-h-64 md:max-h-none overflow-hidden">
          <SmartImage
            src={flower.imagePreset}
            alt={flower.title}
            fallbackTitle={flower.title}
            className="w-full h-full object-cover md:min-h-[540px]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close arrangement details"
            className="md:hidden absolute top-3 right-3 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full bg-white/90 text-[#161B17] shadow-sm"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Right Contiguous Purchase Module */}
        <div className="md:col-span-6 flex flex-col max-h-[calc(92vh-16rem)] md:max-h-[90vh]">
          <div className="overflow-y-auto p-5 sm:p-7 flex-1">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#5A635B]">
                  <span>{flower.origin}</span>
                  <span aria-hidden="true">·</span>
                  <span>{flower.sellerName}</span>
                </div>
                <h2
                  id="pdp-title"
                  className="mt-1.5 font-display text-2xl sm:text-3xl font-medium text-[#161B17] leading-tight"
                >
                  {flower.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close arrangement details"
                className="hidden md:flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[#5A635B] hover:bg-[#F0F2EE] hover:text-[#161B17] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-3 flex items-baseline justify-between gap-4 pb-4 border-b border-[#E2E6DF]">
              <p className="text-2xl font-semibold text-[#161B17] tabular-nums">
                {formatMoney(unitPrice, currency)}
              </p>
              <p className="text-xs text-[#5A635B] tabular-nums">
                {flower.stemCount} stems · {flower.freshnessDays}-day life · {flower.stock} left
              </p>
            </div>

            <p className="mt-4 text-sm text-[#5A635B] leading-relaxed">{flower.description}</p>

            {/* Size Selector */}
            <div className="mt-6">
              <p className="text-xs font-medium text-[#161B17] mb-2.5">Select proportion</p>
              <div className="grid grid-cols-3 gap-2">
                {(['standard', 'deluxe', 'grand'] as BouquetSize[]).map((option) => {
                  const info = SIZE_MULTIPLIERS[option];
                  const active = size === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSize(option)}
                      className={`p-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-[#1F4432] bg-[#1F4432]/5'
                          : 'border-[#E2E6DF] bg-white hover:border-[#BFC7BA]'
                      }`}
                    >
                      <span className="block text-sm font-medium text-[#161B17]">{info.label}</span>
                      <span className="block text-[11px] text-[#5A635B] mt-0.5 tabular-nums">
                        {formatMoney(Math.round(flower.price * info.factor), currency)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Vase Add-On */}
            <div className="mt-5">
              <button
                type="button"
                onClick={() => setVaseAdded((prev) => !prev)}
                className={`w-full flex items-center justify-between gap-3 p-3.5 rounded-lg border transition-colors cursor-pointer ${
                  vaseAdded
                    ? 'border-[#1F4432] bg-[#1F4432]/5'
                    : 'border-[#E2E6DF] bg-white hover:border-[#BFC7BA]'
                }`}
              >
                <div className="text-left">
                  <p className="text-sm font-medium text-[#161B17]">Pair with matte stoneware vase</p>
                  <p className="text-xs text-[#5A635B]">Hand-thrown neutral ceramic vessel</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-sm font-medium text-[#161B17] tabular-nums">
                    +{formatMoney(VASE_ADDON_PRICE, currency)}
                  </span>
                  <span
                    className={`w-5 h-5 rounded-md border flex items-center justify-center ${
                      vaseAdded
                        ? 'bg-[#1F4432] border-[#1F4432] text-white'
                        : 'border-[#BFC7BA] bg-white'
                    }`}
                  >
                    {vaseAdded && <Check className="w-3.5 h-3.5" />}
                  </span>
                </div>
              </button>
            </div>

            {/* Handwritten Note */}
            <div className="mt-5">
              <label htmlFor="pdp-gift-note" className="block text-xs font-medium text-[#161B17] mb-1.5">
                Handwritten card note (optional)
              </label>
              <textarea
                id="pdp-gift-note"
                rows={2}
                maxLength={280}
                value={giftNote}
                onChange={(e) => setGiftNote(e.target.value)}
                placeholder="Write a message to print on cotton stationery..."
                className="w-full rounded-lg border border-[#D4DAD0] bg-[#F8F9F7] px-3 py-2 text-sm text-[#161B17] placeholder:text-[#7E887F] focus:bg-white focus:border-[#1F4432] focus:outline-none"
              />
            </div>

            {/* Stems & Care Details */}
            {(flower.stems?.length || flower.careTip) && (
              <div className="mt-5 pt-5 border-t border-[#E2E6DF] space-y-3">
                {flower.stems && flower.stems.length > 0 && (
                  <div>
                    <p className="text-xs font-medium text-[#161B17]">Inside this arrangement</p>
                    <p className="mt-1 text-xs text-[#5A635B] leading-relaxed">
                      {flower.stems.join(' · ')}
                    </p>
                  </div>
                )}
                {flower.careTip && (
                  <div>
                    <p className="text-xs font-medium text-[#161B17]">Freshness care</p>
                    <p className="mt-1 text-xs text-[#5A635B] leading-relaxed">{flower.careTip}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sticky Purchase Bar */}
          <div className="border-t border-[#E2E6DF] bg-white p-4 sm:px-7 flex items-center gap-3 pb-safe">
            <div className="inline-flex items-center border border-[#D4DAD0] rounded-lg h-11 shrink-0">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-9 h-full flex items-center justify-center text-[#161B17] hover:bg-[#F0F2EE] cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-7 text-center text-sm font-medium tabular-nums">{quantity}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
                className="w-9 h-full flex items-center justify-center text-[#161B17] hover:bg-[#F0F2EE] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={flower.stock <= 0}
              className="flex-1 min-h-[44px] px-4 rounded-lg bg-[#1F4432] text-white text-sm font-medium hover:bg-[#163325] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer tabular-nums whitespace-nowrap"
            >
              {flower.stock <= 0 ? 'Sold Out' : `Add to Bag · ${formatMoney(total, currency)}`}
            </button>

            <button
              type="button"
              onClick={() => onToggleFavorite(flower)}
              aria-label={isFavorite ? 'Remove from saved' : 'Save arrangement'}
              className={`min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                isFavorite
                  ? 'border-[#8A3B4E] bg-[#8A3B4E]/5 text-[#8A3B4E]'
                  : 'border-[#D4DAD0] text-[#5A635B] hover:text-[#161B17]'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
