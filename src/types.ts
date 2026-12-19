export type FlowerCategory =
  | 'bouquets'
  | 'roses'
  | 'wildflowers'
  | 'orchids'
  | 'dried'
  | 'letterbox';

export type FlowerOccasion =
  | 'everyday'
  | 'birthday'
  | 'anniversary'
  | 'sympathy'
  | 'wedding'
  | 'home';

export type BouquetSize = 'standard' | 'deluxe' | 'grand';

export type OrderStatus =
  | 'confirmed'
  | 'preparing'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export type PaymentMethod = 'mpesa_on_delivery' | 'cash_on_delivery' | 'card_reserved';

export type SubscriptionCadence = 'weekly' | 'biweekly' | 'monthly';

export type PalettePreference = 'seasonal' | 'neutral' | 'bright' | 'pastel';

export type SubscriptionStatus = 'active' | 'paused' | 'cancelled';

export type CurrencyCode = 'USD' | 'KES';

export type AppView = 'shop' | 'growers' | 'subscriptions' | 'sell' | 'orders' | 'account';

export const ID_PATTERN = /^[a-zA-Z0-9_-]+$/;

export const FIELD_LIMITS = {
  id: 128,
  displayName: 80,
  email: 120,
  shopName: 80,
  location: 80,
  origin: 80,
  title: 80,
  description: 500,
  deliveryWindow: 40,
  imagePreset: 240,
  giftNote: 280,
  deliveryDate: 20,
  deliveryAddress: 240,
  recipientName: 80,
  recipientPhone: 40,
  planName: 80,
} as const;

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  shopName: string;
  location: string;
  role: 'buyer' | 'seller';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface FlowerListing {
  id: string;
  sellerId: string;
  sellerName: string;
  origin: string;
  title: string;
  description: string;
  category: FlowerCategory;
  occasion: FlowerOccasion;
  price: number;
  stemCount: number;
  freshnessDays: number;
  stock: number;
  deliveryWindow: string;
  imagePreset: string;
  status: 'active' | 'paused' | 'sold_out';
  isStudioHouse?: boolean;
  stems?: string[];
  careTip?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface FlowerOrder {
  id: string;
  buyerId: string;
  buyerName: string;
  sellerId: string;
  sellerName: string;
  flowerId: string;
  flowerTitle: string;
  imagePreset: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  size: BouquetSize;
  vaseAdded: boolean;
  giftNote: string;
  deliveryDate: string;
  deliveryAddress: string;
  recipientName: string;
  recipientPhone: string;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface FavoriteFlower {
  id: string;
  userId: string;
  flowerId: string;
  title: string;
  origin: string;
  price: number;
  imagePreset: string;
  createdAt?: unknown;
}

export interface FlowerSubscription {
  id: string;
  userId: string;
  planName: string;
  cadence: SubscriptionCadence;
  size: BouquetSize;
  palettePreference: PalettePreference;
  pricePerDelivery: number;
  nextDeliveryDate: string;
  deliveryAddress: string;
  status: SubscriptionStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CartItem {
  key: string;
  flower: FlowerListing;
  size: BouquetSize;
  vaseAdded: boolean;
  quantity: number;
  unitPrice: number;
  giftNote: string;
}

export interface GrowerProfile {
  id: string;
  name: string;
  region: string;
  country: string;
  elevation: string;
  specialty: string;
  story: string;
  harvestSchedule: string;
  image: string;
  featuredCategory: FlowerCategory;
  website?: string;
}
