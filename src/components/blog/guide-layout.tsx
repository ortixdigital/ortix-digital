import { articleSchema, schemaEntityRef, webPageSchema } from "@/lib/schema";
import { servicePath } from "@/data/route-slugs";
import Image from "next/image";
import Link from "next/link";
import { getAuthor } from "@/data/authors";
import { ArrowDown, ArrowUpRight, Clock3 } from "lucide-react";
import { ServiceFaq } from "@/components/ServiceFaq";
import { ArticleToc } from "@/components/blog/article-toc";
import { RelatedPosts } from "@/components/blog/related-posts";
import { SignalServiceIcon } from "@/components/home/signal-service-icon";
import { services } from "@/data/services";
import { Breadcrumbs } from "@/components/layout/inner-page";
import { JsonLd } from "@/components/JsonLd";

import "./guide-layout.css";

import type { ReactNode } from "react";
import type { blogPosts } from "@/data/blog";
import type { ServiceId } from "@/lib/siteConfig";

type GuideProps = {
  post: (typeof blogPosts)[number];
  toc: { id: string; heading: string }[];
  accent: string;
  topic: string;
  questions: readonly (readonly [string, string])[];
  cta: [string, string, string];
  serviceHeading: [string, string];
  actions?: Partial<Record<ServiceId, string>>;
  children: ReactNode;
};

export function GuideLayout({ post, toc, accent, topic, questions, cta, serviceHeading, actions, children }: GuideProps) {
  const { path, title, description, cover, authorId, relatedServices } = post;
  const faqId = toc[toc.length - 1].id;
  const author = getAuthor(authorId);
  return <div className="blog-article seo-guide-audit">
    <header className="seo-guide-hero">
      <div className="shell">
        <Breadcrumbs parents={[{ label: "Blog", href: "/blog/" }]} current={{ label: title, href: path }} />
        <div className="seo-guide-split">
          <div>
            <div className="seo-guide-meta">
              <strong>{topic} guide</strong>
              <Clock3 size={16} aria-hidden="true" /> {post.readingMinutes} min read
            </div>
            <h1>{title.slice(0, -accent.length)}<em>{title.slice(-accent.length)}</em></h1>
            <p>{description}</p>
            <div className="seo-guide-byline">
              <a href="#author">By {author.name}</a>
              <time dateTime={post.datePublished}>{new Date(post.datePublished).toLocaleDateString("en-IN", { dateStyle: "long", timeZone: "UTC" })}</time>
            </div>
            <a className="button gap-2" href="#copyable-checklist">Jump to checklist <ArrowDown size={17} aria-hidden="true" /></a>
          </div>
          <Image src={cover} alt="" width={post.coverWidth} height={post.coverHeight} sizes="(max-width: 767px) 94vw, (max-width: 1320px) 46vw, 600px" preload />
        </div>
      </div>
    </header>
    <article className="section">
      <div className="shell blog-article-layout">
        <div className="seo-guide-rail"><ArticleToc sections={toc} /></div>
        <details className="seo-guide-mobile"><summary>In this guide</summary><ArticleToc sections={toc} /></details>
        <div className="prose-site copy blog-article-body">
          {children}
          <aside id="author" className="seo-guide-author">
            <span aria-hidden="true">{author.name[0]}</span>
            <strong>About <Link href="/about/">{author.name}</Link></strong>
            <p>{author.bio}</p>
          </aside>
        </div>
      </div>
    </article>
    <ServiceFaq id={faqId} heading={<>{topic} <em>FAQs</em></>} questions={questions} />
    <section className="section dark blog-article-cta">
      <div className="shell cta-row">
        <div><h2>{cta[0]} <em>{cta[1]}</em></h2><p className="copy">{cta[2]}</p></div>
        <div className="actions">
          <Link className="button gap-2" data-cta="consultation" href="/contact/">Request a consultation <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
    <RelatedPosts post={post} illustrated />
    <section className="section audit-services" aria-labelledby="related-services-heading">
      <div className="shell">
        <div>
          <p className="kicker">Related services</p>
          <h2 className="section-title" id="related-services-heading">{serviceHeading[0]} <em>{serviceHeading[1]}</em></h2>
        </div>
        <ul>
          {relatedServices.map(id => <li key={id}>
            <Link href={servicePath(id)}>
              <span aria-hidden="true"><SignalServiceIcon service={id} /></span>
              <div>
                <h3>{services.find(service => service.slug === id)?.title}</h3>
                <p>{actions?.[id] ?? services.find(service => service.slug === id)?.shortDescription}</p>
              </div>
              <ArrowUpRight size={22} aria-hidden="true" />
            </Link>
          </li>)}
        </ul>
      </div>
    </section>
    <JsonLd data={webPageSchema(path, title, description, {
      about: [schemaEntityRef(path, "article")],
      questions,
    })} />
    <JsonLd data={articleSchema(post)} />
  </div>;
}
