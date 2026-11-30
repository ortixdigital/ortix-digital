import type { Metadata } from "next";
import { siteConfig } from "./siteConfig";

export const homeTitle = `Digital Marketing Agency in Bangalore | ${siteConfig.siteName}`;
export const homeDescription = "Ortix Digital helps Bangalore businesses get found through search and ads, improve their sites and turn visits into enquiries. Request a free marketing audit.";

function confirmedOrigin() {
  try {
    const url = new URL(process.env.SITE_URL ?? "");
    if (url.origin === siteConfig.url && url.pathname === "/" && !url.username && !url.password && !url.search && !url.hash) return siteConfig.url;
  } catch {
    return undefined;
  }
}

export const indexingEnabled = Boolean(confirmedOrigin()) && process.env.SITE_INDEXABLE !== "false";

export function siteUrl(path: string) {
  return new URL(path, siteConfig.url).href;
}

export function pageMetadata(title: string, description: string, path: string, draft = false): Metadata {
  const canonical = siteUrl(path);
  const image = siteUrl("/brand/social-card.jpg");
  return {
    title,
    description,
    alternates: { canonical },
    robots: !indexingEnabled || draft ? { index: false, follow: true } : undefined,
    openGraph: { type: "website", siteName: siteConfig.siteName, locale: "en_IN", title, description, url: canonical, images: [{ url: image, width: 1200, height: 630, alt: siteConfig.siteName }] },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image, alt: siteConfig.siteName }] },
  };
}
