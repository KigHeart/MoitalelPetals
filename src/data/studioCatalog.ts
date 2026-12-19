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
    label: "Pink and white lily hand-tied bouquet",
    url: new URL('../assets/images/whatsapp_01.jpeg', import.meta.url).href,
  },
  {
    label: "Bright pink rose and lily gift bouquet",
    url: new URL('../assets/images/whatsapp_02.jpeg', import.meta.url).href,
  },
  {
    label: "Peach, blush and cream mixed bouquet",
    url: new URL('../assets/images/whatsapp_03.jpeg', import.meta.url).href,
  },
  {
    label: "Blush pink lily and rose arrangement",
    url: new URL('../assets/images/whatsapp_04.jpeg', import.meta.url).href,
  },
  {
    label: "Purple and white outdoor floral display",
    url: new URL('../assets/images/whatsapp_05.jpeg', import.meta.url).href,
  },
  {
    label: "Purple, white and blush mixed bouquet",
    url: new URL('../assets/images/whatsapp_06.jpeg', import.meta.url).href,
  },
  {
    label: "Moitalel flower promotion image",
    url: new URL('../assets/images/whatsapp_07.jpeg', import.meta.url).href,
  },
  {
    label: "White lily and seasonal greenery arrangement",
    url: new URL('../assets/images/whatsapp_08.jpeg', import.meta.url).href,
  },
  {
    label: "Red, pink and white lily bouquet",
    url: new URL('../assets/images/whatsapp_09.jpeg', import.meta.url).href,
  },
  {
    label: "Colourful mixed market flowers",
    url: new URL('../assets/images/whatsapp_10.jpeg', import.meta.url).href,
  },
  {
    label: "Pastel pink mixed bouquet",
    url: new URL('../assets/images/whatsapp_11.jpeg', import.meta.url).href,
  },
  {
    label: "Bright pink daisy and gerbera-style bouquet",
    url: new URL('../assets/images/whatsapp_12.jpeg', import.meta.url).href,
  },
  {
    label: "Blush rose and lily round arrangement",
    url: new URL('../assets/images/whatsapp_13.jpeg', import.meta.url).href,
  },
  {
    label: "Pink and red mixed flower arrangement",
    url: new URL('../assets/images/whatsapp_14.jpeg', import.meta.url).href,
  },
  {
    label: "White lily bouquet with red accents",
    url: new URL('../assets/images/whatsapp_15.jpeg', import.meta.url).href,
  },
  {
    label: "Blue rose bouquet",
    url: new URL('../assets/images/whatsapp_16.jpeg', import.meta.url).href,
  },
  {
    label: "Grand round red rose bouquet",
    url: new URL('../assets/images/whatsapp_17.jpeg', import.meta.url).href,
  },
  {
    label: "Pastel pink and white mixed bouquet",
    url: new URL('../assets/images/whatsapp_18.jpeg', import.meta.url).href,
  },
  {
    label: "Deep red rose bouquet",
    url: new URL('../assets/images/whatsapp_19.jpeg', import.meta.url).href,
  },
  {
    label: "Pink and purple mixed hand-tied bouquet",
    url: new URL('../assets/images/whatsapp_20.jpeg', import.meta.url).href,
  },
  {
    label: "Pink, white and green mixed bouquet",
    url: new URL('../assets/images/whatsapp_21.jpeg', import.meta.url).href,
  },
  {
    label: "Pink lily and rose arrangement",
    url: new URL('../assets/images/whatsapp_22.jpeg', import.meta.url).href,
  },
  {
    label: "Pink and white seasonal bouquet",
    url: new URL('../assets/images/whatsapp_23.jpeg', import.meta.url).href,
  },
  {
    label: "Red rose bouquet",
    url: new URL('../assets/images/whatsapp_24.jpeg', import.meta.url).href,
  },
  {
    label: "Pink and white lily arrangement",
    url: new URL('../assets/images/whatsapp_25.jpeg', import.meta.url).href,
  },
  {
    label: "Orange and yellow seasonal bouquet",
    url: new URL('../assets/images/whatsapp_26.jpeg', import.meta.url).href,
  },
  {
    label: "Bright tropical mixed bouquet",
    url: new URL('../assets/images/whatsapp_27.jpeg', import.meta.url).href,
  },
  {
    label: "Pink and white garden-style bouquet",
    url: new URL('../assets/images/whatsapp_28.jpeg', import.meta.url).href,
  },
  {
    label: "White and pink mixed bouquet",
    url: new URL('../assets/images/whatsapp_29.jpeg', import.meta.url).href,
  },
  {
    label: "Colourful turquoise, pink and white celebration arrangement",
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
    title: 'Purple, White & Blush Seasonal Bouquet',
    description:
      'A hand-tied arrangement of purple and white blooms with soft blush accents and fresh greenery. The photograph shows the actual colour palette and wrapping.',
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
    title: 'Vivid Pink Mixed Flower Bouquet',
    description:
      'A full, rounded bouquet of vivid pink daisy- and gerbera-style flowers with smaller seasonal blooms. A bright choice for celebrations and gifting.',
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
    title: 'White Lily & Greenery Bouquet',
    description:
      'A natural-looking arrangement featuring white lilies, unopened lily buds and fresh foliage. The photograph does not clearly show yellow accent flowers.',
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
    title: 'Pink and White Wrapped Mixed Bouquet',
    description:
      'A compact wrapped arrangement of pink and white seasonal flowers with rounded blooms and delicate filler. Flower varieties may vary with availability.',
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
    title: 'Pink and White Lily Mixed Bouquet',
    description:
      'A colourful hand-tied bouquet combining pink and white flowers, including prominent lily-shaped blooms and fresh foliage.',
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
    title: 'Purple, Pink & White Market Flower Mix',
    description:
      'A mixed selection of purple, pink and white seasonal flowers, photographed as a loose market-style arrangement.',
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
    title: 'Pink, White & Purple Garden Bouquet',
    description:
      'A soft mixed bouquet of pink and white focal blooms with purple accents and greenery, gathered in a natural garden style.',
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
    title: 'Purple & White Floral Display',
    description:
      'A long outdoor display of purple and white flowers arranged along a garden bed. This is not an orchid product.',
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
    title: 'Pink & White Lily Gift Bouquet',
    description:
      'A hand-tied pink and white bouquet with lily-shaped blooms, roses and small seasonal filler flowers, finished in gift wrapping.',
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
    id: 'wildfire_flowers',
    name: 'Wildfire Flowers',
    region: 'Lake Naivasha, Nakuru County',
    country: 'Kenya',
    elevation: 'Not published',
    specialty: 'Roses and Hypericum',
    story:
      'A family-owned flower farm on the shores of Lake Naivasha. Wildfire describes its growing approach as focused on sustainability, including vermiculture, biochar composting and integrated pest management. The farm also reports carbon-neutral certification by One Carbon World.',
    harvestSchedule: 'Contact farm for availability',
    image: 'https://static.wixstatic.com/media/15fac2_6a871b73a05841a39a220b36090a6426~mv2.jpg/v1/fill/w_960%2Ch_720%2Cal_c%2Cq_80%2Cenc_avif%2Cquality_auto/Field-54.jpg',
    featuredCategory: 'roses',
    website: 'https://www.wildfire-flowers.com/',
  },
  {
    id: 'cenacle_kenya',
    name: 'Cenacle Kenya Limited',
    region: 'North Lake, Naivasha',
    country: 'Kenya',
    elevation: 'About 1,900 m',
    specialty: 'Specialty summer flowers: Limonium, Gypsophila, Tweedia, Delphinium and Hypericum',
    story:
      'Founded in 2014, Cenacle Kenya grows more than 40 varieties of specialty cut flowers for export markets. Its published certifications include GlobalG.A.P., Sedex Advance and Kenya Flower Council Silver.',
    harvestSchedule: 'Contact farm for availability',
    image: 'https://cenaclekenya.co.ke/studio%20farm%20photos/IMG_1993.jpg',
    featuredCategory: 'wildflowers',
    website: 'https://cenaclekenya.co.ke/',
  },
  {
    id: 'aquila_flower_farm',
    name: 'Aquila Flower Farm',
    region: 'South Lake Road, Naivasha',
    country: 'Kenya',
    elevation: 'About 2,000 m',
    specialty: 'Export roses and fillers',
    story:
      'Aquila states that its Naivasha operation grows roses and fillers across 32 hectares of greenhouses, with production supplying markets in Europe, South Africa, Australia, the Middle East and Japan.',
    harvestSchedule: 'Contact farm for availability',
    image: 'https://www.aquilaflowers.com/',
    featuredCategory: 'roses',
    website: 'https://www.aquilaflowers.com/',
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
