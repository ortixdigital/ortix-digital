import { servicePath } from "@/data/route-slugs";
import type { MetadataRoute } from "next";
import { locationPath, locations, locationsPath } from "@/data/locations";
import { navigation, servicesDirectoryPath } from "@/data/navigation";
import { services } from "@/data/services";
import { blogPosts } from "@/data/blog";
import { clientWork, workPath } from "@/data/client-work";
import { indexingEnabled, siteUrl } from "@/lib/seo";

// Record substantive edits here and in each content collection when publishing.
const pageLastModified: Readonly<Partial<Record<string, string>>> = {
  "/": "2026-12-18",
  "/about/": "2026-12-14",
  [servicesDirectoryPath]: "2026-12-15",
  "/portfolio/": "2026-12-18",
  "/blog/": "2026-12-17",
  "/pricing/": "2026-12-18",
  "/careers/": "2026-12-14",
  "/contact/": "2026-12-18",
  "/privacy-policy/": "2026-12-18",
  "/terms-and-conditions/": "2026-12-18",
  [locationsPath]: "2026-12-17",
  ...Object.fromEntries(services.map(({ slug }) => [servicePath(slug), "2026-12-18"])),
  ...Object.fromEntries(locations.map(({ slug }) => [locationPath(slug), "2026-12-18"])),
};

const projectScreenshots: Partial<Record<string, string>> = {
  "teammates-hr-solutions": "teammates",
  "aspin-abacus": "aspin",
  "hidden-havens": "hidden-havens",
};

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexingEnabled) return [];
  const paths = [
    ...navigation.map(({ href }) => href),
    ...services.map(({ slug }) => servicePath(slug)),
    locationsPath,
    ...locations.map(({ slug }) => locationPath(slug)),
    "/privacy-policy/",
    "/terms-and-conditions/",
  ];
  return [
    ...[...new Set(paths)].map(path => ({ url: siteUrl(path), lastModified: pageLastModified[path] })),
    ...blogPosts.map(({ path, lastUpdated, cover }) => ({
      url: siteUrl(path),
      lastModified: lastUpdated,
      images: [siteUrl(cover)],
    })),
    ...clientWork.map(({ id }) => {
      const prefix = projectScreenshots[id];
      return {
        url: siteUrl(workPath(id)),
        lastModified: "2026-12-18",
        images: prefix
          ? ["desktop", "mobile"].map(device => siteUrl(`/brand/portfolio/${prefix}-${device}.webp`))
          : undefined,
      };
    }),
  ];
}
