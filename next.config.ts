import type { NextConfig } from "next";

import { auditContactPath, guideUrlSlugs, serviceUrlSlugs } from "./src/data/route-slugs";
import { siteConfig } from "./src/lib/siteConfig";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    deviceSizes: [480, 640, 750, 828, 1080, 1200, 1440, 1600],
    qualities: [50, 65, 75],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "base-uri 'self'; object-src 'none'; frame-ancestors 'self'" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path(.*)",
        has: [{ type: "host", value: "ortix-digital-zeta\\.vercel\\.app" }],
        destination: `${siteConfig.url}/:path`,
        statusCode: 301,
      },
      { source: "/audit/", destination: auditContactPath, statusCode: 301 },
      ...Object.entries(serviceUrlSlugs).map(([oldSlug, newSlug]) => ({
        source: "/services/" + oldSlug + "/",
        destination: "/services/" + newSlug + "/",
        permanent: true,
      })),
      ...Object.entries(guideUrlSlugs).map(([oldSlug, newSlug]) => ({
        source: "/blog/" + oldSlug + "/",
        destination: "/blog/" + newSlug + "/",
        permanent: true,
      })),
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
