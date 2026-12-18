import { ArrowUpRight } from "lucide-react";
import { GuideLayout } from "@/components/blog/guide-layout";
import { CopyChecklist } from "@/components/blog/copy-checklist";
import { guideExtras } from "@/data/posts/guide-extras";
import { servicePath } from "@/data/route-slugs";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPost, guidePosts } from "@/data/blog";
import { pageMetadata, siteUrl } from "@/lib/seo";
import "../seo-audit-checklist-bangalore/article.css";

type Props = { params: Promise<{ slug: string }> };
const sectionId = (index: number) => `section-${index + 1}`;

export const dynamicParams = false;

export function generateStaticParams() {
  return guidePosts.map(({ urlSlug }) => ({ slug: urlSlug }));
}

async function resolvePost(params: Props["params"]) {
  return getBlogPost((await params).slug) ?? notFound();
}

const searchMetadata: Record<string, readonly [title: string, description: string]> = {
  "/blog/google-ads-budget-for-your-first-campaign/": [
    "Google Ads Budget for Your First Campaign | Ortix Digital",
    "Set a starting budget for your first Google Ads campaign. Estimate click costs, define a qualified enquiry and decide what to review before increasing spend.",
  ],
  "/blog/meta-ads-instant-forms-vs-landing-pages/": [
    "Meta Ads Instant Forms vs Landing Pages | Ortix Digital",
    "Compare Meta instant forms and landing pages for lead generation. Learn when to use each and how to judge lead quality, follow-up and conversion tracking.",
  ],
  "/blog/social-media-content-calendar-for-businesses/": [
    "Social Media Content Calendar Guide | Ortix Digital",
    "Build a social media calendar your team can maintain. Choose topics, assign owners, plan production and review which posts generate useful engagement.",
  ],
  "/blog/website-design-brief-for-service-businesses/": [
    "Website Design Brief for Service Firms | Ortix Digital",
    "Write a website design brief for a service business. Decide which pages, content, enquiry paths and launch checks to agree on before development starts.",
  ],
};

export async function generateMetadata({ params }: Props) {
  const post = await resolvePost(params);
  const brandedTitle = post.urlSlug === "seo-cost-in-bangalore"
    ? "SEO Cost in Bangalore: Pricing Guide | Ortix Digital"
    : `${post.title} | Ortix Digital`;
  const [title, description] = searchMetadata[post.path] ?? [brandedTitle.length <= 60 ? brandedTitle : post.title, post.description];
  const metadata = pageMetadata(title, description, post.path);
  const image = siteUrl(post.cover);
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, type: "article" as const, publishedTime: post.datePublished, modifiedTime: post.lastUpdated, images: [{ url: image, width: post.coverWidth, height: post.coverHeight, alt: post.coverAlt }] },
    twitter: { ...metadata.twitter, images: [image] },
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const post = await resolvePost(params);
  const extras = guideExtras[post.slug];
  const sections = post.sections.map((section, index) => ({ ...section, id: sectionId(index) }));
  const toc = [
    ...sections,
    { id: "copyable-checklist", heading: extras.checklist },
    { id: "guide-faq", heading: extras.topic + " FAQs" },
  ];
  const checklist = ["Task\tStatus\tOwner", ...extras.tasks.map(task => task + "\tTo check\t")].join("\n");

  return <GuideLayout post={post} toc={toc} {...extras}>
    <div className="blog-article-content">
      {sections.map(({ id, heading, copy }, index) => <section key={id} className="seo-guide-step">
        <h2 id={id}><span>Part {index + 1} of {sections.length}</span>{heading}</h2>
        {copy.split("\n\n").map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </section>)}
      <section>
        <h2 id="copyable-checklist">{extras.checklist}</h2>
        <p>Copy these tasks into your spreadsheet to assign owners and track progress.</p>
        <CopyChecklist text={checklist} />
        <ol className="guide-tasks">{extras.tasks.map(task => <li key={task}>{task}</li>)}</ol>
      </section>
      {(post.reference || post.followUp) && <section className="audit-sources">
        <h2>Useful resources</h2>
        {post.followUp && <p>{post.followUp.intro}</p>}
        <ul>
          {post.reference && <li><a href={post.reference.href}>{post.reference.label}<ArrowUpRight size={18} aria-hidden="true" /></a></li>}
          {post.followUp?.links.map(({ service, label }) => <li key={service}>
            <Link href={servicePath(service)}>{label}<ArrowUpRight size={18} aria-hidden="true" /></Link>
          </li>)}
        </ul>
      </section>}
    </div>
  </GuideLayout>;
}
