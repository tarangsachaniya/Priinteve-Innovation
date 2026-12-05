import type { FaqItem } from "./types";

export const faqSeo = {
  title: "FAQ | Print, Products & Digital Solutions | Priinteve",
  description:
    "Answers about Priinteve's physical printing services, live products (Nectcard, VentaDot, Xerox Buddy, Salonly), and custom digital solutions.",
};

export type FaqGroup = { id: string; title: string; items: FaqItem[] };

export const faqGroups: FaqGroup[] = [
  {
    id: "general",
    title: "About Priinteve",
    items: [
      {
        q: "How are Priinteve's three divisions connected?",
        a: "Priinteve Innovations LLP operates one unified studio across three capabilities: Print & Production for physical stickers, banners, flex, and collateral; Our Products for four live platforms (Nectcard, VentaDot, Xerox Buddy, Salonly); and Digital Solutions for custom websites, software, automation, and branding.",
        link: { label: "About Priinteve", href: "/about" },
      },
      {
        q: "Where is Priinteve based?",
        a: "We are based in Paldi, Ahmedabad, Gujarat, India. Print orders and custom digital projects are handled both locally in Ahmedabad and remotely across India and beyond.",
      },
      {
        q: "Who founded Priinteve Innovations LLP?",
        a: "Priinteve Innovations LLP was founded in 2026 in Ahmedabad by Tarang Sachaniya.",
      },
    ],
  },
  {
    id: "print",
    title: "Print & Production",
    items: [
      {
        q: "What printing categories does Priinteve handle?",
        a: "We accept active physical printing orders for custom stickers and product labels, banners and flex prints, visiting cards, restaurant menus, counter QR standees, and custom business print collateral.",
        link: { label: "Explore Print & Production", href: "/print" },
      },
      {
        q: "How do I place a physical printing order?",
        a: "Submit the printing enquiry form with your category, approximate quantity, size, and notes—or message us directly on WhatsApp (+91 96620 70751). We confirm material, finish, and artwork proof before production.",
      },
      {
        q: "What is the difference between Priinteve Print and Xerox Buddy?",
        a: "Priinteve Print & Production is our active custom printing service for stickers, banners, flex, and business print orders. Xerox Buddy is our live software product built for independent xerox and print shop owners to manage walk-in QR uploads.",
      },
    ],
  },
  {
    id: "products",
    title: "Live Products",
    items: [
      {
        q: "Which product fits my business?",
        a: "Digital NFC & QR business cards: Nectcard. Restaurant table ordering & kitchen display: VentaDot. Xerox or print counter management: Xerox Buddy. Salon discovery & appointment booking: Salonly.",
        link: { label: "View all four products", href: "/products" },
      },
      {
        q: "Do my customers need to install an app?",
        a: "No. All four live products work directly inside a mobile phone browser after a tap, QR scan, or link click.",
      },
      {
        q: "Where do I sign up for a product?",
        a: "Each product runs on its own dedicated platform: cards.priinteve.com (Nectcard), menu.priinteve.com (VentaDot), zerox.priinteve.com (Xerox Buddy), and salon.priinteve.com (Salonly).",
      },
    ],
  },
  {
    id: "digital-solutions",
    title: "Digital Solutions",
    items: [
      {
        q: "How much does custom software development cost?",
        a: "Cost depends on scope, integrations, data migration, design complexity and support. The first step is a requirement discussion and an agreed scope; project estimates should cover those items without assumed fixed pricing.",
      },
      {
        q: "How long does custom software development take?",
        a: "Timelines depend on the size and complexity of the application, content and review availability, integration access and testing requirements. Priinteve agrees the delivery stages and milestones during planning.",
      },
      {
        q: "Do I own the software built for my business?",
        a: "Ownership, source-code access and any third-party licences should be stated in the project agreement. Priinteve discusses these terms before development begins.",
      },
      {
        q: "What does Websites & Commerce cover?",
        a: "Business and corporate websites, website redesigns, Shopify, WooCommerce, and custom e-commerce stores, WhatsApp catalogues, plus technical SEO and Google Business Profile setup.",
        link: { label: "Explore Digital Solutions", href: "/digital-solutions" },
      },
      {
        q: "What business software do you build?",
        a: "Custom web applications, CRM and ERP systems, booking engines, inventory systems, and management dashboards shaped around your team's workflow.",
      },
      {
        q: "How do you approach WhatsApp bots, Telegram bots, and AI agents?",
        a: "Every bot or AI workflow is scoped to clear jobs—enquiry capture, order updates, document extraction, or approved knowledge-base support—with explicit guardrails and human handover.",
      },
      {
        q: "Can you combine branding, physical print, and NFC/QR digital experiences?",
        a: "Yes. Because all three divisions live under one team, we can design your visual identity, print your packaging or standees, and build the digital profile, menu, or storefront behind them.",
      },
    ],
  },
  {
    id: "working",
    title: "Working With Us",
    items: [
      {
        q: "How does a custom project start?",
        a: "With a direct conversation about what you need. We follow six clear stages: Discover, Plan, Design, Build, Test, and Launch.",
        link: { label: "Contact us", href: "/contact" },
      },
      {
        q: "How do I get in touch quickly?",
        a: "Call or WhatsApp +91 96620 70751, email contact@priinteve.com, or submit an enquiry on our Contact or Print page.",
      },
    ],
  },
];

export const allFaqs = faqGroups.flatMap((g) => g.items);
