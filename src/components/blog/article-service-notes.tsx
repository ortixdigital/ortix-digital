import Link from "next/link";
import { servicePath } from "@/data/route-slugs";
import type { ServiceId } from "@/lib/siteConfig";

type Note = readonly [before: string, service: ServiceId, label: string, after: string];
const notes: Partial<Record<ServiceId, readonly Note[]>> = {
  seo: [
    ["Use ", "seo", "technical and local SEO support", " to prioritise indexing, site structure and local listing fixes."],
    ["Ask about ", "website-development", "website development for booking and enquiry flows", " when an audit uncovers a broken customer journey."],
    ["If your main pages and tracking pass the audit, consider ", "google-ads", "a scoped Google Search campaign", " to test demand while organic changes take effect."],
  ],
  "google-ads": [
    ["Scope ", "google-ads", "Google Ads management for your first Search test", " with a budget limit and a definition of a qualified enquiry."],
    ["Use ", "website-development", "landing-page development for paid search", " if visitors currently struggle to reach your enquiry form."],
    ["Review ", "seo", "SEO for your priority service pages", " to build a longer-term source of relevant search visits."],
  ],
  "meta-ads": [
    ["Use ", "meta-ads", "Meta Ads creative and lead-form testing", " to compare where qualified enquiries come from."],
    ["Choose ", "website-development", "a dedicated campaign landing page", " when the offer needs more explanation before someone submits."],
    ["Use ", "custom-crm", "custom CRM development for lead assignment", " when follow-up depends on someone manually checking a shared inbox."],
  ],
  "social-media-marketing": [
    ["Use ", "social-media-marketing", "social media content planning", " to allocate topics, owners and production time."],
    ["Extend a proven topic through ", "email-marketing", "newsletter and welcome-sequence planning", " for people who subscribe."],
    ["Consider ", "meta-ads", "Meta Ads testing for a proven creative idea", " once you know what offer and enquiry path to measure."],
  ],
  "website-development": [
    ["Use ", "website-development", "responsive website development for service businesses", " to turn your brief into a clear set of pages and acceptance checks."],
    ["Include ", "seo", "technical SEO and redirect planning", " when replacing pages that customers already find through search."],
    ["Check ", "google-ads", "Google Ads landing-page and conversion tracking requirements", " before migrating any page used by a live campaign."],
  ],
};

export function ArticleServiceNotes({ topic }: { topic: ServiceId }) {
  const entries = notes[topic];
  if (!entries) return null;
  return <section>
    <h2>Put the guide into practice</h2>
    {entries.map(([before, service, label, after]) => <p className="mb-3" key={service}>
      {before}<Link className="underline" href={servicePath(service)}>{label}</Link>{after}
    </p>)}
  </section>;
}
