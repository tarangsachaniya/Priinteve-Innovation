/**
 * Company facts: single source of truth for verified Priinteve Innovations LLP details.
 */
export const site = {
  name: "Priinteve Innovations LLP",
  brand: "Priinteve Innovations",
  shortName: "Priinteve",
  positioning: "Ideas made tangible. Systems made useful.",
  description:
    "Priinteve Innovations LLP connects physical printing, live digital products (Nectcard, VentaDot, Xerox Buddy, Salonly), and custom digital solutions from Ahmedabad, India.",
  tagline: "One company. Three capabilities: Print & Production, Live Products, and Custom Digital Solutions.",
  founded: 2026,
  location: { city: "Ahmedabad", region: "Gujarat", country: "India", line: "Ahmedabad, Gujarat, India" },
  registeredAddress: {
    street: "417, Mukhi Ne Khadki, Near Amba Maa Temple, Paldi Gam, Paldi",
    city: "Ahmedabad",
    region: "Gujarat",
    postalCode: "380007",
    line: "417, Mukhi Ne Khadki, Near Amba Maa Temple, Paldi Gam, Paldi, Ahmedabad, Gujarat 380007",
  },
  founders: [
    { name: "Tarang Sachaniya", role: "Founder", photo: "/media/founders/tarang-sachaniya.webp" },
  ],
  url: "https://about.priinteve.com",
  cardsUrl: "https://cards.priinteve.com",
  youtube: "https://www.youtube.com/@PriinteveInnovations",
  phone: "+91 96620 70751",
  phoneHref: "tel:+919662070751",
  whatsappNumber: "919662070751",
  email: "contact@priinteve.com",
  locale: "en_IN",
  year: 2026,
} as const;

export function whatsappUrl(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Six-stage delivery workflow across projects. */
export const PROCESS = [
  { title: "Discover", text: "We learn how your business operates, who your customers are, and what the work needs to achieve." },
  { title: "Plan", text: "We define the scope, user journeys, screens or specifications, and agree a realistic timeline." },
  { title: "Design", text: "We shape the visual system, interface, or print layout and review it with you before production." },
  { title: "Build", text: "We develop in structured stages and share working progress instead of waiting for a single reveal." },
  { title: "Test", text: "We check functionality, responsiveness, content, and edge cases on real devices before release." },
  { title: "Launch", text: "We deploy, hand over access and documentation, and stay available for improvements." },
] as const;

export const TECH_GROUPS = [
  { title: "Web", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js"] },
  { title: "Mobile & desktop", items: ["React Native", "Kotlin", "Java", "Electron.js"] },
  { title: "Data & payments", items: ["PostgreSQL", "Razorpay payments", "Secure hosting and file storage"] },
  { title: "Automation & AI", items: ["WhatsApp Business API", "Telegram Bot API", "AI agents and LLM integrations"] },
  { title: "Growth", items: ["SEO tools", "Google Search Console", "Analytics and tracking", "Schema and structured data"] },
] as const;

export const ENQUIRY_PATHWAYS = [
  "Physical Printing (Stickers, Banners, Flex, Cards)",
  "Product Enquiry (Nectcard, VentaDot, Xerox Buddy, Salonly)",
  "Websites & Commerce",
  "Software & Business Systems (CRM / ERP / Dashboards)",
  "AI & Automation (WhatsApp, Telegram, Agents)",
  "Digital Experiences & Branding (NFC, QR, Identity)",
  "General / Other",
] as const;

export const CTA_TEXT = "Whether you need physical printing, one of our live products, or a custom digital system, tell us what you are working on.";
