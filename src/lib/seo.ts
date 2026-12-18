import type { Metadata } from "next";
import { siteConfig } from "./siteConfig";

export const homeTitle = `Digital Marketing Agency in Bangalore | ${siteConfig.siteName}`;
export const homeDescription = "Ortix Digital is a digital marketing company in Bangalore offering SEO, Google and Meta Ads, website development, WhatsApp automation and custom CRM.";

function confirmedOrigin() {
  if (process.env.SITE_URL === undefined && process.env.VERCEL_ENV === "production") {
    const hostname = new URL(siteConfig.url).hostname;
    const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
    if (productionHost === hostname || productionHost === hostname.replace(/^www\./, "")) return siteConfig.url;
  }
  try {
    const url = new URL(process.env.SITE_URL ?? "");
    if (url.origin === siteConfig.url && url.pathname === "/" && !url.username && !url.password && !url.search && !url.hash) return siteConfig.url;
  } catch {
    return undefined;
  }
}

export const indexingEnabled = Boolean(confirmedOrigin()) && process.env.SITE_INDEXABLE !== "false";
export const trackingEnabled = process.env.SITE_TRACKING_ENABLED === undefined
  ? indexingEnabled
  : process.env.SITE_TRACKING_ENABLED === "true";

export function siteUrl(path: string) {
  return new URL(path, siteConfig.url).href;
}

type SocialImage = { src: string; width: number; height: number; alt: string };

const defaultSocialImage: SocialImage = {
  src: "/brand/social-card.jpg",
  width: 1200,
  height: 630,
  alt: siteConfig.siteName,
};

export function pageMetadata(title: string, description: string, path: string, draft = false, image: SocialImage = defaultSocialImage): Metadata {
  const canonical = siteUrl(path);
  const socialImage = { url: siteUrl(image.src), width: image.width, height: image.height, alt: image.alt };
  return {
    title,
    description,
    alternates: { canonical },
    robots: !indexingEnabled || draft ? { index: false, follow: true } : undefined,
    openGraph: { type: "website", siteName: siteConfig.siteName, locale: "en_IN", title, description, url: canonical, images: [socialImage] },
    twitter: { card: "summary_large_image", title, description, images: [{ url: socialImage.url, alt: socialImage.alt }] },
  };
}
