import type { NextConfig } from "next";

import { auditContactPath, guideUrlSlugs, serviceUrlSlugs } from "./src/data/route-slugs";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    deviceSizes: [480, 640, 750, 828, 1080, 1200, 1440, 1600],
  },
  async redirects() {
    return [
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
