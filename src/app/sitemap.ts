import type { MetadataRoute } from "next";
import { LEGAL_UPDATED, legalPages } from "@/content/legal";
import { products } from "@/content/products";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { projects } from "@/content/work";

const CONTENT_UPDATED = "2026-12-02";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: [string, string][] = [
    ["", CONTENT_UPDATED],
    ...[
      "/print",
      "/products",
      "/digital-solutions",
      "/our-work",
      "/about",
      "/faq",
      "/contact",
    ].map<[string, string]>((p) => [p, CONTENT_UPDATED]),
    ...products.map<[string, string]>((p) => [`/products/${p.slug}`, CONTENT_UPDATED]),
    ...services.map<[string, string]>((s) => [`/services/${s.slug}`, CONTENT_UPDATED]),
    ...projects.map<[string, string]>((p) => [`/our-work/${p.slug}`, CONTENT_UPDATED]),
    ...legalPages.map<[string, string]>((p) => [`/${p.slug}`, LEGAL_UPDATED]),
  ];
  return entries.map(([p, lastModified]) => ({ url: `${site.url}${p}`, lastModified }));
}
