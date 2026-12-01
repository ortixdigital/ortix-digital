import { servicePath } from "@/data/route-slugs";
import type { MetadataRoute } from "next";
import { locationPath, locations, locationsPath } from "@/data/locations";
import { navigation, servicesSection } from "@/data/navigation";
import { services } from "@/data/services";
import { blogPosts } from "@/data/blog";
import { indexingEnabled, siteUrl } from "@/lib/seo";

// Update this date when the non-article pages are audited and revised together.
const sitePageLastModified = "2026-12-01";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexingEnabled) return [];
  const paths = [
    ...navigation.map(({ href }) => href).filter((href) => href !== servicesSection),
    ...services.map(({ slug }) => servicePath(slug)),
    "/audit/",
    locationsPath,
    ...locations.map(({ slug }) => locationPath(slug)),
    "/privacy-policy/",
    "/terms-and-conditions/",
  ];
  return [
    ...[...new Set(paths)].map(path => ({ url: siteUrl(path), lastModified: sitePageLastModified })),
    ...blogPosts.map(({ path, lastUpdated }) => ({ url: siteUrl(path), lastModified: lastUpdated })),
  ];
}
