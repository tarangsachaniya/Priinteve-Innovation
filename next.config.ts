import type { NextConfig } from "next";

const YEAR = "public, max-age=31536000, immutable";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // the source files are versioned by name, so optimised copies can be kept for a year
    minimumCacheTTL: 31536000,
  },
  async headers() {
    return [
      { source: "/media/:path*", headers: [{ key: "Cache-Control", value: YEAR }] },
      { source: "/logo-mark.webp", headers: [{ key: "Cache-Control", value: YEAR }] },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
        ],
      },
    ];
  },
  // renamed products and replaced portfolio entries keep their old URLs working
  async redirects() {
    return [
      { source: "/products/vantadot", destination: "/products/ventadot", permanent: true },
      { source: "/products/salony", destination: "/products/salonly", permanent: true },
      { source: "/work/cashew-ecommerce", destination: "/work/premium-cashew-ecommerce", permanent: true },
      { source: "/work/pvc-cpvc-machinery", destination: "/work", permanent: true },
    ];
  },
};

export default nextConfig;
