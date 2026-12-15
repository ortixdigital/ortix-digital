import { siteConfig } from "../lib/siteConfig";

export type { CoreServiceSlug } from "../lib/siteConfig";

export const services = siteConfig.services.map(({ id, name, headline, description, shortDescription }) => ({
  slug: id,
  title: name,
  headline,
  description,
  shortDescription,
}));

export const serviceCategories = {
  seo: "marketing",
  "google-ads": "marketing",
  "meta-ads": "marketing",
  "social-media-marketing": "marketing",
  "email-marketing": "marketing",
  "whatsapp-marketing": "marketing",
  "website-development": "web",
  "branding-design": "web",
  "whatsapp-automation": "automation",
  "custom-crm": "automation",
} as const satisfies Record<(typeof services)[number]["slug"], string>;
