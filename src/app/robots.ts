import type { MetadataRoute } from "next";
import { indexingEnabled, siteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const assets = ["/_next/static/", "/_next/image"];
  return indexingEnabled
    ? { rules: { userAgent: "*", allow: ["/", ...assets] }, sitemap: siteUrl("/sitemap.xml") }
    : { rules: { userAgent: "*", disallow: "/", allow: assets } };
}
