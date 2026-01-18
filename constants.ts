import { Product, SiteSettings, StrainType } from './types';

// Images provided in the prompt mapped to usage
export const IMAGES = {
  HERO_BG: "https://fs.hubspotusercontent00.net/hubfs/6063852/CBDBanner-1.jpg",
  HERO_PLANT: "https://png.pngtree.com/png-vector/20230906/ourmid/pngtree-cannabis-plant-isolated-png-image_10006764.png",
  SMOKE_TEXTURE: "https://raw.githubusercontent.com/SochavaAG/example-my-code/master/pens/animation-smoke-fog/smoke.png",
  LEAF_DISPLAY: "https://images.stockcake.com/public/7/e/f/7ef513ec-9afa-49e4-bb57-6463f8c8f622_large/cannabis-leaf-display-stockcake.jpg",
  BUD_CLOSEUP_1: "https://img.freepik.com/premium-photo/medical-marijuana-flower-cannabis-flower-bud-weed-strain_1048944-28667331.jpg",
  BUD_CLOSEUP_2: "https://media.istockphoto.com/id/1313663860/photo/indoor-planting-of-marijuana-of-the-amnesia-haze-type.jpg?s=612x612&w=0&k=20&c=TmmRao_f2V_YtI5bU8nGpmfllMxNTEEDMiV4mqB1Jpc=",
  AI_CULTIVATION: "https://img.freepik.com/free-photo/cultivation-cannabis-natural-environment-created-with-help-generative-ai-technology_185193-161950.jpg?semt=ais_hybrid&w=740&q=80",
  TEXTURE_BG: "https://media.istockphoto.com/id/1147128047/photo/marijuana-cannabis-leaf-background.jpg?s=612x612&w=0&k=20&c=woKbMR-Hxj72CJ2pHOdfmpaGM8sDKr9QE1phw4ugJEA=",
  
  // Category Icons (kept for fallback or other uses)
  CAT_CANNABIS: "https://goodlayers.b-cdn.net/cannamed/demo1/wp-content/uploads/sites/3/2020/04/icon01.png",
  CAT_CONCENTRATES: "https://goodlayers.b-cdn.net/cannamed/demo1/wp-content/uploads/sites/3/2020/04/icon02.png",
  CAT_EDIBLES: "https://goodlayers.b-cdn.net/cannamed/demo1/wp-content/uploads/sites/3/2020/04/icon03.png",
  CAT_VAPES: "https://goodlayers.b-cdn.net/cannamed/demo1/wp-content/uploads/sites/3/2020/04/icon06.png",
  CAT_CBD: "https://goodlayers.b-cdn.net/cannamed/demo1/wp-content/uploads/sites/3/2020/04/icon05.png",
  CAT_ACCESSORIES: "https://goodlayers.b-cdn.net/cannamed/demo1/wp-content/uploads/sites/3/2020/04/icon04.png"
};

export const CATEGORY_IMAGES: Record<string, string> = {
  'Cannabis': "https://highgradeonly.com/wp-content/uploads/2022/03/gkm_feature_1x1-1024x1024.jpg",
  'Concentrates': "https://greensativa.com/wp-content/uploads/2024/03/close-up-image-of-cannabis-concentrates.jpg",
  'Edibles': "https://highroadedibles.imgix.net/Consumer/Cannabis-Products/HighRoadEdibles_09.202417691.jpg?auto=format&fit=clip&q=80&w=736",
  'Vapes': "https://cheechandchong.com/cdn/shop/articles/cheech-and-chong-vapes_ce0f0ba5-2bd2-4dfb-b94b-734322af824b.webp?v=1746117933&width=1100",
  'CBD': "https://chillbud.qodeinteractive.com/wp-content/uploads/2022/05/shop-img1.jpg",
  'Accessories': "https://www.gearpatrol.com/wp-content/uploads/sites/2/2023/04/Best-Rolling-Papers-Refresh-rolling-paper-packs-gold-joint-Lead-jpg.webp?w=1200&h=1080&crop=1",
  'Bulk': "https://www.bulkbuddy.co/wp-content/uploads/2021/09/ODvMgmUI-500x500.jpeg"
};

export const INITIAL_SETTINGS: SiteSettings = {
  primaryColor: '#059669', // Emerald 600
  announcementText: 'FREE SHIPPING ON ORDERS OVER $99 | MEDICAL GRADE QUALITY',
  heroHeadline: 'Premium Cannabis Delivered Across Canada',
  contactEmail: 'contact@localkushdealer.ca',
  contactPhone: '+1 (800) 420-5555'
};

// Define Specific Curated Products
const SPECIFIC_PRODUCTS: Product[] = [
  // --- CANNABIS ---
  {
    id: '5',
    name: 'Sour Apple Killer',
    type: StrainType.HYBRID,
    category: 'Cannabis',
    thcPercent: 27,
    price: 15.00,
    image: "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Sour-apple-killer-strain-1-500x500.jpg",
    description: 'Semi-Dense & Perfect Cure. A potent hybrid strain known for its tart apple flavor and relaxing effects. Bud Size: Small - Medium - Large. Batch Date: Dec 20, 2025.',
    inStock: true,
    rating: 4.81,
    reviews: 107,
    flavor: ["Apple", "Candy", "Citrus", "Lemon", "Sour", "Spicy", "Sweet"],
    medical: ["ADD", "Anxiety", "Appetite", "Depression", "Epilepsy", "Inflammation", "Pain", "Stress"]
  },
  {
    id: '7',
    name: '94 Monkey (AAAA-)',
    type: StrainType.HYBRID,
    category: 'Cannabis',
    thcPercent: 26,
    price: 13.00,
    image: "https://www.bulkbuddy.co/wp-content/uploads/2026/01/94-Monkey-strain-500x500.jpg",
    description: 'Semi-Dense & Perfect Cure. Features visual bag appeal with Blueberry hints 🫐🫐. Flavors of Diesel, Gas, and Nutty vanilla. Batch: Jan 8, 2026.',
    inStock: true,
    rating: 4.69,
    reviews: 178,
    flavor: ["Diesel", "Gas", "Nutty", "Pungent", "Piney", "Sweet", "Skunk", "Vanilla"],
    features: ["AAAA- Grade", "High THC"]
  },
  {
    id: '10',
    name: 'Punch Funk AAAA+ Indica Craft',
    type: StrainType.INDICA,
    category: 'Cannabis',
    thcPercent: 28,
    price: 17.00,
    image: "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Punch-funk-craft-strain-500x500.jpg",
    description: 'Premium Craft Cannabis. Deep purple hues 🍆🍆 indicating a rich anthocyanin profile. Flavors of Grape, Pineapple, and Tropical berries. 5 Star Rating. Batch: Dec 31, 2025.',
    inStock: true,
    rating: 5.0,
    reviews: 51,
    flavor: ["Berry", "Citrus", "Earthy", "Fruity", "Grape", "Nutty", "Pineapple", "Sweet", "Tropical"],
    features: ["AAAA+ Craft", "Top Shelf"]
  },
  {
    id: 'c4',
    name: 'Shake/Trim Ace Killer OG',
    type: 'Shake/Trim',
    category: 'Cannabis',
    thcPercent: 18,
    price: 12.00,
    image: "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Ace-killer-og-strain-500x500.jpg",
    description: 'Premium quality shake/trim derived from Ace Killer OG flower. Excellent for baking, extractions, or budget-friendly smoking options.',
    inStock: true,
    rating: 4.89,
    reviews: 32,
    features: ["Budget Friendly", "Baking Ready"]
  },
  {
    id: 'c5',
    name: 'Bombsicle AAAA+ Indica Craft',
    type: StrainType.INDICA,
    category: 'Cannabis',
    thcPercent: 30,
    price: 18.00,
    image: IMAGES.BUD_CLOSEUP_1,
    description: 'An explosive Indica craft strain featuring distinct purple hints 🍇. Offers a sweet, fruity profile with sugared strawberry notes. Powerful relief for chronic conditions.',
    inStock: true,
    rating: 4.88,
    reviews: 42,
    flavor: ["Berry", "Cherry", "Cheese", "Fruity", "Sugary", "Strawberry", "Sweet"],
    medical: ["ADD", "Depression", "Headaches", "Insomnia", "Migraines", "Pain", "Stress"],
    features: ["AAAA+ Craft", "High Potency"]
  },
  {
    id: 'c6',
    name: 'Ahi Tuna Kush',
    type: StrainType.INDICA,
    category: 'Cannabis',
    thcPercent: 27,
    price: 15.00,
    image: IMAGES.BUD_CLOSEUP_2,
    description: 'A pungent and potent heavy hitter. Visuals include alien-like purple hints 👾. Known for its gas and diesel terpene profile. Batch: Jan 16, 2026.',
    inStock: true,
    rating: 4.65,
    reviews: 85,
    flavor: ["Citrus", "Diesel", "Earthy", "Floral", "Gas", "Kush", "Pungent", "Skunk"],
    features: ["Gas Profile", "Heavy Hitter"]
  },
  {
    id: '1',
    name: 'Critical Kush',
    type: StrainType.INDICA,
    category: 'Cannabis',
    thcPercent: 25,
    price: 35.00,
    image: IMAGES.BUD_CLOSEUP_1,
    description: 'A powerful indica strain perfect for relaxation and sleep aid.',
    inStock: true
  },
  {
    id: '2',
    name: 'Amnesia Haze',
    type: StrainType.SATIVA,
    category: 'Cannabis',
    thcPercent: 22,
    price: 45.00,
    image: IMAGES.BUD_CLOSEUP_2,
    description: 'Uplifting sativa dominant strain with citrus notes.',
    inStock: true
  },
  {
    id: '3',
    name: 'Blue Dream',
    type: StrainType.HYBRID,
    category: 'Cannabis',
    thcPercent: 19,
    price: 38.00,
    image: IMAGES.LEAF_DISPLAY,
    description: 'Balanced hybrid offering full-body relaxation with gentle cerebral invigoration.',
    inStock: true
  },
  {
    id: '6',
    name: '$39/oz Mixed Strain (POPCORN)',
    type: StrainType.HYBRID,
    category: 'Cannabis',
    thcPercent: 17,
    price: 39.00,
    image: "https://www.bulkbuddy.co/wp-content/uploads/2021/09/ODvMgmUI-500x500.jpeg",
    description: 'Budget friendly popcorn buds. Dense/Fluffy texture. Good for PTSD, Nausea, Migraines, Stress.',
    inStock: true,
    rating: 4.5,
    reviews: 500
  },
  {
    id: '8',
    name: '94 Octane',
    type: StrainType.INDICA,
    category: 'Cannabis',
    thcPercent: 27,
    price: 15.00,
    image: "https://www.bulkbuddy.co/wp-content/uploads/2025/11/94-octane-strain-1-500x500.jpg",
    description: 'Semi-Dense texture. Effective for Insomnia, Inflammation, Pain. High THC content.',
    inStock: true,
    rating: 4.62,
    reviews: 180
  },
  {
    id: '9',
    name: 'Ace Killer OG',
    type: StrainType.INDICA,
    category: 'Cannabis',
    thcPercent: 26,
    price: 14.00,
    image: "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Ace-killer-og-strain-500x500.jpg",
    description: 'Grade AAAA-. Flavors: Kush, Spicy, Herbal, Citrus. Top rated strain.',
    inStock: true,
    rating: 4.8,
    reviews: 394
  },

  // --- VAPES (New) ---
  {
    id: 'v1',
    name: 'THC Dual Chamber Disposable Vape | 6ML',
    type: StrainType.HYBRID,
    category: 'Vapes',
    price: 70.00,
    image: "https://www.bulkbuddy.co/wp-content/uploads/2024/11/Gorilla-Glue-4-6000-mg-500x500.jpg",
    description: "Dual chamber design. Each side of the cartridge is filled with a different flavor with a total of 6 mL of THC oil.",
    inStock: true,
    brand: 'Keo Extracts',
    features: ["Standard 510 Thread", "USB-C charge port", "Rechargeable", "Dual chamber"]
  },
  {
    id: 'v2',
    name: 'THC Disposable Vape Pen | 2ML',
    type: StrainType.HYBRID,
    category: 'Vapes',
    price: 35.00,
    image: "https://www.bulkbuddy.co/wp-content/uploads/2024/11/Gorilla-Glue-4-2000-mg-500x500.jpg",
    description: "Elevate your cannabis experience with Keo Extract's new disposable vape pen filled with 2 mL of THC oil.",
    inStock: true,
    brand: 'Keo Extracts',
    features: ["Standard 510 Thread", "USB-C charge port", "Rechargeable"]
  },
  {
    id: 'v3',
    name: 'THC Disposable Vape Pen | 3ML',
    type: StrainType.SATIVA,
    category: 'Vapes',
    price: 48.00,
    image: "https://www.bulkbuddy.co/wp-content/uploads/2024/11/Gorilla-4-Disposable-Pen-3000mg-500x500.jpg",
    description: "Each Premium Distillate cartridge is filled with 3 mL of THC oil in a sleek new design.",
    inStock: true,
    brand: 'Keo Extracts',
    features: ["Standard 510 Thread", "USB-C charge port", "Rechargeable"]
  },
  {
    id: 'v4',
    name: 'Premium Distillate THC Vape | 2ML',
    type: StrainType.SATIVA,
    category: 'Vapes',
    price: 40.00,
    image: "https://www.bulkbuddy.co/wp-content/uploads/2025/06/sohigh-disposible-2ml-sativa-cover-500x500.jpeg",
    description: "Lab Tested at 92% and greater. Solventless and infused with natural terpenes.",
    inStock: true,
    rating: 4.83,
    reviews: 6,
    brand: 'So High Extracts'
  },
  {
    id: 'v5',
    name: 'Premium Distillate THC Vape Cart',
    type: StrainType.HYBRID,
    category: 'Vapes',
    price: 30.00,
    image: "https://www.bulkbuddy.co/wp-content/uploads/2021/01/buy-no-name-vape-1-500x500.jpg",
    description: "1.1 mL of THC oil. Pure formula without harmful additives like Vitamin E or PG/VG.",
    inStock: true,
    rating: 4.5,
    reviews: 340,
    brand: 'White Tips'
  },
  {
    id: 'v6',
    name: 'Shatter THC Vape Cartridge | 1ML',
    type: StrainType.INDICA,
    category: 'Vapes',
    price: 38.00,
    image: "https://www.bulkbuddy.co/wp-content/uploads/2020/03/xo-extracts-liquid-thc-carts-500x500.jpg",
    description: "Premium Shatter vape pen cartridge filled with 1 mL of THC oil. Standard 510 thread.",
    inStock: true,
    rating: 4.68,
    reviews: 126,
    brand: 'XO Extracts'
  },
  
  // --- ACCESSORIES ---
  {
    id: '11',
    name: 'Juicy Jays Blueberry Rolling Papers',
    type: StrainType.ACCESSORY,
    category: 'Accessories',
    price: 3.00,
    image: "https://www.bulkbuddy.co/wp-content/uploads/2025/07/Juicy-Jays-Blueberry-rolling-papers-500x500.webp",
    description: '100% rice paper with soy-based ink. Triple-dip flavor system.',
    inStock: true,
    flavor: 'Blueberry',
    features: ["Acacia gumline", "32 leaves", "Non-GMO"]
  },
  {
    id: '12',
    name: 'Melon Puff Biodegradable Tray',
    type: StrainType.ACCESSORY,
    category: 'Accessories',
    price: 29.99,
    image: "https://www.bulkbuddy.co/wp-content/uploads/2025/02/Melon-trays-purple-500x500.jpg",
    description: '100% Biodegradable Hemp rolling tray.',
    inStock: true,
    material: 'Hemp',
    features: ["Eco-friendly", "Built-in funnel lip", "Durable"]
  },

  // --- CONCENTRATES ---
  {
    id: '13',
    name: 'Ace Killer OG Shatter',
    type: 'Shatter',
    category: 'Concentrates',
    price: 21.00,
    image: "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Ace-killer-og-shatters-w-500x500.jpg",
    description: 'Perfectly snaps. Flavors: Mint, Pine, Skunk, Vanilla.',
    inStock: true,
    rating: 5.0,
    reviews: 16,
    thcPercent: 78,
    texture: 'Snap & Pull'
  },
  {
    id: '14',
    name: 'Blueberry Cookies Full Melt Hash',
    type: 'Hash',
    category: 'Concentrates',
    price: 18.00,
    image: "https://www.bulkbuddy.co/wp-content/uploads/2024/08/Blueberry-Cookies-Full-Melt-Hash-500x500.jpg",
    description: 'Medium Brown color, Soft texture.',
    inStock: true,
    rating: 4.87,
    reviews: 23,
    texture: 'Soft / Full Melt'
  },
  {
    id: '15',
    name: 'Afghan Kush Shatter',
    type: 'Shatter',
    category: 'Concentrates',
    price: 21.00,
    image: "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Afghan-kush-shatter-w-500x500.jpg",
    description: 'Earthy, Herbal, Kush, Spicy flavors.',
    inStock: true,
    rating: 4.88,
    reviews: 26,
    thcPercent: 79,
    texture: 'Glassy'
  },
  {
    id: '16',
    name: 'Batman Hash',
    type: 'Hash',
    category: 'Concentrates',
    price: 6.00,
    image: "https://www.bulkbuddy.co/wp-content/uploads/2025/02/Batman-hash-500x500.jpg",
    description: 'Dark Brown color, Medium texture.',
    inStock: true,
    rating: 4.96,
    reviews: 24,
    texture: 'Medium'
  },
  {
    id: '17',
    name: 'Blue Zushi Live Resin',
    type: 'Live Resin',
    category: 'Concentrates',
    price: 42.00,
    image: "https://www.bulkbuddy.co/wp-content/uploads/woocommerce-placeholder-500x500.png",
    description: 'Floral, Pine, Spicy flavors. High Terpenes.',
    inStock: true,
    rating: 4.87,
    reviews: 15,
    thcPercent: 77,
    terpenes: '21-30%'
  },
  {
    id: '18',
    name: 'GMO Cookies Shatter',
    type: 'Shatter',
    category: 'Concentrates',
    price: 21.00,
    image: "https://www.bulkbuddy.co/wp-content/uploads/2025/12/GMO-Cookies-shatter-w-500x500.jpg",
    description: 'Coffee, Fuel, Herbal, Pungent flavors.',
    inStock: true,
    rating: 5.0,
    reviews: 36,
    thcPercent: 80,
    texture: 'Stable'
  },

  // --- EDIBLES ---
  {
    id: 'e1',
    name: 'Almond Crunch Bar Chocolate',
    type: StrainType.CBD,
    category: 'Edibles',
    dosage: '500mg CBD',
    brand: 'Keo Edibles',
    price: 22.00,
    medical: ['Pain', 'Anxiety', 'Insomnia'],
    features: ['Relax', 'Calm'],
    image: 'https://www.bulkbuddy.co/wp-content/uploads/2025/10/Almond-crunch-chocolate-bar-500x500.jpg',
    description: 'Rich white chocolate blended and topped with ground almonds and calming CBD.',
    inStock: true
  },
  {
    id: 'e2',
    name: 'CBD Infused Lip Balm',
    type: StrainType.CBD,
    category: 'Edibles',
    dosage: '5mg CBD',
    brand: 'Lumi Wellness',
    price: 5.00,
    medical: ['Moisturize', 'Inflammation', 'Calming'],
    features: ['Relaxed', 'Calm'],
    image: 'https://www.bulkbuddy.co/wp-content/uploads/2025/10/IMG_5606-500x500.jpg',
    description: 'All-natural CBD Lip Balm packed with nourishing botanicals.',
    inStock: true
  },
  {
    id: 'e3',
    name: 'Choc’lit Crunch Bar Chocolate',
    type: StrainType.CBD,
    category: 'Edibles',
    dosage: '500mg CBD',
    brand: 'Keo Edibles',
    price: 22.00,
    image: 'https://www.bulkbuddy.co/wp-content/uploads/2025/10/KEO-CBD-CHOCOLATE-all-500x500.jpg',
    description: 'Crispy rice meets smooth chocolate and soothing CBD.',
    inStock: true
  },
  {
    id: 'e4',
    name: 'Cookies ’N’ Crème Chocolate',
    type: StrainType.CBD,
    category: 'Edibles',
    dosage: '500mg CBD',
    brand: 'Keo Edibles',
    price: 22.00,
    image: 'https://www.bulkbuddy.co/wp-content/uploads/2025/10/Cookies-n-cream-chocolate-bars-1-500x500.jpg',
    description: 'Creamy white chocolate, crunchy cookie bits, and soothing CBD.',
    inStock: true
  },
  {
    id: 'e5',
    name: 'Fruity Pebbles White Chocolate',
    type: StrainType.CBD,
    category: 'Edibles',
    dosage: '500mg CBD',
    brand: 'Keo Edibles',
    price: 22.00,
    image: 'https://www.bulkbuddy.co/wp-content/uploads/2025/10/Fruity-pebbles-chocolate-bar-500x500.jpg',
    description: 'Creamy white chocolate packed with crunchy Fruity Pebbles.',
    inStock: true
  },
  {
    id: 'e7',
    name: '1:1 Black Cherry ZzZ Bomb',
    type: StrainType.INDICA,
    category: 'Edibles',
    dosage: '40mg THC + 40mg CBD',
    brand: 'Twisted Extracts',
    price: 12.00,
    medical: ['Insomnia', 'Anxiety', 'Pain'],
    features: ['Chill', 'Sleepy', 'Calm'],
    image: 'https://www.bulkbuddy.co/wp-content/uploads/2019/11/black-cherry-thc-cbd-1-1-twisted-500x500.jpg',
    description: 'Combine the best of both worlds; indica-derived THC with the anti-anxiety benefits of CBD.',
    inStock: true
  },
  {
    id: 'e8',
    name: '1:1 Cara Melts | Indica',
    type: StrainType.INDICA,
    category: 'Edibles',
    dosage: '40mg CBD:THC',
    brand: 'Twisted Extracts',
    price: 13.00,
    medical: ['Stress', 'Pain', 'Appetite', 'Fun'],
    features: ['Sleepy', 'Chill', 'Calm', 'Relax'],
    image: 'https://www.bulkbuddy.co/wp-content/uploads/2020/04/TwistedCaraIndica1to1-500x500.jpg',
    description: 'Individually wrapped creamy, buttery caramels infused with cannabis oil.',
    inStock: true
  },
  {
    id: 'e9',
    name: '1:1 Cara Melts (Sativa)',
    type: StrainType.SATIVA,
    category: 'Edibles',
    dosage: '40mg (1:1)',
    brand: 'Twisted Extracts',
    price: 13.00,
    image: 'https://www.bulkbuddy.co/wp-content/uploads/2020/04/TwistedCaraSativa1to1-500x500.jpg',
    description: 'Creamy caramels with an uplifting sativa blend.',
    inStock: true
  },
  {
    id: 'e10',
    name: '1:1 Halley’s Comet Grape Jelly Bomb',
    type: StrainType.SATIVA,
    category: 'Edibles',
    dosage: '40mg THC + 40mg CBD',
    brand: 'Twisted Extracts',
    price: 12.00,
    medical: ['Anxiety', 'Inflammation', 'Pain', 'Fun'],
    features: ['Happy', 'Uplifted', 'Calm'],
    image: 'https://www.bulkbuddy.co/wp-content/uploads/2019/11/TwistedExtractsGrapeHalleysNEW-500x500.jpg',
    description: 'Full spectrum CBD gummy great for kicking chronic pain and helping you relax.',
    inStock: true
  },
  {
    id: 'e11',
    name: '1:1 THC:CBD Tincture Drops | Indica',
    type: StrainType.INDICA,
    category: 'Edibles',
    dosage: '1000mg/2000mg',
    brand: 'Keo Edibles',
    price: 54.00,
    medical: ['Anxiety', 'Pain', 'Migraines'],
    features: ['Relaxed', 'Happy', 'Calm'],
    image: 'https://www.bulkbuddy.co/wp-content/uploads/2020/10/buy-cbd-thc-2000mg-tincture-500x500.jpg',
    description: 'Consistent and reliable delivery system for the ingestion of Cannabis.',
    inStock: true
  },
  {
    id: 'e12',
    name: 'Rice Krispie Bar',
    type: StrainType.HYBRID,
    category: 'Edibles',
    dosage: '400mg THC',
    brand: 'Keo Edibles',
    price: 18.00,
    medical: ['Insomnia', 'Pain', 'Stress'],
    features: ['Happy', 'Relaxed', 'Sleepy', 'Hungry'],
    image: 'https://www.bulkbuddy.co/wp-content/uploads/2026/01/signal-2026-01-09-205306-500x500.jpeg',
    description: 'Crafted to deliver a smooth, enjoyable experience from start to finish.',
    inStock: true
  },
  {
    id: 'e13',
    name: 'Keo’Pops Lollipops',
    type: StrainType.HYBRID,
    category: 'Edibles',
    dosage: '40mg THC',
    brand: 'Keo Edibles',
    price: 5.00,
    medical: ['Depression', 'Anxiety', 'Stress'],
    features: ['Sleepy', 'Happy', 'Calm', 'Relax'],
    image: 'https://www.bulkbuddy.co/wp-content/uploads/2024/03/keo-3-lollipops-design-2-edited-500x500.jpg',
    description: 'Medicated treats to satisfy your sweet tooth and give you THC relief.',
    inStock: true
  }
];

// Generator to reach ~150 products
const MORE_STRAINS = [
    "Purple Haze", "OG Kush", "Girl Scout Cookies", "Sour Diesel", "Jack Herer",
    "White Widow", "Northern Lights", "Bubba Kush", "AK-47", "Blue Cheese",
    "Strawberry Cough", "Chemdawg", "Trainwreck", "Super Silver Haze", "Skywalker OG",
    "Durban Poison", "Lemon Haze", "Pineapple Express", "Granddaddy Purple", "Gelato",
    "Zkittlez", "Wedding Cake", "Runtz", "Sherbert", "Biscotti", "Do-Si-Dos",
    "Gushers", "Jealousy", "Gary Payton", "Cereal Milk", "Apple Fritter",
    "Oreoz", "Slurricane", "MAC 1", "Ice Cream Cake", "Purple Punch",
    "Mimosa", "Sundae Driver", "Forbidden Fruit", "Cherry Pie", "Tangie",
    "Maui Wowie", "Golden Goat", "Chocolope", "Island Sweet Skunk", "Super Lemon Haze",
    "God's Gift", "LSD", "Green Crack", "Alaskan Thunder Fuck", "Bruce Banner"
];

const generateMoreProducts = (): Product[] => {
    return MORE_STRAINS.flatMap((name, i) => {
        // Create 2 variations for each strain name to bulk up inventory
        return [
            {
                id: `gen_${i}_aaaa`,
                name: `${name} (AAAA+)`,
                type: i % 2 === 0 ? StrainType.INDICA : StrainType.SATIVA,
                category: 'Cannabis',
                thcPercent: 24 + (i % 8),
                price: 180.00, // Premium Ounce Pricing usually
                image: i % 2 === 0 ? IMAGES.BUD_CLOSEUP_1 : IMAGES.BUD_CLOSEUP_2,
                description: `Premium AAAA+ grade ${name}. Dense buds, perfect cure, and high potency. Sourced from top local growers.`,
                inStock: true,
                rating: 4.5 + (i % 5) / 10,
                reviews: 10 + i * 2,
                features: ['AAAA+', 'Premium', 'Top Shelf'],
                medical: ['Stress', 'Pain', 'Insomnia']
            },
            {
                id: `gen_${i}_budget`,
                name: `${name} (Popcorn)`,
                type: i % 2 === 0 ? StrainType.INDICA : StrainType.SATIVA,
                category: 'Cannabis',
                thcPercent: 18 + (i % 6),
                price: 89.00, // Budget Pricing
                image: IMAGES.LEAF_DISPLAY,
                description: `Budget friendly popcorn buds of ${name}. Great value for daily use without compromising on effect.`,
                inStock: true,
                rating: 4.2,
                reviews: 5 + i,
                features: ['Budget', 'Value', 'Bulk'],
                medical: ['Appetite', 'Relaxation']
            }
        ];
    });
};

export const INITIAL_PRODUCTS: Product[] = [
  ...SPECIFIC_PRODUCTS,
  ...generateMoreProducts()
];

export const MAIN_MENU = [
  { label: 'Home', path: '/' },
  { label: 'Shop', path: '/shop' },
  { label: 'How to pay', path: '/how-to-pay' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'Contact', path: '/contact' },
];

export const CATEGORIES = [
  { name: 'Cannabis', subcategories: [] },
  { name: 'Concentrates', subcategories: [] },
  { name: 'Edibles', subcategories: [] },
  { name: 'Vapes', subcategories: [] },
  { name: 'CBD', subcategories: [] },
  { name: 'Accessories', subcategories: [] },
];