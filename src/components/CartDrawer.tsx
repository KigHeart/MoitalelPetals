import React, { useState } from 'react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import {
  DELIVERY_FEE,
  formatMoney,
  FREE_DELIVERY_THRESHOLD,
  SIZE_MULTIPLIERS,
} from '../data/studioCatalog';
import type { CartItem, CurrencyCode, PaymentMethod } from '../types';
import { SmartImage } from './SmartImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  currency: CurrencyCode;
  isSignedIn: boolean;
  userDisplayName: string;
  userLocation: string;
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onSignIn: () => Promise<void>;
  onPlaceOrders: (details: {
    recipientName: string;
    recipientPhone: string;
    deliveryAddress: string;
    deliveryDate: string;
    paymentMethod: PaymentMethod;
  }) => Promise<string[]>;
  onViewOrders: () => void;
}

function getTomorrowIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  currency,
  isSignedIn,
  userDisplayName,
  userLocation,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onSignIn,
  onPlaceOrders,
  onViewOrders,
}) => {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [recipientName, setRecipientName] = useState(userDisplayName || '');
  const [recipientPhone, setRecipientPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState(userLocation || '');
  const [deliveryDate, setDeliveryDate] = useState(getTomorrowIso());
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('mpesa_on_delivery');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmedIds, setConfirmedIds] = useState<string[]>([]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const deliveryFee = items.length === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const grandTotal = subtotal + deliveryFee;

  const handleClose = () => {
    setError('');
    if (step === 'confirmed') {
      setStep('bag');
      setConfirmedIds([]);
    }
    onClose();
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!isSignedIn) {
      try {
        await onSignIn();
      } catch {
        setError('Please sign in with Google to complete your order.');
      }
      return;
    }

    if (recipientName.trim().length < 2) {
      setError('Enter the recipient’s name.');
      return;
    }
    if (recipientPhone.trim().length < 5) {
      setError('Enter a reachable phone number for the courier.');
      return;
    }
    if (deliveryAddress.trim().length < 5) {
      setError('Enter the full street address or estate for delivery.');
      return;
    }

    setSubmitting(true);
    try {
      const ids = await onPlaceOrders({
        recipientName: recipientName.trim(),
        recipientPhone: recipientPhone.trim(),
        deliveryAddress: deliveryAddress.trim(),
        deliveryDate,
        paymentMethod,
      });
      setConfirmedIds(ids);
      setStep('confirmed');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to place order right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col border-l border-[#E2E6DF] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 h-16 border-b border-[#E2E6DF] shrink-0">
          <h2 className="font-display text-xl font-medium text-[#161B17]">
            {step === 'bag'
              ? `Your Bag (${items.reduce((s, i) => s + i.quantity, 0)})`
              : step === 'checkout'
              ? 'Delivery & Payment'
              : 'Order Confirmed'}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close bag"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#5A635B] hover:bg-[#F0F2EE] hover:text-[#161B17] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="w-12 h-12 text-[#1F4432] mx-auto stroke-[1.5]" />
              <h3 className="mt-4 font-display text-2xl font-medium text-[#161B17]">
                Fresh stems reserved
              </h3>
              <p className="mt-2 text-sm text-[#5A635B] leading-relaxed">
                Your order has been saved and shared with the grower. Payment is settled upon delivery or confirmation.
              </p>
              <div className="mt-6 border-t border-b border-[#E2E6DF] py-3 text-xs text-[#5A635B] space-y-1 tabular-nums">
                {confirmedIds.map((id) => (
                  <p key={id}>Reference: #{id.slice(0, 10).toUpperCase()}</p>
                ))}
                <p>Delivery date: {deliveryDate}</p>
              </div>
              <div className="mt-6 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    handleClose();
                    onViewOrders();
                  }}
                  className="w-full min-h-[44px] rounded-lg bg-[#1F4432] text-white text-sm font-medium hover:bg-[#163325] transition-colors cursor-pointer"
                >
                  Track Orders
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full min-h-[44px] rounded-lg border border-[#D4DAD0] text-sm font-medium text-[#161B17] hover:bg-[#F0F2EE] transition-colors cursor-pointer"
                >
                  Continue Browsing
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-xl text-[#161B17]">Your bag is empty</p>
              <p className="mt-2 text-sm text-[#5A635B]">
                Explore highland garden roses, wildflower bunches, or dried stems to begin.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 px-5 py-2.5 rounded-lg bg-[#1F4432] text-white text-sm font-medium hover:bg-[#163325] transition-colors cursor-pointer"
              >
                Browse Arrangements
              </button>
            </div>
          ) : step === 'bag' ? (
            <>
              <div className="mb-5 pb-4 border-b border-[#E2E6DF]">
                <p className="text-xs text-[#5A635B] tabular-nums">
                  {remainingForFree === 0
                    ? 'Complimentary courier delivery unlocked.'
                    : `Add ${formatMoney(remainingForFree, currency)} more for complimentary delivery.`}
                </p>
                <div className="mt-2 h-1.5 w-full rounded-full bg-[#E9EDE6] overflow-hidden">
                  <div
                    className="h-full bg-[#1F4432] transition-all duration-300"
                    style={{
                      width: `${Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100)}%`,
                    }}
                  />
                </div>
              </div>

              <ul className="divide-y divide-[#E2E6DF]">
                {items.map((item) => (
                  <li key={item.key} className="py-4 flex gap-4">
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#F0F2EE] shrink-0">
                      <SmartImage
                        src={item.flower.imagePreset}
                        alt={item.flower.title}
                        fallbackTitle={item.flower.title}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-medium text-[#161B17] truncate">
                          {item.flower.title}
                        </p>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${item.flower.title}`}
                          className="text-[#7E887F] hover:text-[#8A3B4E] p-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-xs text-[#5A635B] mt-0.5">
                        {SIZE_MULTIPLIERS[item.size].label}
                        {item.vaseAdded ? ' · With stoneware vase' : ''}
                      </p>
                      {item.giftNote && (
                        <p className="text-xs text-[#5A635B] italic mt-1 line-clamp-1">
                          “{item.giftNote}”
                        </p>
                      )}
                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#D4DAD0] rounded-md h-8">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label="Decrease quantity"
                            className="w-7 h-full flex items-center justify-center hover:bg-[#F0F2EE] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label="Increase quantity"
                            className="w-7 h-full flex items-center justify-center hover:bg-[#F0F2EE] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-sm font-medium text-[#161B17] tabular-nums">
                          {formatMoney(item.unitPrice * item.quantity, currency)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              {!isSignedIn && (
                <div className="p-4 rounded-xl bg-[#F0F2EE] text-sm text-[#161B17]">
                  <p className="font-medium">Sign in to save your order</p>
                  <p className="mt-1 text-xs text-[#5A635B]">
                    Your orders sync across web, iOS, and Android with Google sign-in.
                  </p>
                  <button
                    type="button"
                    onClick={() => void onSignIn()}
                    className="mt-3 px-4 py-2 rounded-lg bg-[#1F4432] text-white text-xs font-medium hover:bg-[#163325] cursor-pointer"
                  >
                    Continue with Google
                  </button>
                </div>
              )}

              <div>
                <label htmlFor="chk-recipient" className="block text-xs font-medium text-[#161B17] mb-1">
                  Recipient name
                </label>
                <input
                  id="chk-recipient"
                  type="text"
                  required
                  maxLength={80}
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="Amani Wanjiku"
                  className="w-full h-11 px-3 rounded-lg border border-[#D4DAD0] bg-[#F8F9F7] text-sm focus:bg-white focus:border-[#1F4432] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="chk-phone" className="block text-xs font-medium text-[#161B17] mb-1">
                  Courier contact phone
                </label>
                <input
                  id="chk-phone"
                  type="tel"
                  required
                  maxLength={40}
                  value={recipientPhone}
                  onChange={(e) => setRecipientPhone(e.target.value)}
                  placeholder="+254 712 345 678"
                  className="w-full h-11 px-3 rounded-lg border border-[#D4DAD0] bg-[#F8F9F7] text-sm focus:bg-white focus:border-[#1F4432] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="chk-address" className="block text-xs font-medium text-[#161B17] mb-1">
                  Delivery address
                </label>
                <textarea
                  id="chk-address"
                  rows={2}
                  required
                  maxLength={240}
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="Apartment, street, neighborhood, city"
                  className="w-full px-3 py-2 rounded-lg border border-[#D4DAD0] bg-[#F8F9F7] text-sm focus:bg-white focus:border-[#1F4432] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="chk-date" className="block text-xs font-medium text-[#161B17] mb-1">
                  Preferred delivery date
                </label>
                <input
                  id="chk-date"
                  type="date"
                  required
                  min={new Date().toISOString().split('T')[0]}
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg border border-[#D4DAD0] bg-[#F8F9F7] text-sm focus:bg-white focus:border-[#1F4432] focus:outline-none"
                />
              </div>

              <div>
                <p className="text-xs font-medium text-[#161B17] mb-2">Payment method</p>
                <div className="space-y-2">
                  {(
                    [
                      {
                        id: 'mpesa_on_delivery',
                        label: 'M-Pesa on Delivery',
                        desc: 'Pay seamlessly via mobile money when stems arrive',
                      },
                      {
                        id: 'cash_on_delivery',
                        label: 'Cash on Delivery',
                        desc: 'Inspect bloom freshness before paying courier',
                      },
                      {
                        id: 'card_reserved',
                        label: 'Invoice / Card at Pickup',
                        desc: 'Reserve now and settle upon handover',
                      },
                    ] as const
                  ).map((method) => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethod(method.id)}
                      className={`w-full text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                        paymentMethod === method.id
                          ? 'border-[#1F4432] bg-[#1F4432]/5'
                          : 'border-[#E2E6DF] hover:border-[#BFC7BA]'
                      }`}
                    >
                      <span className="block text-sm font-medium text-[#161B17]">{method.label}</span>
                      <span className="block text-xs text-[#5A635B]">{method.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <p role="alert" className="text-xs text-[#8A3B4E] bg-[#8A3B4E]/10 px-3 py-2 rounded-lg">
                  {error}
                </p>
              )}
            </form>
          )}
        </div>

        {items.length > 0 && step !== 'confirmed' && (
          <div className="border-t border-[#E2E6DF] bg-[#F8F9F7] px-6 py-4 space-y-3 pb-safe">
            <div className="space-y-1 text-sm">
              <div className="flex justify-between text-[#5A635B]">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatMoney(subtotal, currency)}</span>
              </div>
              <div className="flex justify-between text-[#5A635B]">
                <span>Courier delivery</span>
                <span className="tabular-nums">
                  {deliveryFee === 0 ? 'Complimentary' : formatMoney(deliveryFee, currency)}
                </span>
              </div>
              <div className="flex justify-between font-semibold text-[#161B17] pt-1.5 border-t border-[#E2E6DF]">
                <span>Total</span>
                <span className="tabular-nums">{formatMoney(grandTotal, currency)}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => {
                  if (!recipientName && userDisplayName) setRecipientName(userDisplayName);
                  if (!deliveryAddress && userLocation) setDeliveryAddress(userLocation);
                  setStep('checkout');
                }}
                className="w-full min-h-[46px] rounded-lg bg-[#1F4432] text-white text-sm font-medium hover:bg-[#163325] transition-colors cursor-pointer"
              >
                Proceed to Delivery
              </button>
            ) : (
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="px-4 min-h-[46px] rounded-lg border border-[#D4DAD0] bg-white text-sm font-medium text-[#161B17] hover:bg-[#F0F2EE] cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  disabled={submitting}
                  className="flex-1 min-h-[46px] rounded-lg bg-[#1F4432] text-white text-sm font-medium hover:bg-[#163325] disabled:opacity-60 transition-colors cursor-pointer tabular-nums"
                >
                  {submitting ? 'Confirming...' : `Confirm Order · ${formatMoney(grandTotal, currency)}`}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
