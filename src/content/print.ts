export type PrintCategoryId = "stickers" | "banners-flex" | "cards-standees" | "custom-collateral";

export type PrintCategory = {
  id: PrintCategoryId;
  title: string;
  subtitle: string;
  description: string;
  formats: string[];
  applications: string[];
  specNote: string;
};

export const PRINT_CATEGORIES: PrintCategory[] = [
  {
    id: "stickers",
    title: "Stickers & Labels",
    subtitle: "Custom shapes, packaging seals & brand decals",
    description:
      "Die-cut stickers, roll or sheet product labels, jar seals, and brand decals produced to fit pouches, boxes, bottles, and giveaways.",
    formats: ["Die-cut custom shapes", "Matte & gloss finishes", "Product & pouch labels", "Tamper & packaging seals"],
    applications: ["Food & D2C pouches", "Candle & bottle jars", "Laptop & event decals", "Retail packaging"],
    specNote: "Illustrative material visual — print specifications confirmed per order.",
  },
  {
    id: "banners-flex",
    title: "Banners & Flex",
    subtitle: "Large-format outdoor & indoor displays",
    description:
      "High-contrast flex banners, shopfront fascia prints, rollup standees, and event backdrops engineered for clear visibility from a distance.",
    formats: ["Standard & star flex", "Event & shopfront banners", "Roll-up & X-standees", "Eyelet & framing options"],
    applications: ["Storefront signage", "Exhibitions & stalls", "Promotional offers", "Directional event boards"],
    specNote: "Illustrative material visual — sizes tailored to your installation space.",
  },
  {
    id: "cards-standees",
    title: "Cards, Menus & QR Standees",
    subtitle: "Countertop & tactile business print",
    description:
      "Visiting cards, laminated or textured menus, counter QR posters, and table standees designed to bridge physical spaces with digital actions.",
    formats: ["Business cards", "Counter QR posters", "Table-top menus & tent cards", "Event passes & vouchers"],
    applications: ["Restaurants & cafés", "Print & retail counters", "Salons & clinics", "Office reception desks"],
    specNote: "Illustrative material visual — pairs directly with QR or NFC setups.",
  },
  {
    id: "custom-collateral",
    title: "Custom Business Print",
    subtitle: "Brochures, sleeves & short-to-bulk runs",
    description:
      "Flyers, product inserts, packaging sleeves, notebooks, and custom print runs tailored for businesses needing consistent quality from small batches upward.",
    formats: ["Flyers & leaflets", "Packaging sleeves & inserts", "Catalogues & booklets", "Branded stationery"],
    applications: ["Product launches", "Trade buyer packs", "Corporate kits", "Local campaigns"],
    specNote: "Illustrative material visual — share your dimensions and quantity for a quote.",
  },
];

export const PRINT_ORDER_STEPS = [
  {
    step: "01",
    title: "Share what you need",
    text: "Pick a printing category, enter approximate size and quantity, and submit the form or message us directly on WhatsApp.",
  },
  {
    step: "02",
    title: "Artwork & material check",
    text: "Share your print-ready file (PDF/AI/CDR/PNG) or ask us to prepare the layout. We confirm dimensions, stock, and finish before printing.",
  },
  {
    step: "03",
    title: "Production & quality check",
    text: "Your order moves into print production with trim, colour, and finish checked against the approved specification.",
  },
  {
    step: "04",
    title: "Dispatch or pickup",
    text: "Collect from Ahmedabad or receive delivery directly to your business address.",
  },
] as const;

export const PRINT_FAQ = [
  {
    q: "What printing categories can I order right now?",
    a: "We accept active physical printing orders for custom stickers and product labels, banners and flex prints, business cards, menus, counter QR standees, and custom business print collateral like flyers and packaging inserts.",
  },
  {
    q: "How do I send my artwork or design file?",
    a: "You can include a Google Drive, Canva, or reference link in the enquiry form, or send your file directly on WhatsApp (+91 96620 70751) after submitting your details.",
  },
  {
    q: "What if I don't have a print-ready design yet?",
    a: "Let us know in your enquiry. Our Branding & Design team can prepare print-ready artwork for labels, banners, menus, and cards before production starts.",
  },
  {
    q: "How is this different from Xerox Buddy?",
    a: "Xerox Buddy is our software product built for independent xerox and print shop owners to accept walk-in QR document uploads. Priinteve Print & Production is our active custom printing service for stickers, banners, flex, and business print orders.",
  },
];
