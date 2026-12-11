import type { MetadataRoute } from "next";
import { LEGAL_UPDATED, legalPages } from "@/content/legal";
import { products } from "@/content/products";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { projects } from "@/content/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const contentPaths = [
    "",
    "/print",
    "/products",
    "/digital-solutions",
    "/our-work",
    "/about",
    "/faq",
    "/downloads",
    "/contact",
    "/ai-automations",
    "/ai-automations/privacy",
    ...products.map((product) => `/products/${product.slug}`),
    ...services.map((service) => `/services/${service.slug}`),
    ...projects.map((project) => `/our-work/${project.slug}`),
  ];

  return [
    ...contentPaths.map((path) => ({ url: `${site.url}${path || "/"}` })),
    ...legalPages.map((page) => ({
      url: `${site.url}/${page.slug}`,
      lastModified: LEGAL_UPDATED,
    })),
  ];
}
