import type { ServiceId } from "@/lib/siteConfig";

export const serviceArt: Record<ServiceId, { alt: string; width: number; height: number }> = {
  seo: { alt: "A magnifying glass over a stack of search results", width: 588, height: 441 },
  "google-ads": { alt: "A beam hitting the centre of a red target", width: 588, height: 441 },
  "meta-ads": { alt: "A red ribbon shaped like the Meta infinity symbol", width: 588, height: 441 },
  "social-media-marketing": { alt: "Layered social media cards with image and video symbols", width: 588, height: 441 },
  "website-development": { alt: "A browser window with a hero image and three content cards", width: 588, height: 441 },
  "branding-design": { alt: "A fan of colour swatches beside glass design shapes", width: 588, height: 441 },
  "email-marketing": { alt: "An open envelope containing a newsletter layout", width: 1176, height: 882 },
  "whatsapp-marketing": { alt: "A megaphone framed by overlapping message bubbles", width: 1176, height: 882 },
  "whatsapp-automation": { alt: "A workflow branching into three chat bubbles", width: 1176, height: 882 },
  "custom-crm": { alt: "A dashboard with contact cards arranged in three columns", width: 1176, height: 882 },
};
