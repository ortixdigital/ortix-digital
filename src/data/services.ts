import { siteConfig } from "../lib/siteConfig";

export type { CoreServiceSlug } from "../lib/siteConfig";

export const services = siteConfig.services.map(({ id, name, headline, description, shortDescription }) => ({
  slug: id,
  title: name,
  headline,
  description,
  shortDescription,
}));
