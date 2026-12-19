import React from 'react';
import {
  Flower2,
  Package,
  PlusCircle,
  ShoppingBag,
  User,
} from 'lucide-react';
import type { AppView } from '../types';

interface HeaderNavProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  cartCount: number;
  onOpenCart: () => void;
}

const DESKTOP_LINKS: { id: AppView; label: string }[] = [
  { id: 'shop', label: 'Shop' },
  { id: 'growers', label: 'Growers' },
  { id: 'subscriptions', label: 'Subscriptions' },
  { id: 'sell', label: 'Sell' },
  { id: 'account', label: 'Account' },
];

export const HeaderNav: React.FC<HeaderNavProps> = ({
  activeView,
  onNavigate,
  cartCount,
  onOpenCart,
}) => {
  return (
    <>
      <header className="sticky top-0 z-30 h-14 md:h-[76px] bg-[#FBFAF6]/95 backdrop-blur-md border-b border-[#E2E6DF]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="font-display text-xl md:text-2xl font-medium tracking-[-0.04em] text-[#294333] hover:text-[#1F4432] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Moitalel Flowers
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-[13px] font-medium tracking-wide"
          >
            {DESKTOP_LINKS.map((link) => {
              const isActive =
                activeView === link.id || (link.id === 'account' && activeView === 'orders');
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#1F4432]'
                      : 'text-[#5A635B] hover:text-[#161B17]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#1F4432]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag with ${cartCount} items`}
              className="inline-flex items-center justify-center gap-2 min-h-[36px] md:min-h-[40px] px-3.5 md:px-4 py-1.5 md:py-2 rounded-full bg-[#294333] text-white text-xs md:text-sm font-medium hover:bg-[#163325] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span className="tabular-nums">Bag{cartCount > 0 ? ` (${cartCount})` : ''}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile bottom thumb-zone navigation (h-14 + header h-12 = 104px <= 15% of mobile viewport) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#F8F9F7]/95 backdrop-blur-md border-t border-[#E2E6DF] pb-safe"
      >
        <div className="grid grid-cols-5 items-center h-14">
          <MobileTab
            icon={<Flower2 className="w-5 h-5" />}
            label="Shop"
            active={activeView === 'shop' || activeView === 'growers' || activeView === 'subscriptions'}
            onClick={() => onNavigate('shop')}
          />
          <MobileTab
            icon={<PlusCircle className="w-5 h-5" />}
            label="Sell"
            active={activeView === 'sell'}
            onClick={() => onNavigate('sell')}
          />
          <MobileTab
            icon={<Package className="w-5 h-5" />}
            label="Orders"
            active={activeView === 'orders'}
            onClick={() => onNavigate('orders')}
          />
          <MobileTab
            icon={<User className="w-5 h-5" />}
            label="Account"
            active={activeView === 'account'}
            onClick={() => onNavigate('account')}
          />
          <MobileTab
            icon={<ShoppingBag className="w-5 h-5" />}
            label={cartCount > 0 ? `Bag (${cartCount})` : 'Bag'}
            active={false}
            onClick={onOpenCart}
          />
        </div>
      </nav>
    </>
  );
};

const MobileTab: React.FC<{
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}> = ({ icon, label, active, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
      active ? 'text-[#1F4432]' : 'text-[#5A635B]'
    }`}
  >
    <span className={active ? 'stroke-[2.25]' : ''}>{icon}</span>
    <span className="text-[10px] font-medium tracking-tight whitespace-nowrap">{label}</span>
  </button>
);
