import type { IconName } from "./types";

export type SolutionGroupId =
  | "websites-commerce"
  | "software-systems"
  | "ai-automation"
  | "digital-experiences-branding";

export type SolutionGroup = {
  id: SolutionGroupId;
  code: string;
  name: string;
  icon: IconName;
  headline: string;
  summary: string;
  problemSolved: string;
  capabilities: string[];
  deliverables: string[];
  relatedWorkSlugs: ("quantivo" | "royal-timber" | "premium-cashew-ecommerce")[];
  relatedProductSlugs: ("nectcard" | "ventadot" | "xerox-buddy" | "salonly")[];
};

export const SOLUTION_GROUPS: SolutionGroup[] = [
  {
    id: "websites-commerce",
    code: "A",
    name: "Websites & Commerce",
    icon: "monitor",
    headline: "Websites and online stores engineered for clarity, speed, and enquiries.",
    summary:
      "From corporate and industrial websites to D2C e-commerce storefronts and WhatsApp-connected catalogues, built to be found and easy to buy from.",
    problemSolved:
      "Replaces slow, outdated websites or fragmented product lists with fast, mobile-first digital storefronts and clear search visibility.",
    capabilities: [
      "Business websites",
      "Corporate websites",
      "Website redesigns",
      "E-commerce",
      "Shopify and WooCommerce",
      "Custom online stores",
      "WhatsApp catalogues",
      "SEO and Google Business",
    ],
    deliverables: [
      "Information architecture and responsive UI design",
      "Next.js, Shopify, or WooCommerce implementation",
      "Payment gateway & catalogue integration",
      "On-page SEO, structured data & Google Business setup",
    ],
    relatedWorkSlugs: ["royal-timber", "premium-cashew-ecommerce", "quantivo"],
    relatedProductSlugs: ["nectcard"],
  },
  {
    id: "software-systems",
    code: "B",
    name: "Software & Business Systems",
    icon: "database",
    headline: "Operational software built around how your business actually runs.",
    summary:
      "Custom software, web applications, CRM and ERP modules, booking engines, and inventory dashboards shaped around your real workflows.",
    problemSolved:
      "Eliminates scattered spreadsheets, manual registers, and disconnected SaaS tools that force teams into repetitive data entry.",
    capabilities: [
      "Custom software",
      "Custom web applications",
      "CRM systems",
      "ERP systems",
      "Booking systems",
      "Management dashboards",
      "Inventory and business management systems",
    ],
    deliverables: [
      "Process mapping, data model & role-based access",
      "Full-stack web application & admin dashboard",
      "Data migration from existing spreadsheets or exports",
      "Deployment, documentation & post-launch support",
    ],
    relatedWorkSlugs: [],
    relatedProductSlugs: ["ventadot", "xerox-buddy", "salonly"],
  },
  {
    id: "ai-automation",
    code: "C",
    name: "AI & Automation",
    icon: "bot",
    headline: "Practical automation and AI workflows with clear boundaries and human handover.",
    summary:
      "WhatsApp and Telegram bots, scoped AI agents, lead capture pipelines, and system integrations that handle routine repetitive work reliably.",
    problemSolved:
      "Stops leads from slipping through unmonitored chats and saves hours lost to answering repetitive queries and copying data between apps.",
    capabilities: [
      "AI agents",
      "AI integrations",
      "WhatsApp automation and bots",
      "Telegram bots",
      "Business automation",
      "Workflow automation",
      "Lead automation",
    ],
    deliverables: [
      "Workflow audit, guardrails & human-handover rules",
      "WhatsApp Business API or Telegram Bot implementation",
      "Scoped AI retrieval, classification, or drafting tools",
      "Error alerts, logging & usage monitoring",
    ],
    relatedWorkSlugs: [],
    relatedProductSlugs: ["ventadot", "salonly"],
  },
  {
    id: "digital-experiences-branding",
    code: "D",
    name: "Digital Experiences & Branding",
    icon: "scan",
    headline: "Cohesive brand identities and NFC/QR touchpoints linking physical to digital.",
    summary:
      "Visual identities, packaging graphics, digital profiles, QR menus, and interactive product experiences designed as one connected brand system.",
    problemSolved:
      "Bridges physical print, packaging, and in-person touchpoints directly to memorable, actionable digital experiences.",
    capabilities: [
      "NFC solutions",
      "QR solutions",
      "Digital business profiles",
      "QR menus and ordering",
      "Digital catalogues",
      "Branding and visual identity",
    ],
    deliverables: [
      "Logo mark, colour palette, typography & brand guidelines",
      "Packaging labels, social kits & print-ready collateral",
      "Custom NFC/QR landing experiences & encoding",
      "Interactive digital catalogues & menu systems",
    ],
    relatedWorkSlugs: ["royal-timber", "quantivo"],
    relatedProductSlugs: ["nectcard", "ventadot", "xerox-buddy"],
  },
];
