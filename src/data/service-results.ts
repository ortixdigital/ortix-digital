import type { ServiceId } from "@/lib/siteConfig";

type ServiceResult = {
  summary: string;
  caseStudyHref?: string;
};

export const serviceResults: Partial<Record<ServiceId, ServiceResult>> = {
  seo: { summary: "TODO_REPLACE: approved SEO result with the baseline, comparison period, and evidence" },
  "google-ads": { summary: "TODO_REPLACE: approved Google Ads result with spend, qualified enquiries, reporting period, and evidence" },
  "meta-ads": { summary: "TODO_REPLACE: approved Meta Ads result with the creative tested, lead quality, reporting period, and evidence" },
  "website-development": { summary: "TODO_REPLACE: approved website project outcome with a before-and-after measure and evidence" },
};
