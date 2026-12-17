import { guideUrlSlugs } from "./route-slugs";
import { posts as seoPosts } from "./posts/seo";
import { posts as googleAdsPosts } from "./posts/google-ads";
import { posts as metaAdsPosts } from "./posts/meta-ads";
import { posts as socialMediaPosts } from "./posts/social-media";
import { posts as websitePosts } from "./posts/website";
import { posts as brandingPosts } from "./posts/branding";
import { blogDrafts } from "./posts/drafts";
import { localSearchPosts } from "./posts/local-search";
import type { PostContent } from "./posts/types";
import type { ServiceId } from "@/lib/siteConfig";

type ArticleDetails = {
  lastUpdated: string;
  datePublished: string;
  authorId?: string;
  relatedServices: readonly ServiceId[];
  followUp?: { intro: string; links: readonly { service: ServiceId; label: string }[] };
};

const blogAuthorId = "shervin";

function blogCover(slug: string, title: string) {
  return {
    cover: "/brand/blog/" + slug + ".webp",
    coverAlt: title,
    coverWidth: 1600,
    coverHeight: 900,
  };
}

const auditTitle = "SEO Audit Checklist for Bangalore Businesses";

export const seoAuditPost = {
  path: "/blog/seo-audit-checklist-bangalore/",
  title: auditTitle,
  readingMinutes: 13,
  ...blogCover("seo-audit-checklist-bangalore", auditTitle),
  description: "Audit your website in six steps. Check indexing, on-page SEO, local listings and mobile enquiries, then use the copyable checklist to track fixes.",
  service: "seo",
  authorId: blogAuthorId,
  lastUpdated: "2026-12-17",
  datePublished: "2026-12-17",
  relatedServices: ["seo", "website-development", "custom-crm", "whatsapp-automation"],
} as const;

const byService = {
  seo: seoPosts,
  "google-ads": googleAdsPosts,
  "meta-ads": metaAdsPosts,
  "social-media-marketing": socialMediaPosts,
  "website-development": websitePosts,
  "branding-design": brandingPosts,
};

type Reference = { href: string; label: string };
type LiveGuideSlug = keyof typeof guideUrlSlugs;
const articleDetails: Record<LiveGuideSlug, ArticleDetails> = {
  "google-ads-budget-first-test": {
    datePublished: "2026-12-10",
    lastUpdated: "2026-12-17",
    relatedServices: ["google-ads", "website-development", "seo"],
  },
  "meta-instant-forms-vs-landing-pages": {
    datePublished: "2026-12-10",
    lastUpdated: "2026-12-17",
    relatedServices: ["meta-ads", "custom-crm", "whatsapp-automation"],
    followUp: {
      intro: "Once leads arrive, agree who owns the response and which details the team should record. These services address two common handoff gaps.",
      links: [
        { service: "custom-crm", label: "Custom CRM development for lead assignment and follow-up" },
        { service: "whatsapp-automation", label: "WhatsApp automation for routing incoming conversations" },
      ],
    },
  },
  "social-media-content-calendar": {
    datePublished: "2026-12-12",
    lastUpdated: "2026-12-17",
    relatedServices: ["social-media-marketing", "email-marketing", "whatsapp-marketing"],
    followUp: {
      intro: "If people want more than a feed update, plan a separate opt-in for the channel they choose. Use the calendar to space updates across channels and avoid repeating every post.",
      links: [
        { service: "email-marketing", label: "Email marketing for newsletters and welcome sequences" },
        { service: "whatsapp-marketing", label: "WhatsApp marketing for opted-in customer updates" },
      ],
    },
  },
  "website-brief-for-service-business": {
    datePublished: "2026-12-12",
    lastUpdated: "2026-12-17",
    relatedServices: ["website-development", "seo", "custom-crm"],
  },
};

function isLiveGuide(post: PostContent): post is PostContent & { slug: LiveGuideSlug } {
  return Object.hasOwn(guideUrlSlugs, post.slug);
}

const references: Partial<Record<string, Reference>> = {
  "google-ads-budget-first-test": { href: "https://support.google.com/google-ads/answer/1704424", label: "Google Ads spending limits" },
  "meta-instant-forms-vs-landing-pages": { href: "https://secure.facebook.com/business/ads/ad-objectives/lead-generation/lead-ads-with-forms", label: "Meta guide to lead ads with forms" },
  "website-brief-for-service-business": { href: "https://developers.google.com/search/docs/crawling-indexing/301-redirects", label: "Google Search Central guide to redirects" },
  "search-console-priority-pages": { href: "https://support.google.com/webmasters/answer/7576553", label: "Google Search Console Performance report" },
  "local-seo-service-area-pages": { href: "https://support.google.com/business/answer/3038177", label: "Google Business Profile guidelines" },
  "negative-keywords-search-campaigns": { href: "https://support.google.com/google-ads/answer/2453972", label: "Google Ads guide to negative keywords" },
  "seo-friendly-website-launch": { href: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide", label: "Google SEO Starter Guide" },
};

const existingGuides = (Object.keys(byService) as (keyof typeof byService)[]).flatMap(service => (
  byService[service].filter(isLiveGuide).map(post => ({
    ...post,
    authorId: blogAuthorId,
    ...articleDetails[post.slug],
    readingMinutes: 9,
    draft: false as const,
    service,
    urlSlug: guideUrlSlugs[post.slug],
    path: `/blog/${guideUrlSlugs[post.slug]}/`,
    ...blogCover(post.slug, post.title),
    reference: references[post.slug],
  }))
));

const localSearchGuides = localSearchPosts.map(post => {
  const service: "seo" | "google-ads" = post.slug === "seo-cost-in-bangalore" ? "seo" : "google-ads";
  return {
    ...post,
    authorId: blogAuthorId,
    lastUpdated: "2026-12-17",
    datePublished: "2026-12-15",
    draft: false as const,
    service,
    readingMinutes: 4,
    urlSlug: post.slug,
    path: `/blog/${post.slug}/`,
    ...blogCover(post.slug, post.title),
    followUp: undefined,
  };
});

export const guidePosts = [...localSearchGuides, ...existingGuides];
export const blogPosts = [seoAuditPost, ...guidePosts];
export const routedBlogPosts = [
  ...guidePosts,
  ...blogDrafts.map(post => ({ ...post, authorId: blogAuthorId, path: `/blog/${post.urlSlug}/` })),
];

export function getBlogPost(slug: string) {
  return routedBlogPosts.find(post => post.urlSlug === slug);
}
