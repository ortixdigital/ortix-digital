import type { ServiceId } from "@/lib/siteConfig";

type BlogDraft = {
  urlSlug: string;
  title: string;
  description: string;
  targetKeyword: string;
  searchIntent: string;
  outline: readonly string[];
  body: string;
  lastUpdated: string;
  draft: true;
  service: ServiceId;
  relatedServices: readonly ServiceId[];
};

export const blogDrafts = [
  {
    urlSlug: "seo-cost-in-bangalore",
    title: "SEO Cost in Bangalore",
    description: "Preview the draft outline for comparing SEO costs in Bangalore, including what quotes cover, why fees vary and which questions to ask before signing a proposal.",
    targetKeyword: "SEO cost in Bangalore",
    searchIntent: "Compare agency fees, what the work includes, and what can change a quote before requesting a proposal.",
    outline: ["What an SEO quote includes", "Why SEO fees vary between businesses", "How to compare monthly plans and one-off audits", "Questions to ask before signing a proposal"],
    body: "TODO_REPLACE: write the SEO Cost in Bangalore article using confirmed pricing and scope examples",
    lastUpdated: "2026-11-30",
    draft: true,
    service: "seo",
    relatedServices: ["seo", "website-development"],
  },
  {
    urlSlug: "seo-vs-google-ads-for-local-businesses",
    title: "SEO vs Google Ads for Local Businesses",
    description: "Preview the draft comparison of SEO and Google Ads for local businesses. The outline covers launch timing, lead quality and how to decide which channel to test.",
    targetKeyword: "SEO vs Google Ads for local businesses",
    searchIntent: "Decide which channel to start with based on demand, launch timing, budget, and website readiness.",
    outline: ["What each channel can do", "When organic search fits", "When a paid search test fits", "How to compare both channels using lead quality"],
    body: "TODO_REPLACE: write the SEO vs Google Ads comparison with clearly labeled examples",
    lastUpdated: "2026-11-30",
    draft: true,
    service: "seo",
    relatedServices: ["seo", "google-ads"],
  },
  {
    urlSlug: "local-seo-checklist-for-bangalore-businesses",
    title: "Local SEO Checklist for Bangalore Businesses",
    description: "Preview the draft local SEO checklist for Bangalore businesses. The outline covers service areas, business listings, website pages and tracking local enquiries.",
    targetKeyword: "local SEO checklist for Bangalore businesses",
    searchIntent: "Find practical steps to review a local website, eligible Google Business Profile, and enquiry paths.",
    outline: ["Document where customers can use your services", "Review business profile and website details", "Check service and area pages", "Track local discovery and enquiries"],
    body: "TODO_REPLACE: write the local SEO checklist with sourced profile guidance and practical checks",
    lastUpdated: "2026-11-30",
    draft: true,
    service: "seo",
    relatedServices: ["seo", "website-development"],
  },
  {
    urlSlug: "how-to-choose-an-seo-agency-in-bangalore",
    title: "How to Choose an SEO Agency in Bangalore",
    description: "Preview the draft guide to choosing an SEO agency in Bangalore. The outline covers comparing audit samples, reporting, account access and proposal requirements.",
    targetKeyword: "how to choose an SEO agency in Bangalore",
    searchIntent: "Shortlist SEO agencies and identify which proposal fits the business, website, and reporting needs.",
    outline: ["Define the work before comparing agencies", "Review a sample audit and work plan", "Ask how reporting and access are handled", "Compare agencies without relying on ranking promises"],
    body: "TODO_REPLACE: write the SEO agency selection guide with an evidence-based comparison checklist",
    lastUpdated: "2026-11-30",
    draft: true,
    service: "seo",
    relatedServices: ["seo", "website-development"],
  },
] satisfies readonly BlogDraft[];
