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
