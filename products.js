// ============================================================
// Creative Digital — Product catalogue
// ALL PRICES LIVE HERE. Edit a price below and it updates
// everywhere on the store (cards, bundles, filters).
// Buy links currently point to the Payhip store homepage;
// replace each product's buyUrl with its own Payhip product
// link once the products are uploaded to Payhip.
// ============================================================

const PAYHIP_STORE_URL = "https://payhip.com/Otoukimt";

const PRODUCTS = [
  // ---------- SVG Cutting Files — $3 each ----------
  {
    id: "svg-zellige-star",
    name: "Moroccan Zellige Star — SVG",
    category: "svg",
    categoryLabel: "SVG Cutting Files",
    image: "assets/moroccan-zellige-star.svg",
    description: "Eight-pointed zellige star tile motif. Single-colour line art for Cricut & Silhouette cutting, vinyl, stickers and cards.",
    price: 3,
    buyUrl: PAYHIP_STORE_URL,
    badge: null
  },
  {
    id: "svg-floral-mandala",
    name: "Floral Mandala — SVG",
    category: "svg",
    categoryLabel: "SVG Cutting Files",
    image: "assets/floral-mandala.svg",
    description: "Symmetrical floral mandala line art. Perfect for t-shirts, mugs, decals, wall art and paper crafts.",
    price: 3,
    buyUrl: PAYHIP_STORE_URL,
    badge: null
  },
  {
    id: "svg-eucalyptus",
    name: "Eucalyptus Branch — SVG",
    category: "svg",
    categoryLabel: "SVG Cutting Files",
    image: "assets/botanical-eucalyptus.svg",
    description: "Delicate eucalyptus branch line art. A botanical favourite for invitations, labels and home decor.",
    price: 3,
    buyUrl: PAYHIP_STORE_URL,
    badge: null
  },
  {
    id: "svg-crescent-stars",
    name: "Crescent Moon & Stars — SVG",
    category: "svg",
    categoryLabel: "SVG Cutting Files",
    image: "assets/crescent-moon-stars.svg",
    description: "Celestial crescent moon with stars. Ideal for nursery decor, Ramadan crafts, mugs and apparel.",
    price: 3,
    buyUrl: PAYHIP_STORE_URL,
    badge: null
  },
  {
    id: "svg-boho-rainbow",
    name: "Boho Rainbow & Sun — SVG",
    category: "svg",
    categoryLabel: "SVG Cutting Files",
    image: "assets/boho-rainbow.svg",
    description: "Boho rainbow with a rising sun. Warm and minimal — great for kids' rooms, shirts and stickers.",
    price: 3,
    buyUrl: PAYHIP_STORE_URL,
    badge: null
  },
  {
    id: "svg-arch-frame",
    name: "Moroccan Arch Frame — SVG",
    category: "svg",
    categoryLabel: "SVG Cutting Files",
    image: "assets/moroccan-arch-frame.svg",
    description: "Moroccan horseshoe arch frame with a geometric border. Beautiful for signs, prints and invitations.",
    price: 3,
    buyUrl: PAYHIP_STORE_URL,
    badge: null
  },

  // ---------- Colorful Prints — $3 each ----------
  {
    id: "png-zellige-pattern",
    name: "Colorful Zellige Pattern — PNG",
    category: "prints",
    categoryLabel: "Colorful Prints",
    image: "assets/colorful-zellige-pattern.png",
    description: "Vibrant zellige eight-pointed stars in turquoise, cobalt blue, saffron and terracotta. High-resolution print art.",
    price: 3,
    buyUrl: PAYHIP_STORE_URL,
    badge: null
  },
  {
    id: "png-marrakech-door",
    name: "Marrakech Door — PNG",
    category: "prints",
    categoryLabel: "Colorful Prints",
    image: "assets/marrakech-door.png",
    description: "Ornate arched doorway with teal zellige tilework and carved plaster. A statement piece for any wall.",
    price: 3,
    buyUrl: PAYHIP_STORE_URL,
    badge: null
  },
  {
    id: "png-atlas-sunset",
    name: "Atlas Mountains at Sunset — PNG",
    category: "prints",
    categoryLabel: "Colorful Prints",
    image: "assets/atlas-mountains-sunset.png",
    description: "The Atlas Mountains under a purple, orange and pink sunset sky. Calm, dramatic and full of colour.",
    price: 3,
    buyUrl: PAYHIP_STORE_URL,
    badge: null
  },
  {
    id: "png-lanterns",
    name: "Moroccan Lanterns — PNG",
    category: "prints",
    categoryLabel: "Colorful Prints",
    image: "assets/moroccan-lanterns.png",
    description: "Glowing colourful lanterns with intricate metalwork on deep teal. Warm light for any room.",
    price: 3,
    buyUrl: PAYHIP_STORE_URL,
    badge: null
  },
  {
    id: "png-mosaic",
    name: "Moroccan Mosaic — PNG",
    category: "prints",
    categoryLabel: "Colorful Prints",
    image: "assets/moroccan-mosaic.png",
    description: "Moroccan mosaic tilework in blue, green, yellow and white. A bold pattern for prints and sublimation.",
    price: 3,
    buyUrl: PAYHIP_STORE_URL,
    badge: null
  },
  {
    id: "png-desert-caravan",
    name: "Desert Caravan at Sunset — PNG",
    category: "prints",
    categoryLabel: "Colorful Prints",
    image: "assets/desert-caravan.png",
    description: "A camel caravan crossing golden dunes at golden hour. A journey captured in warm desert light.",
    price: 3,
    buyUrl: PAYHIP_STORE_URL,
    badge: null
  },

  // ---------- Bundles — best value ----------
  {
    id: "bundle-svg",
    name: "Complete SVG Bundle — All 6 Cutting Files",
    category: "bundles",
    categoryLabel: "Bundles",
    image: "assets/bundle-svg-preview.png",
    description: "All 6 Moroccan-inspired SVG cutting files in one ZIP — zellige star, mandala, eucalyptus, crescent & stars, boho rainbow and arch frame. Save 50% vs buying separately.",
    price: 9,
    buyUrl: PAYHIP_STORE_URL,
    badge: "Best value — save $9"
  },
  {
    id: "bundle-prints",
    name: "Complete Colorful Prints Bundle — All 6 PNGs",
    category: "bundles",
    categoryLabel: "Bundles",
    image: "assets/bundle-prints-preview.png",
    description: "All 6 full-colour Moroccan print designs in one ZIP — zellige pattern, Marrakech door, Atlas sunset, lanterns, mosaic and desert caravan. Save 50% vs buying separately.",
    price: 12,
    buyUrl: PAYHIP_STORE_URL,
    badge: "Best value — save $6"
  }
];
