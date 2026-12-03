import type { Media, Product } from "./types";

/*
 * Four live digital products built and operated by Priinteve Innovations LLP.
 * Features, descriptions, and external links match each product's live website.
 */

const shot = (slug: string, view: "desktop" | "mobile" | "section", alt: string): Media =>
  view === "mobile"
    ? { src: `/media/products/${slug}-mobile.webp`, alt, width: 390, height: 844 }
    : { src: `/media/products/${slug}-${view}.webp`, alt, width: 1440, height: 900 };

export const products: Product[] = [
  {
    slug: "nectcard",
    name: "Nectcard",
    icon: "card",
    status: "Live",
    liveUrl: "https://cards.priinteve.com/",
    videoId: "buYUgO7zWEA",
    category: "NFC and QR digital business cards",
    seo: {
      title: "Nectcard | NFC Business Cards & Digital Visiting Cards",
      description:
        "Nectcard NFC business cards share your contact details in one tap. Your live digital profile opens by tap or QR scan. Plastic, wooden and metal.",
    },
    h1: "Nectcard: one card, every way to connect",
    hero: "Digital business cards using NFC and QR technology. Share your contact details, socials, and gallery with a single tap or scan—no app required.",
    card: "Digital business cards using NFC and QR technology that open a live, editable profile.",
    how: [
      {
        heading: "Set up in minutes, share in a second",
        steps: true,
        items: [
          { title: "Sign up", text: "Choose a plastic, wooden, or metal card plan on cards.priinteve.com." },
          { title: "Build your profile", text: "Add your photo, company details, WhatsApp, links, and work gallery." },
          { title: "Tap or scan", text: "Share via NFC tap or QR backup in any phone browser, and edit details anytime." },
        ],
      },
    ],
    featuresHeading: "Built to replace paper reprints",
    features: [
      { title: "NFC tap + QR backup", text: "Works on any smartphone—tap with NFC or scan the printed QR code." },
      { title: "One-tap contact actions", text: "Save contact, call, WhatsApp, email, and website straight from the profile." },
      { title: "Media gallery & analytics", text: "Show up to 20 gallery images and 5 videos, and track profile views." },
      { title: "Always current & team-ready", text: "Update once and every shared card stays current; manage consistent cards across teams." },
    ],
    highlights: ["NFC tap", "QR backup", "No app needed", "Save contact", "Plastic, wood & metal", "Team management"],
    who: "Professionals, founders, sales teams, real estate agents, clinics, retail, and creators.",
    audiences: ["Professionals", "Sales teams", "Real estate", "Clinics", "Hospitality", "Creators"],
    faq: [],
    cta: { heading: "Visit Nectcard", button: "Visit Nectcard", href: "https://cards.priinteve.com/" },
    related: "ventadot",
    relatedServices: ["nfc-qr-solutions", "branding"],
    mock: { title: "Your Nectcard", rows: [["Save contact", "Tap"], ["WhatsApp · Call · Email", "NFC"], ["QR backup", "Scan"]] },
    builtFor: "Professionals, sales teams, and businesses",
    howCustomersUse: "Tap the NFC card or scan its QR code to open the live digital profile",
    media: {
      desktop: shot("nectcard", "desktop", "Nectcard website: NFC and QR digital business cards"),
      mobile: shot("nectcard", "mobile", "Nectcard profile on mobile"),
      section: shot("nectcard", "section", "Nectcard card templates for businesses"),
    },
  },
  {
    slug: "ventadot",
    name: "VentaDot",
    icon: "utensils",
    status: "Live",
    liveUrl: "https://menu.priinteve.com/",
    videoId: "WyNIzUqtJVY",
    category: "Restaurant QR & NFC ordering",
    seo: {
      title: "VentaDot | QR Table Ordering, Kitchen Display & GST Invoices",
      description:
        "Restaurant QR and NFC ordering, live kitchen display, pickup board, and GST-ready invoices at 0% commission.",
    },
    h1: "VentaDot: scan, order, pay, with zero commission",
    hero: "Restaurant QR and NFC ordering, live kitchen display, and GST-ready invoices—guests order from their browser while orders reach your kitchen instantaneously.",
    card: "Restaurant QR and NFC ordering, live kitchen display, and GST-ready invoices.",
    how: [
      {
        heading: "From table scan to served",
        steps: true,
        items: [
          { title: "Scan or tap", text: "Guests scan the table QR or tap NFC to open the live table menu in their browser." },
          { title: "Order", text: "Browse photos, veg/non-veg indicators, add-ons, and place orders directly." },
          { title: "Kitchen display", text: "Orders land live on the kitchen display as new, preparing, and ready with KOT support." },
          { title: "Pay & GST invoice", text: "Accept UPI, card, or counter cash at 0% commission with GST and FSSAI compliant invoices." },
        ],
      },
    ],
    featuresHeading: "Service without commission leakage",
    features: [
      { title: "Table QR & NFC ordering", text: "Unique codes per table with live floor activity and zero app downloads." },
      { title: "Live kitchen & pickup boards", text: "Sync kitchen status, thermal KOT printers, and counter pickup screens." },
      { title: "GST & FSSAI invoices", text: "Automated tax invoices with CGST/SGST breakdowns and optional WhatsApp receipts." },
      { title: "Instant menu & multi-branch control", text: "Update dishes, prices, stock, and peak-hour menus across outlets in real time." },
    ],
    highlights: ["Table QR & NFC", "Live kitchen display", "GST-ready invoices", "0% commission", "WhatsApp receipts", "Multi-branch"],
    who: "Cafés, fine dining, quick-service restaurants, food courts, bakeries, cloud kitchens, and bars.",
    audiences: ["Cafés", "Restaurants", "Food courts", "Cloud kitchens", "Bakeries", "Multi-branch groups"],
    faq: [],
    cta: { heading: "Visit VentaDot", button: "Visit VentaDot", href: "https://menu.priinteve.com/" },
    related: "xerox-buddy",
    relatedServices: ["nfc-qr-solutions", "whatsapp-bots"],
    mock: { title: "Live orders", rows: [["Table 14 · 2 items", "New"], ["Table 6 · Paneer tikka ×2", "Cooking"], ["Order #1425", "Ready"]] },
    builtFor: "Restaurants, cafés, and food businesses",
    howCustomersUse: "Scan table QR or tap NFC to browse, order, track status, and pay",
    media: {
      desktop: shot("ventadot", "desktop", "VentaDot website: restaurant QR ordering and kitchen display"),
      mobile: shot("ventadot", "mobile", "VentaDot table menu on mobile"),
      section: shot("ventadot", "section", "VentaDot guest table ordering experience"),
    },
  },
  {
    slug: "xerox-buddy",
    name: "Xerox Buddy",
    icon: "printer",
    status: "Live",
    liveUrl: "https://zerox.priinteve.com/",
    videoId: "-YLwD_1jImg",
    category: "QR document uploading & print shop management",
    seo: {
      title: "Xerox Buddy | QR Document Uploading & Smart Printer Routing",
      description:
        "QR document uploading, printing workflows, smart printer routing, passport photo sheets, and print shop management.",
    },
    h1: "Xerox Buddy: QR printing for counters and print shops",
    hero: "QR document uploading, printing workflows, smart printer routing, and print shop management—no WhatsApp forwards, pen drives, or email clutter at the counter.",
    card: "QR document uploading, printing workflows, smart printer routing, and print shop management.",
    how: [
      {
        heading: "From phone to paper without retyping",
        steps: true,
        items: [
          { title: "Display counter QR", text: "Place your Xerox Buddy shop QR poster at the counter." },
          { title: "Customer uploads", text: "Walk-ins scan, upload PDFs or photos, pick print options, and receive a specimen number." },
          { title: "Smart routing", text: "Xerox Buddy Desktop receives calculated pricing and routes B&W, colour, A4, or A3 jobs automatically." },
        ],
      },
    ],
    featuresHeading: "Built for busy print counters",
    features: [
      { title: "QR document upload", text: "Customers upload PDF, JPG, or PNG files from their browser—no app or signup." },
      { title: "Smart printer routing", text: "Automatically routes B&W, colour, A4, and A3 jobs to available printers." },
      { title: "Passport photo sheets", text: "Turn a single uploaded photo into a laid-out A4 passport sheet sized to your printer." },
      { title: "Queue, specimen numbers & sales", text: "Track every job, apply your rate card automatically, and delete files once printed." },
    ],
    highlights: ["QR document upload", "Smart printer routing", "Passport photo sheets", "Specimen numbers", "Sales tracking", "Auto-delete privacy"],
    who: "Xerox and photocopy shops, print counters, stationery stores, campus shops, and cyber cafés.",
    audiences: ["Xerox shops", "Print counters", "Stationery stores", "Campus shops", "Cyber cafés"],
    faq: [],
    cta: { heading: "Visit Xerox Buddy", button: "Visit Xerox Buddy", href: "https://zerox.priinteve.com/" },
    related: "salonly",
    relatedServices: ["custom-software", "nfc-qr-solutions"],
    mock: { title: "Print queue", rows: [["notes.pdf · 5 pages", "Printing"], ["passport-photo.jpg", "Queued"], ["Specimen #1042", "Ready"]] },
    builtFor: "Xerox, photocopy, and print shops",
    howCustomersUse: "Scan the counter QR, upload a PDF or image, and collect by specimen number",
    media: {
      desktop: shot("xerox-buddy", "desktop", "Xerox Buddy website: QR printing software for shops"),
      mobile: shot("xerox-buddy", "mobile", "Xerox Buddy mobile upload flow"),
      section: shot("xerox-buddy", "section", "Xerox Buddy four-step workflow"),
    },
  },
  {
    slug: "salonly",
    name: "Salonly",
    icon: "scissors",
    status: "Live",
    liveUrl: "https://salon.priinteve.com/",
    category: "Salon discovery & appointment booking",
    seo: {
      title: "Salonly | Salon Discovery, Appointment Booking & Management",
      description:
        "Salon discovery, live stylist appointment booking without guest sign-up, and salon management dashboards.",
    },
    h1: "Salonly: salon discovery and live chair booking",
    hero: "Salon discovery, appointment booking, and salon management. Guests pick a service, stylist, and live slot without signing up—owners run a clash-free diary.",
    card: "Salon discovery, appointment booking, and salon management for salons and spas.",
    how: [
      {
        heading: "Three steps for guests, one dashboard for owners",
        steps: true,
        items: [
          { title: "Browse salons", text: "Guests discover salons, menus, stylists, and verified visit reviews." },
          { title: "Book a live slot", text: "Select a service, preferred stylist, and open time slot with no account or card required." },
          { title: "Run the salon", text: "Owners manage daily diaries, staff schedules, breaks, and client records without double-bookings." },
        ],
      },
    ],
    featuresHeading: "Calm scheduling for salons and guests",
    features: [
      { title: "Frictionless guest booking", text: "Zero app or sign-up required for customers; guests pay directly at the salon." },
      { title: "Database-level clash prevention", text: "Slots are calculated per stylist with hours, breaks, and days off respected." },
      { title: "Shareable salon shop page", text: "Every listed salon gets a dedicated page with its service menu, team, and hours." },
      { title: "Verified reviews & client consent", text: "Reviews come only from completed visits, alongside consent-tracked client records." },
    ],
    highlights: ["Salon discovery", "Live stylist slots", "No guest sign-up", "No double-bookings", "Verified reviews", "Owner dashboard"],
    who: "Hair salons, unisex salons, barbershops, nail bars, beauty parlours, and spas.",
    audiences: ["Hair salons", "Barbershops", "Nail bars", "Beauty parlours", "Spas"],
    faq: [],
    cta: { heading: "Visit Salonly", button: "Visit Salonly", href: "https://salon.priinteve.com/" },
    related: "nectcard",
    relatedServices: ["custom-software", "whatsapp-bots"],
    mock: { title: "Today's diary", rows: [["Haircut · 11:00", "Booked"], ["Colour · 12:30", "Booked"], ["Beard trim · 2:00", "New"]] },
    builtFor: "Salons, barbershops, and spas",
    howCustomersUse: "Discover a salon, pick a stylist and open slot, and pay at the venue",
    media: {
      desktop: shot("salonly", "desktop", "Salonly website: salon discovery and booking"),
      mobile: shot("salonly", "mobile", "Salonly mobile booking screen"),
      section: shot("salonly", "section", "Salonly salon listings and services"),
    },
  },
];

export const getProduct = (slug: Product["slug"]) => products.find((p) => p.slug === slug)!;
