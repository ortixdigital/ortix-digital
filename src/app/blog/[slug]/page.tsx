import { articleSchema } from "@/lib/schema";
import { servicePath } from "@/data/route-slugs";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPost, routedBlogPosts } from "@/data/blog";
import { services } from "@/data/services";
import { ArticleByline } from "@/components/blog/article-byline";
import { ArticleServiceNotes } from "@/components/blog/article-service-notes";
import { ArticleToc } from "@/components/blog/article-toc";
import { RelatedPosts } from "@/components/blog/related-posts";
import { RelatedServices } from "@/components/related-services";
import { InnerHero } from "@/components/layout/inner-page";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, siteUrl } from "@/lib/seo";
import "../seo-audit-checklist-bangalore/article.css";

type Props = { params: Promise<{ slug: string }> };
const sectionId = (index: number) => `section-${index + 1}`;

export const dynamicParams = false;

export function generateStaticParams() {
  return routedBlogPosts.map(({ urlSlug }) => ({ slug: urlSlug }));
}

async function resolvePost(params: Props["params"]) {
  return getBlogPost((await params).slug) ?? notFound();
}

const searchMetadata: Record<string, readonly [title: string, description: string]> = {
  "/blog/google-ads-budget-for-your-first-campaign/": [
    "Google Ads Budget for Your First Campaign | ORTIX DIGITAL",
    "Set a starting budget for your first Google Ads campaign. Estimate click costs, define a qualified enquiry and decide what to review before increasing spend.",
  ],
  "/blog/meta-ads-instant-forms-vs-landing-pages/": [
    "Meta Ads Instant Forms vs Landing Pages | ORTIX DIGITAL",
    "Compare Meta instant forms and landing pages for lead generation. Learn when to use each and how to judge lead quality, follow-up and conversion tracking.",
  ],
  "/blog/social-media-content-calendar-for-businesses/": [
    "Social Media Content Calendar Guide | ORTIX DIGITAL",
    "Build a social media calendar your team can maintain. Choose topics, assign owners, plan production and review which posts generate useful engagement.",
  ],
  "/blog/website-design-brief-for-service-businesses/": [
    "Website Design Brief for Service Firms | ORTIX DIGITAL",
    "Write a website design brief for a service business. Decide which pages, content, enquiry paths and launch checks to agree on before development starts.",
  ],
};

export async function generateMetadata({ params }: Props) {
  const post = await resolvePost(params);
  const brandedTitle = post.urlSlug === "seo-cost-in-bangalore"
    ? "SEO Cost in Bangalore: Pricing Guide | ORTIX DIGITAL"
    : `${post.title} | ORTIX DIGITAL`;
  const [title, description] = searchMetadata[post.path] ?? [brandedTitle.length <= 60 ? brandedTitle : post.title, post.description];
  const metadata = pageMetadata(title, description, post.path, post.draft);
  if (post.draft) return metadata;
  const image = siteUrl(post.cover);
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, type: "article" as const, publishedTime: post.datePublished, modifiedTime: post.lastUpdated, images: [{ url: image, width: post.coverWidth, height: post.coverHeight, alt: post.coverAlt }] },
    twitter: { ...metadata.twitter, images: [image] },
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const post = await resolvePost(params);
  const service = services.find(({ slug }) => slug === post.service);
  const sections = post.draft
    ? post.outline.map((heading, index) => ({ id: sectionId(index), heading, copy: "" }))
    : post.sections.map(({ heading, copy }, index) => ({ id: sectionId(index), heading, copy }));
  const { authorId } = post;

  return <div className="blog-article">
    <InnerHero
      title={post.title}
      description={post.description}
      eyebrow={post.draft ? "Draft outline" : service?.title}
      parents={[{ label: "Blog", href: "/blog/" }]}
      current={{ label: post.title, href: post.path }}
      visual={post.draft ? undefined : <Image className="blog-article-cover" src={post.cover} alt={post.coverAlt} title={post.title} width={post.coverWidth} height={post.coverHeight} sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1320px) calc(45vw - 19px), 578px" preload />}
    >
      <ArticleByline authorId={authorId} lastUpdated={post.lastUpdated} datePublished={post.draft ? undefined : post.datePublished} />
    </InnerHero>
    <article className="section">
      <div className="shell blog-article-layout">
        <ArticleToc sections={sections} />
        <div className="prose-site copy blog-article-body">
          {post.draft && <dl className="blog-draft-details">
            <dt>Target keyword</dt><dd>{post.targetKeyword}</dd>
            <dt>Search intent</dt><dd>{post.searchIntent}</dd>
          </dl>}
          <div className="blog-article-content">
            {sections.map(({ id, heading, copy }, index) => <section key={id} className={index ? "mt-9" : undefined}>
              <h2 id={id}>{heading}</h2>
              {copy && copy.split("\n\n").map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </section>)}
          </div>
          {post.draft && <p className="mt-6">{post.body.startsWith("TODO_REPLACE:") ? "The article body is in preparation." : post.body}</p>}
          {!post.draft && post.followUp && <div className="blog-article-follow-up">
            <p>{post.followUp.intro}</p>
            <ul>{post.followUp.links.map(({ service, label }) => <li key={service}>
              <Link className="underline" href={servicePath(service)}>{label}</Link>
            </li>)}</ul>
          </div>}
          {!post.draft && post.reference && <p className="mt-6"><a className="text-link" href={post.reference.href}>{post.reference.label}</a></p>}
          {!post.draft && <ArticleServiceNotes topic={post.service} />}
          <Link className="text-link mt-5" href="/blog/">Back to the Blog</Link>
        </div>
      </div>
    </article>
    {!post.draft && <section className="section dark blog-article-cta">
      <div className="shell cta-row">
        <div><h2>Talk Through Your Next Step</h2><p className="copy">Share what you want to improve and the work you have already done.</p></div>
        <div className="actions">
          <Link className="button" data-cta="consultation" href="/contact/">Request a Consultation</Link>
          <Link className="button outline" href={servicePath(post.service)}>Explore {service?.title}</Link>
        </div>
      </div>
    </section>}
    <RelatedPosts post={post} />
    <RelatedServices serviceIds={post.relatedServices} />
    {!post.draft && <JsonLd data={articleSchema(post)} />}
  </div>;
}
