import { siteConfig, type ServiceId } from "../lib/siteConfig";

export const auditContactPath = "/contact/?intent=audit#enquiry-title";

export const serviceUrlSlugs = Object.fromEntries(
  siteConfig.services.map(({ id, slug }) => [id, slug]),
) as Record<ServiceId, string>;

export function servicePath(slug: ServiceId) {
  return `/services/${serviceUrlSlugs[slug]}/`;
}

export const guideUrlSlugs = {
  "google-ads-budget-first-test": "google-ads-budget-for-your-first-campaign",
  "meta-instant-forms-vs-landing-pages": "meta-ads-instant-forms-vs-landing-pages",
  "social-media-content-calendar": "social-media-content-calendar-for-businesses",
  "website-brief-for-service-business": "website-design-brief-for-service-businesses",
} as const;
