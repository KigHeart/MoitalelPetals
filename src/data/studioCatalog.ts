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

export const HERO_IMAGE = new URL('../assets/images/whatsapp_10.jpeg', import.meta.url).href;

export const IMAGE_PRESETS = [
  {
    label: 'WhatsApp flower photo 06',
    url: new URL('../assets/images/whatsapp_06.jpeg', import.meta.url).href,
  },
  {
    label: 'Kenyan Florist Wrapping Sunflowers',
    url: new URL('../assets/images/whatsapp_12.jpeg', import.meta.url).href,
  },
  {
    label: 'WhatsApp flower photo 08',
    url: new URL('../assets/images/whatsapp_08.jpeg', import.meta.url).href,
  },
  {
    label: 'WhatsApp flower photo 07',
    url: new URL('../assets/images/whatsapp_07.jpeg', import.meta.url).href,
  },
  {
    label: 'WhatsApp flower photo 09',
    url: new URL('../assets/images/whatsapp_09.jpeg', import.meta.url).href,
  },
  {
    label: 'Limuru Farm Dahlias & Hydrangea',
    url: new URL('../assets/images/whatsapp_11.jpeg', import.meta.url).href,
  },
  {
    label: 'WhatsApp flower photo 02',
    url: new URL('../assets/images/whatsapp_02.jpeg', import.meta.url).href,
  },
  {
    label: 'WhatsApp flower photo 05',
    url: new URL('../assets/images/whatsapp_05.jpeg', import.meta.url).href,
  },
  {
    label: 'WhatsApp flower photo 01',
    url: new URL('../assets/images/whatsapp_01.jpeg', import.meta.url).href,
  },
  {
    label: 'WhatsApp flower photo 10',
    url: new URL('../assets/images/whatsapp_10.jpeg', import.meta.url).href,
  },
  {
    label: 'WhatsApp flower photo 11',
    url: new URL('../assets/images/whatsapp_11.jpeg', import.meta.url).href,
  },
  {
    label: 'WhatsApp flower photo 12',
    url: new URL('../assets/images/whatsapp_12.jpeg', import.meta.url).href,
  },
  {
    label: 'WhatsApp flower photo 13',
    url: new URL('../assets/images/whatsapp_13.jpeg', import.meta.url).href,
  },
  {
    label: 'WhatsApp flower photo 14',
    url: new URL('../assets/images/whatsapp_14.jpeg', import.meta.url).href,
  },
  {
    label: 'WhatsApp flower photo 15',
    url: new URL('../assets/images/whatsapp_15.jpeg', import.meta.url).href,
  },
  {
    label: 'WhatsApp flower photo 16',
    url: new URL('../assets/images/whatsapp_16.jpeg', import.meta.url).href,
  },
  {
    label: 'WhatsApp flower photo 17',
    url: new URL('../assets/images/whatsapp_17.jpeg', import.meta.url).href,
  },
  {
    label: 'WhatsApp flower photo 18',
    url: new URL('../assets/images/whatsapp_18.jpeg', import.meta.url).href,
  },
  {
    label: 'WhatsApp flower photo 19',
    url: new URL('../assets/images/whatsapp_19.jpeg', import.meta.url).href,
  },
  {
    label: 'WhatsApp flower photo 20',
    url: new URL('../assets/images/whatsapp_20.jpeg', import.meta.url).href,
  },
  {
    label: 'WhatsApp flower photo 21',
    url: new URL('../assets/images/whatsapp_21.jpeg', import.meta.url).href,
  },
  {
    label: 'WhatsApp flower photo 22',
    url: new URL('../assets/images/whatsapp_22.jpeg', import.meta.url).href,
  },
  {
    label: 'WhatsApp flower photo 23',
    url: new URL('../assets/images/whatsapp_23.jpeg', import.meta.url).href,
  },
  {
    label: 'WhatsApp flower photo 24',
    url: new URL('../assets/images/whatsapp_24.jpeg', import.meta.url).href,
  },
  {
    label: 'WhatsApp flower photo 25',
    url: new URL('../assets/images/whatsapp_25.jpeg', import.meta.url).href,
  },
  {
    label: 'WhatsApp flower photo 26',
    url: new URL('../assets/images/whatsapp_26.jpeg', import.meta.url).href,
  },
  {
    label: 'WhatsApp flower photo 27',
    url: new URL('../assets/images/whatsapp_27.jpeg', import.meta.url).href,
  },
  {
    label: 'WhatsApp flower photo 28',
    url: new URL('../assets/images/whatsapp_28.jpeg', import.meta.url).href,
  },
  {
    label: 'WhatsApp flower photo 29',
    url: new URL('../assets/images/whatsapp_29.jpeg', import.meta.url).href,
  },
  {
    label: 'WhatsApp flower photo 30',
    url: new URL('../assets/images/whatsapp_30.jpeg', import.meta.url).href,
  },
] as const;

// All prices are native Kenyan Shillings (KSh)
export const STUDIO_CATALOG: FlowerListing[] = [
  {
    id: 'moitalel_mixed_kenyan_roses',
    sellerId: 'moitalel_studio',
    sellerName: 'Moitalel Studio',
    origin: 'Naivasha & Limuru, KE',
    title: 'Roses, Lilies & Delphinium Mix',
    description:
      'Our everyday florist table favorite: vibrant peach and crimson Kenyan roses paired with fragrant white asiatic lilies, cobalt blue delphinium, purple statice, baby’s breath, and crisp eucalyptus wrapped in brown kraft paper.',
    category: 'bouquets',
    occasion: 'birthday',
    price: 2450,
    stemCount: 20,
    freshnessDays: 12,
    stock: 28,
    deliveryWindow: 'Same-day · 2–5 hrs',
    imagePreset: new URL('../assets/images/whatsapp_06.jpeg', import.meta.url).href,
    status: 'active',
    isStudioHouse: true,
    stems: ['Peach & Crimson Roses', 'White Asiatic Lilies', 'Blue Delphinium', 'Purple Statice', 'Baby’s Breath'],
    careTip: 'Remove lower foliage before placing in cool water and trim stems every two days.',
  },
  {
    id: 'moitalel_sunflower_eucalyptus',
    sellerId: 'moitalel_studio',
    sellerName: 'Moitalel Studio',
    origin: 'Rongai & Naivasha, KE',
    title: 'Golden Sunflowers & Alstroemeria',
    description:
      'Bright morning sunflowers hand-tied with creamy white chrysanthemums, golden solidago, lilac alstroemeria lilies, and silver eucalyptus in crinkled kraft paper and sisal twine.',
    category: 'wildflowers',
    occasion: 'everyday',
    price: 1950,
    stemCount: 16,
    freshnessDays: 11,
    stock: 32,
    deliveryWindow: 'Same-day · 2–5 hrs',
    imagePreset: new URL('../assets/images/whatsapp_12.jpeg', import.meta.url).href,
    status: 'active',
    isStudioHouse: true,
    stems: ['Golden Sunflowers', 'White Chrysanthemums', 'Yellow Solidago', 'Lilac Alstroemeria', 'Silver Eucalyptus'],
    careTip: 'Sunflowers drink plenty of water—top up the vase daily to keep heads upright.',
  },
  {
    id: 'moitalel_pink_lily_roses',
    sellerId: 'moitalel_studio',
    sellerName: 'Moitalel Studio',
    origin: 'Tigoni & Kiambu, KE',
    title: 'Pink Oriental Lily & Bicolor Roses',
    description:
      'Classic celebration wrap combining fragrant pink oriental lilies (with extra buds still opening), blush-tipped ivory roses, airy clouds of baby’s breath, and glossy salal greenery in sage paper.',
    category: 'bouquets',
    occasion: 'anniversary',
    price: 2850,
    stemCount: 18,
    freshnessDays: 12,
    stock: 20,
    deliveryWindow: 'Same-day · 2–4 hrs',
    imagePreset: new URL('../assets/images/whatsapp_08.jpeg', import.meta.url).href,
    status: 'active',
    isStudioHouse: true,
    stems: ['Pink Oriental Lilies', 'Blush-Tipped Ivory Roses', 'White Gypsophila', 'Salal & Eucalyptus'],
    careTip: 'Snip lily anthers gently as buds open to prevent pollen marks and extend bloom life.',
  },
  {
    id: 'moitalel_tulip_ranunculus',
    sellerId: 'moitalel_studio',
    sellerName: 'Moitalel Studio',
    origin: 'Nanyuki Slopes, KE',
    title: 'Tulips, Ranunculus & Freesia',
    description:
      'A lively kitchen-table pairing of coral and butter-yellow tulips, ruffled blush ranunculus, sweet-scented lavender freesia, and delicate white waxflower ready for a clear glass pitcher.',
    category: 'letterbox',
    occasion: 'home',
    price: 3100,
    stemCount: 19,
    freshnessDays: 9,
    stock: 16,
    deliveryWindow: 'Same-day · 3–6 hrs',
    imagePreset: new URL('../assets/images/whatsapp_07.jpeg', import.meta.url).href,
    status: 'active',
    isStudioHouse: true,
    stems: ['Coral & Yellow Tulips', 'Blush Ranunculus', 'Lavender Freesia', 'White Waxflower'],
    careTip: 'Use shallow cool water—tulips continue growing gently toward morning window light.',
  },
  {
    id: 'moitalel_tropical_paradise',
    sellerId: 'moitalel_studio',
    sellerName: 'Moitalel Studio',
    origin: 'Kilifi & Mombasa, KE',
    title: 'Coastal Bird of Paradise Mix',
    description:
      'Bold East African coastal blooms: orange bird of paradise, glossy crimson anthurium, pink torch ginger, fresh white dendrobium orchids, and sculpted monstera leaves bound in sisal cord.',
    category: 'bouquets',
    occasion: 'wedding',
    price: 3350,
    stemCount: 14,
    freshnessDays: 16,
    stock: 14,
    deliveryWindow: 'Next-morning courier',
    imagePreset: new URL('../assets/images/whatsapp_09.jpeg', import.meta.url).href,
    status: 'active',
    isStudioHouse: true,
    stems: ['Bird of Paradise', 'Crimson Anthurium', 'Pink Torch Ginger', 'White Dendrobium Orchids', 'Monstera'],
    careTip: 'Mist leaves lightly every few mornings and keep in warm, bright shade.',
  },
  {
    id: 'moitalel_market_dahlias',
    sellerId: 'moitalel_studio',
    sellerName: 'Moitalel Studio',
    origin: 'Limuru Ridge, KE',
    title: 'Limuru Farm Dahlias & Hydrangea',
    description:
      'Harvested fresh into morning buckets: deep burgundy and peach dahlias, magenta zinnias, soft blue hydrangeas, golden snapdragons, and maidenhair fern fronds.',
    category: 'wildflowers',
    occasion: 'birthday',
    price: 2600,
    stemCount: 22,
    freshnessDays: 10,
    stock: 22,
    deliveryWindow: 'Same-day · 2–5 hrs',
    imagePreset: new URL('../assets/images/whatsapp_11.jpeg', import.meta.url).href,
    status: 'active',
    isStudioHouse: true,
    stems: ['Burgundy & Peach Dahlias', 'Magenta Zinnias', 'Blue Hydrangea', 'Golden Snapdragons', 'Fresh Ferns'],
    careTip: 'Hydrangeas absorb moisture through petals—give stems a fresh slanted cut every 48 hours.',
  },
  {
    id: 'moitalel_highland_roses',
    sellerId: 'moitalel_studio',
    sellerName: 'Moitalel Studio',
    origin: 'Lake Naivasha, KE',
    title: 'Highland Velvet Garden Roses',
    description:
      'Cut before dawn in Lake Naivasha and hand-tied with unbleached linen. Ivory garden roses, soft blush buds, and deep wine velvet blooms framed in eucalyptus.',
    category: 'roses',
    occasion: 'anniversary',
    price: 2850,
    stemCount: 22,
    freshnessDays: 12,
    stock: 24,
    deliveryWindow: 'Same-day · 2–5 hrs',
    imagePreset: new URL('../assets/images/whatsapp_02.jpeg', import.meta.url).href,
    status: 'active',
    isStudioHouse: true,
    stems: ['Ivory Garden Rose', 'Deep Wine Velvet Rose', 'Blush Spray Rose', 'Silver Eucalyptus'],
    careTip: 'Trim stems diagonally by 2 cm and refresh cool water every second morning.',
  },
  {
    id: 'moitalel_white_orchid',
    sellerId: 'moitalel_studio',
    sellerName: 'Moitalel Studio',
    origin: 'Kiambu Conservatory, KE',
    title: 'Double-Stem White Orchid',
    description:
      'Sculptural white phalaenopsis orchids potted in a matte charcoal stoneware vessel with preserved moss. Thrives indoors for months with minimal watering.',
    category: 'orchids',
    occasion: 'home',
    price: 4250,
    stemCount: 2,
    freshnessDays: 90,
    stock: 11,
    deliveryWindow: 'Next-morning courier',
    imagePreset: new URL('../assets/images/whatsapp_05.jpeg', import.meta.url).href,
    status: 'active',
    isStudioHouse: true,
    stems: ['Twin Phalaenopsis Spikes', 'Preserved Cushion Moss', 'Matte Stoneware Vessel'],
    careTip: 'Place in bright indirect light and water sparingly once every 7 to 10 days.',
  },
  {
    id: 'moitalel_savanna_dried',
    sellerId: 'moitalel_studio',
    sellerName: 'Moitalel Studio',
    origin: 'Laikipia Plateau, KE',
    title: 'Savanna King Protea',
    description:
      'An enduring sculptural arrangement combining air-dried king protea, bleached ruscus, golden wheat, lotus pods, and silver eucalyptus. Holds its silhouette all year.',
    category: 'dried',
    occasion: 'home',
    price: 3250,
    stemCount: 20,
    freshnessDays: 365,
    stock: 19,
    deliveryWindow: 'Nationwide letterbox',
    imagePreset: new URL('../assets/images/whatsapp_01.jpeg', import.meta.url).href,
    status: 'active',
    isStudioHouse: true,
    stems: ['Dried King Protea', 'Bleached Ruscus', 'Golden Wheat', 'Lotus Pods'],
    careTip: 'No water needed. Dust lightly with a dry brush every few weeks.',
  },
];

export const GROWER_PROFILES: GrowerProfile[] = [
  {
    id: 'grower_naivasha',
    name: 'Kijani Highland Estate',
    region: 'Lake Naivasha',
    country: 'Kenya',
    elevation: '1,920 m',
    specialty: 'Mixed roses, lilies & delphinium bunches',
    story:
      'Family-run greenhouses fed by rainwater catchment and highland morning mist. Stems are graded, hydrated, and bundled in kraft wraps within four hours of harvest.',
    harvestSchedule: 'Daily · 05:00 EAT',
    image: new URL('../assets/images/whatsapp_12.jpeg', import.meta.url).href,
    featuredCategory: 'roses',
  },
  {
    id: 'grower_limuru',
    name: 'Wambui Meadow Collective',
    region: 'Limuru Ridge',
    country: 'Kenya',
    elevation: '2,250 m',
    specialty: 'Dahlias, hydrangeas, zinnias & seasonal market stems',
    story:
      'Twelve smallholder Kenyan growers rotating open-field dahlias, snapdragons, sunflowers, and olive branches across volcanic red soil for lively farm-gate buckets.',
    harvestSchedule: 'Mon / Wed / Fri',
    image: new URL('../assets/images/whatsapp_11.jpeg', import.meta.url).href,
    featuredCategory: 'wildflowers',
  },
  {
    id: 'grower_kilifi',
    name: 'Pwani Tropical Gardens',
    region: 'Kilifi Coast',
    country: 'Kenya',
    elevation: '45 m',
    specialty: 'Bird of paradise, torch ginger, anthurium & orchids',
    story:
      'Shade-grown coastal blooms nurtured under coconut palms and ocean breeze, harvested crisp for bold event statements and long-lasting home arrangements.',
    harvestSchedule: 'Tue / Thu / Sat',
    image: new URL('../assets/images/whatsapp_09.jpeg', import.meta.url).href,
    featuredCategory: 'bouquets',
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

export const VASE_ADDON_PRICE = 900;
export const FREE_DELIVERY_THRESHOLD = 3500;
export const DELIVERY_FEE = 300;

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
      'Rotating sunflowers, tulips, chrysanthemums, and seasonal filler stems packed flat for easy delivery.',
    basePrice: 1800,
    highlight: 'Best for apartments & gifting',
    image: new URL('../assets/images/whatsapp_12.jpeg', import.meta.url).href,
  },
  {
    id: 'sub_growers',
    name: 'Highland Grower’s Choice',
    description:
      'Dawn-harvested combinations of pink lilies, bicolor roses, ranunculus, and baby’s breath straight from partner farms.',
    basePrice: 2600,
    highlight: 'Most popular household plan',
    image: new URL('../assets/images/whatsapp_08.jpeg', import.meta.url).href,
  },
  {
    id: 'sub_market',
    name: 'Market Bucket Rotation',
    description:
      'Generous mixed farm buckets of dahlias, hydrangeas, tropical foliage, and bold seasonal stems for homes and studios.',
    basePrice: 3350,
    highlight: 'Ideal for studios & hospitality',
    image: new URL('../assets/images/whatsapp_11.jpeg', import.meta.url).href,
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

export function formatMoney(kesAmount: number, _currency?: CurrencyCode): string {
  const rounded = Math.round(kesAmount);
  return `KSh ${rounded.toLocaleString('en-KE')}`;
}

export function computeBouquetPrice(basePrice: number, size: BouquetSize, vaseAdded: boolean): number {
  const multiplied = Math.round((basePrice * SIZE_MULTIPLIERS[size].factor) / 50) * 50;
  return multiplied + (vaseAdded ? VASE_ADDON_PRICE : 0);
}
