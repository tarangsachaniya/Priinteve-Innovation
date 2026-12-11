import type { NextConfig } from "next";

const YEAR = "public, max-age=31536000, immutable";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
  },
  async headers() {
    return [
      { source: "/media/:path*", headers: [{ key: "Cache-Control", value: YEAR }] },
      { source: "/logo-mark.webp", headers: [{ key: "Cache-Control", value: YEAR }] },
      { source: "/opengraph-image", headers: [{ key: "Cache-Control", value: "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800" }] },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
        ],
      },
      {
        source: "/api/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  async rewrites() {
    // The lab-automation landing page and its privacy policy are self-contained static HTML in public/.
    return [
      { source: "/ai-automations", destination: "/ai-automations/index.html" },
      { source: "/ai-automations/privacy", destination: "/ai-automations/privacy/index.html" },
    ];
  },
  async redirects() {
    return [
      // Product aliases and the former print-product URL
      { source: "/products/vantadot", destination: "/products/ventadot", permanent: true },
      { source: "/products/salony", destination: "/products/salonly", permanent: true },
      { source: "/products/priinteve-printing", destination: "/print", permanent: true },
      // The service index remains at Digital Solutions; individual service URLs are pages.
      { source: "/services", destination: "/digital-solutions", permanent: true },
      { source: "/services/custom-software-development", destination: "/services/custom-software", permanent: true },
      { source: "/services/erp-development", destination: "/services/crm-erp", permanent: true },
      { source: "/services/crm-development", destination: "/services/crm-erp", permanent: true },
      { source: "/services/web-application-development", destination: "/services/custom-web-applications", permanent: true },
      { source: "/services/saas-development", destination: "/services/custom-software", permanent: true },
      { source: "/services/mobile-app-development", destination: "/services/custom-software", permanent: true },
      { source: "/services/ai-agent-development", destination: "/services/ai-agents", permanent: true },
      { source: "/services/ecommerce-development", destination: "/services/ecommerce-websites", permanent: true },
      { source: "/services/api-integration", destination: "/services/ai-integrations", permanent: true },
      // Legacy work routes -> Our Work
      { source: "/work", destination: "/our-work", permanent: true },
      { source: "/work/cashew-ecommerce", destination: "/our-work/premium-cashew-ecommerce", permanent: true },
      { source: "/work/pvc-cpvc-machinery", destination: "/our-work", permanent: true },
      { source: "/work/:slug", destination: "/our-work/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
