import type {
  BouquetSize,
  CurrencyCode,
  FlowerCategory,
  FlowerListing,
  FlowerOccasion,
  GrowerProfile,
  PalettePreference,
  SubscriptionCadence,
} from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_moitalel_bouquet_1797682811391.jpg';

export const IMAGE_PRESETS = [
  {
    label: 'Highland Garden Roses',
    url: '/src/assets/images/bouquet_highland_roses_1797682811693.jpg',
  },
  {
    label: 'Nairobi Meadow Stems',
    url: '/src/assets/images/bouquet_nairobi_meadow_1797682811869.jpg',
  },
  {
    label: 'White Phalaenopsis Orchid',
    url: '/src/assets/images/bouquet_white_orchids_1797682812281.jpg',
  },
  {
    label: 'Coral Peony & Lisianthus',
    url: '/src/assets/images/bouquet_peony_coral_1797682813063.jpg',
  },
  {
    label: 'Dried Savanna Protea',
    url: '/src/assets/images/bouquet_dried_savanna_1797682813253.jpg',
  },
] as const;

export const STUDIO_CATALOG: FlowerListing[] = [
  {
    id: 'moitalel_highland_roses',
    sellerId: 'moitalel_studio',
    sellerName: 'Moitalel Studio',
    origin: 'Naivasha Highlands, KE',
    title: 'Highland Velvet Roses',
    description:
      'Cut before dawn in Lake Naivasha and hand-tied with unbleached linen. A balanced composition of ivory garden roses, soft blush buds, and deep wine velvet blooms framed in eucalyptus.',
    category: 'roses',
    occasion: 'anniversary',
    price: 58,
    stemCount: 22,
    freshnessDays: 12,
    stock: 24,
    deliveryWindow: 'Same-day · 2–5 hrs',
    imagePreset: '/src/assets/images/bouquet_highland_roses_1797682811693.jpg',
    status: 'active',
    isStudioHouse: true,
    stems: ['Ivory Garden Rose', 'Deep Wine Velvet Rose', 'Blush Spray Rose', 'Silver Eucalyptus'],
    careTip: 'Trim stems diagonally by 2 cm and refresh cool water every second morning.',
  },
  {
    id: 'moitalel_nairobi_meadow',
    sellerId: 'moitalel_studio',
    sellerName: 'Moitalel Studio',
    origin: 'Limuru Ridge, KE',
    title: 'Limuru Morning Meadow',
    description:
      'Inspired by airy Japanese market stems. White cosmos, lavender scabiosa, chartreuse hypericum berries, and silvery olive sprigs arranged loosely for generous movement and natural light.',
    category: 'wildflowers',
    occasion: 'everyday',
    price: 44,
    stemCount: 18,
    freshnessDays: 10,
    stock: 30,
    deliveryWindow: 'Same-day · 3–6 hrs',
    imagePreset: '/src/assets/images/bouquet_nairobi_meadow_1797682811869.jpg',
    status: 'active',
    isStudioHouse: true,
    stems: ['White Cosmos', 'Lavender Scabiosa', 'Green Hypericum', 'Olive Foliage'],
    careTip: 'Strip leaves below the waterline and keep away from ripening fruit.',
  },
  {
    id: 'moitalel_white_orchid',
    sellerId: 'moitalel_studio',
    sellerName: 'Moitalel Studio',
    origin: 'Kiambu Conservatory, KE',
    title: 'Double-Stem White Orchid',
    description:
      'Sculptural white phalaenopsis orchids potted in a matte charcoal stoneware vessel with preserved moss. Designed to thrive indoors for months with minimal watering.',
    category: 'orchids',
    occasion: 'home',
    price: 76,
    stemCount: 2,
    freshnessDays: 90,
    stock: 11,
    deliveryWindow: 'Next-morning courier',
    imagePreset: '/src/assets/images/bouquet_white_orchids_1797682812281.jpg',
    status: 'active',
    isStudioHouse: true,
    stems: ['Twin Phalaenopsis Spikes', 'Preserved Cushion Moss', 'Matte Stoneware Vessel'],
    careTip: 'Place in bright indirect light and water sparingly once every 7 to 10 days.',
  },
  {
    id: 'moitalel_coral_peony',
    sellerId: 'moitalel_studio',
    sellerName: 'Moitalel Studio',
    origin: 'Nanyuki Slopes, KE',
    title: 'Coral Charm & Lisianthus',
    description:
      'Sun-warmed coral charm peonies paired with ruffled apricot lisianthus and cool eucalyptus. Blooms arrive partially closed so you can watch every petal open over the week.',
    category: 'bouquets',
    occasion: 'birthday',
    price: 68,
    stemCount: 16,
    freshnessDays: 9,
    stock: 9,
    deliveryWindow: 'Same-day · 2–5 hrs',
    imagePreset: '/src/assets/images/bouquet_peony_coral_1797682813063.jpg',
    status: 'active',
    isStudioHouse: true,
    stems: ['Coral Charm Peony', 'Apricot Lisianthus', 'Blue Gum Eucalyptus'],
    careTip: 'Add flower food immediately and place in a cool spot away from direct sun.',
  },
  {
    id: 'moitalel_savanna_dried',
    sellerId: 'moitalel_studio',
    sellerName: 'Moitalel Studio',
    origin: 'Laikipia Plateau, KE',
    title: 'Savanna King Protea',
    description:
      'An enduring sculptural arrangement combining air-dried king protea, bleached ruscus, golden wheat, lotus pods, and silver eucalyptus. Built to hold its silhouette all year.',
    category: 'dried',
    occasion: 'home',
    price: 62,
    stemCount: 20,
    freshnessDays: 365,
    stock: 19,
    deliveryWindow: 'Nationwide letterbox',
    imagePreset: '/src/assets/images/bouquet_dried_savanna_1797682813253.jpg',
    status: 'active',
    isStudioHouse: true,
    stems: ['Dried King Protea', 'Bleached Ruscus', 'Golden Wheat', 'Lotus Pods'],
    careTip: 'No water needed. Dust lightly with a dry brush every few weeks.',
  },
  {
    id: 'moitalel_letterbox_seasonal',
    sellerId: 'moitalel_studio',
    sellerName: 'Moitalel Studio',
    origin: 'Tigoni & Naivasha, KE',
    title: 'The Letterbox Edit',
    description:
      'Packed flat in recyclable botanical sleeves to glide straight through any door or reception desk—no one needs to be home to receive fresh stems.',
    category: 'letterbox',
    occasion: 'everyday',
    price: 38,
    stemCount: 14,
    freshnessDays: 11,
    stock: 35,
    deliveryWindow: 'Tracked next-day post',
    imagePreset: '/src/assets/images/hero_moitalel_bouquet_1797682811391.jpg',
    status: 'active',
    isStudioHouse: true,
    stems: ['Cream Garden Rose', 'Blush Ranunculus', 'White Delphinium', 'Eucalyptus Sprigs'],
    careTip: 'Hydrate in lukewarm water for 3 hours after unboxing to revive every stem.',
  },
];

export const GROWER_PROFILES: GrowerProfile[] = [
  {
    id: 'grower_naivasha',
    name: 'Kijani Highland Estate',
    region: 'Lake Naivasha',
    country: 'Kenya',
    elevation: '1,920 m',
    specialty: 'Scented garden roses & spray blooms',
    story:
      'Family-run greenhouses fed by rainwater catchment and highland morning mist. Stems are graded, hydrated, and bundled within four hours of harvest.',
    harvestSchedule: 'Daily · 05:00 EAT',
    image: '/src/assets/images/bouquet_highland_roses_1797682811693.jpg',
    featuredCategory: 'roses',
  },
  {
    id: 'grower_limuru',
    name: 'Wambui Meadow Collective',
    region: 'Limuru Ridge',
    country: 'Kenya',
    elevation: '2,250 m',
    specialty: 'Seasonal field wildflowers & foliage',
    story:
      'Twelve smallholder women growers rotating open-field cosmos, scabiosa, and olive branches across volcanic red soil for airy market bunches.',
    harvestSchedule: 'Mon / Wed / Fri',
    image: '/src/assets/images/bouquet_nairobi_meadow_1797682811869.jpg',
    featuredCategory: 'wildflowers',
  },
  {
    id: 'grower_laikipia',
    name: 'Rift Botanical Studio',
    region: 'Laikipia Plateau',
    country: 'Kenya',
    elevation: '1,780 m',
    specialty: 'Sun-dried protea & architectural stems',
    story:
      'Zero-waste drying barns preserve surplus seasonal harvests alongside wild wheat and king protea for lasting interior arrangements.',
    harvestSchedule: 'Weekly curated batches',
    image: '/src/assets/images/bouquet_dried_savanna_1797682813253.jpg',
    featuredCategory: 'dried',
  },
];

export const CATEGORY_OPTIONS: { id: 'all' | FlowerCategory; label: string }[] = [
  { id: 'all', label: 'All Flowers' },
  { id: 'bouquets', label: 'Bouquets' },
  { id: 'roses', label: 'Roses' },
  { id: 'wildflowers', label: 'Wildflowers' },
  { id: 'orchids', label: 'Orchids' },
  { id: 'letterbox', label: 'Letterbox' },
  { id: 'dried', label: 'Dried' },
];

export const OCCASION_OPTIONS: { id: 'all' | FlowerOccasion; label: string }[] = [
  { id: 'all', label: 'Any Occasion' },
  { id: 'everyday', label: 'Everyday' },
  { id: 'birthday', label: 'Birthday' },
  { id: 'anniversary', label: 'Anniversary' },
  { id: 'home', label: 'For the Home' },
  { id: 'wedding', label: 'Wedding' },
  { id: 'sympathy', label: 'Sympathy' },
];

export const SIZE_MULTIPLIERS: Record<BouquetSize, { label: string; stemsNote: string; factor: number }> = {
  standard: { label: 'Standard', stemsNote: 'Classic proportion', factor: 1 },
  deluxe: { label: 'Deluxe', stemsNote: '+35% fuller stems', factor: 1.35 },
  grand: { label: 'Grand', stemsNote: 'Double sculptural volume', factor: 1.75 },
};

export const VASE_ADDON_PRICE = 18;

export const SUBSCRIPTION_PLANS: {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  highlight: string;
  image: string;
}[] = [
  {
    id: 'sub_letterbox',
    name: 'The Letterbox Ritual',
    description:
      'Fresh seasonal stems packed flat to arrive through your door—complete with an illustrated arranging note.',
    basePrice: 36,
    highlight: 'Best for apartments & gifting',
    image: '/src/assets/images/bouquet_nairobi_meadow_1797682811869.jpg',
  },
  {
    id: 'sub_growers',
    name: 'Highland Grower’s Choice',
    description:
      'Our rarest cut garden roses, peonies, and lisianthus chosen directly at dawn by partner farms.',
    basePrice: 52,
    highlight: 'Most popular household plan',
    image: '/src/assets/images/bouquet_highland_roses_1797682811693.jpg',
  },
  {
    id: 'sub_dried',
    name: 'Sculptural Studio Rotation',
    description:
      'Rotating sculptural orchids, branches, and enduring dried arrangements tailored for calm interiors and offices.',
    basePrice: 64,
    highlight: 'Ideal for studios & hospitality',
    image: '/src/assets/images/bouquet_dried_savanna_1797682813253.jpg',
  },
];

export const CADENCE_OPTIONS: { id: SubscriptionCadence; label: string; savings: string; factor: number }[] = [
  { id: 'weekly', label: 'Weekly', savings: 'Save 15%', factor: 0.85 },
  { id: 'biweekly', label: 'Every 2 Weeks', savings: 'Save 10%', factor: 0.9 },
  { id: 'monthly', label: 'Monthly', savings: 'Standard rate', factor: 1 },
];

export const PALETTE_OPTIONS: { id: PalettePreference; label: string; note: string }[] = [
  { id: 'seasonal', label: 'Grower Seasonal', note: 'Peak harvest hues' },
  { id: 'neutral', label: 'Ivory & Sage', note: 'Calm whites and greens' },
  { id: 'pastel', label: 'Blush & Meadow', note: 'Soft lilac, peach, cream' },
  { id: 'bright', label: 'Coral & Sun', note: 'Warm vibrant statement' },
];

const USD_TO_KES = 129;

export function formatMoney(usdAmount: number, currency: CurrencyCode): string {
  if (currency === 'KES') {
    const kes = Math.round((usdAmount * USD_TO_KES) / 50) * 50;
    return `KSh ${kes.toLocaleString('en-KE')}`;
  }
  return `$${usdAmount.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
}

export function computeBouquetPrice(basePrice: number, size: BouquetSize, vaseAdded: boolean): number {
  const multiplied = Math.round(basePrice * SIZE_MULTIPLIERS[size].factor);
  return multiplied + (vaseAdded ? VASE_ADDON_PRICE : 0);
}
