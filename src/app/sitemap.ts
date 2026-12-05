import { servicePath } from "@/data/route-slugs";
import type { MetadataRoute } from "next";
import { locationPath, locations, locationsPath } from "@/data/locations";
import { navigation, servicesSection } from "@/data/navigation";
import { services } from "@/data/services";
import { blogPosts } from "@/data/blog";
import { clientWork, workPath } from "@/data/client-work";
import { indexingEnabled, siteUrl } from "@/lib/seo";

// Record substantive edits here and in each content collection when publishing.
const pageLastModified: Readonly<Partial<Record<string, string>>> = {
  "/": "2026-12-05",
  "/about/": "2026-12-04",
  "/portfolio/": "2026-12-04",
  "/blog/": "2026-12-04",
  "/pricing/": "2026-12-04",
  "/careers/": "2026-12-04",
  "/contact/": "2026-12-05",
  "/privacy-policy/": "2026-12-04",
  "/terms-and-conditions/": "2026-12-04",
  [locationsPath]: "2026-12-04",
  ...Object.fromEntries(services.map(({ slug }) => [servicePath(slug), "2026-12-05"])),
  ...Object.fromEntries(locations.map(({ slug }) => [locationPath(slug), "2026-12-04"])),
};

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexingEnabled) return [];
  const paths = [
    ...navigation.map(({ href }) => href).filter((href) => href !== servicesSection),
    ...services.map(({ slug }) => servicePath(slug)),
    locationsPath,
    ...locations.map(({ slug }) => locationPath(slug)),
    "/privacy-policy/",
    "/terms-and-conditions/",
  ];
  return [
    ...[...new Set(paths)].map(path => ({ url: siteUrl(path), lastModified: pageLastModified[path] })),
    ...blogPosts.map(({ path, lastUpdated }) => ({ url: siteUrl(path), lastModified: lastUpdated })),
    ...clientWork.map(({ id }) => ({ url: siteUrl(workPath(id)), lastModified: "2026-12-04" })),
  ];
}
