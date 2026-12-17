import { articleSchema, faqSchema } from "@/lib/schema";
import { servicePath } from "@/data/route-slugs";
import { locationsPath } from "@/data/locations";
import Image from "next/image";
import Link from "next/link";
import { seoAuditPost } from "@/data/blog";
import { seoAuditFaq, seoAuditIntro, seoAuditSections } from "@/data/posts/seo-audit";
import { ArticleByline } from "@/components/blog/article-byline";
import { ArticleServiceNotes } from "@/components/blog/article-service-notes";
import { ArticleToc } from "@/components/blog/article-toc";
import { CopyChecklist } from "@/components/blog/copy-checklist";
import { RelatedPosts } from "@/components/blog/related-posts";
import { RelatedServices } from "@/components/related-services";
import { InnerHero } from "@/components/layout/inner-page";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, siteUrl } from "@/lib/seo";
import "./article.css";

const { path, title, description, cover, authorId, lastUpdated, relatedServices } = seoAuditPost;
const page = pageMetadata("SEO Audit Checklist for Bangalore Firms | ORTIX DIGITAL", description, path);
const coverUrl = siteUrl(cover);
export const metadata = {
  ...page,
  openGraph: { ...page.openGraph, type: "article" as const, publishedTime: seoAuditPost.datePublished, modifiedTime: lastUpdated, images: [{ url: coverUrl, width: seoAuditPost.coverWidth, height: seoAuditPost.coverHeight, alt: seoAuditPost.coverAlt }] },
  twitter: { ...page.twitter, images: [{ url: coverUrl, alt: seoAuditPost.coverAlt }] },
};

const toc = [
  ...seoAuditSections,
  { id: "copyable-checklist", heading: "Copyable audit checklist" },
  { id: "audit-reference", heading: "Google reference guides" },
  { id: "audit-faq", heading: "SEO audit FAQs" },
  { id: "audit-summary", heading: "What to fix first" },
];
const checklistHeaders = ["Audit step", "Pass criterion", "Status", "Owner and next action"];
// TODO_REPLACE: permission and supporting evidence for a real client audit example.
const checklistTsv = [
  checklistHeaders,
  ...seoAuditSections.map(({ heading, pass }) => [heading, pass, "To check", ""]),
].map(row => row.join("\t")).join("\n");

export default function SeoAuditArticle() {
  return <div className="blog-article">
    <InnerHero
      title={title}
      description={description}
      eyebrow="SEO Guide"
      parents={[{ label: "Blog", href: "/blog/" }]}
      current={{ label: title, href: path }}
      visual={<Image className="blog-article-cover" src={cover} alt={seoAuditPost.coverAlt} title={seoAuditPost.title} width={seoAuditPost.coverWidth} height={seoAuditPost.coverHeight} sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1320px) calc(45vw - 19px), 578px" preload />}
    >
      <ArticleByline authorId={authorId} datePublished={seoAuditPost.datePublished} lastUpdated={lastUpdated} />
    </InnerHero>
    <article className="section">
      <div className="shell blog-article-layout">
        <ArticleToc sections={toc} />
        <div className="prose-site copy blog-article-body">
          <div className="blog-article-content">
            <p>{seoAuditIntro}</p>
            {seoAuditSections.map(({ id, heading, check, steps, mistakes, pass, fail }) => <section key={id} className="mt-9">
              <h2 id={id}>{heading}</h2>
              <h3>What to check</h3>
              <p>{check}</p>
              <h3>How to check it</h3>
              <ol>{steps.map(step => <li key={step}>{step}</li>)}</ol>
              <h3>Common mistakes</h3>
              <p>{mistakes}</p>
              {id === "local-business" && <p>If you cover several neighbourhoods from one office, explain the areas you serve separately from your office address. See <Link className="underline" href={locationsPath}>how we describe our Bangalore service areas</Link> for an example.</p>}
              <dl className="blog-audit-criteria">
                <dt>Pass</dt><dd>{pass}</dd>
                <dt>Fail</dt><dd>{fail}</dd>
              </dl>
            </section>)}
            <section>
              <h2 id="copyable-checklist">Copyable audit checklist</h2>
              <p>Copy the table into a spreadsheet. Use the status column to record Pass, Fail or Needs evidence, and assign each follow-up to an owner.</p>
              <div className="blog-checklist-table" role="region" aria-labelledby="copyable-checklist" tabIndex={0}>
                <table aria-labelledby="copyable-checklist">
                  <thead><tr>{checklistHeaders.map(header => <th key={header} scope="col">{header}</th>)}</tr></thead>
                  <tbody>
                    {seoAuditSections.map(({ id, heading, pass }) => <tr key={id}>
                      <th scope="row"><a className="underline" href={`#${id}`}>{heading}</a></th>
                      <td>{pass}</td><td>To check</td><td></td>
                    </tr>)}
                  </tbody>
                </table>
              </div>
              <CopyChecklist text={checklistTsv} />
            </section>
            <section aria-labelledby="audit-reference">
              <h2 id="audit-reference">Google reference guides</h2>
              <ul>
                <li><a className="underline" href="https://support.google.com/webmasters/answer/9012289">URL Inspection in Search Console</a></li>
                <li><a className="underline" href="https://support.google.com/webmasters/answer/7576553">Search Console Performance report</a></li>
                <li><a className="underline" href="https://support.google.com/webmasters/answer/7440203">Search Console Page indexing report</a></li>
                <li><a className="underline" href="https://support.google.com/webmasters/answer/9205520">Search Console Core Web Vitals report</a></li>
                <li><a className="underline" href="https://support.google.com/business/answer/3039617">Edit your Google Business Profile</a></li>
              </ul>
            </section>
            <section>
              <h2 id="audit-faq">SEO audit FAQs</h2>
              <div className="faq-list">
                {seoAuditFaq.map(([question, answer]) => <details key={question} name="seo-audit-faq">
                  <summary>{question}</summary>
                  <p className="copy">{answer}</p>
                </details>)}
              </div>
            </section>
          </div>
          <h2 id="audit-summary">What to fix first</h2>
          <p>Choose the issue that prevents a customer from finding a priority page or completing an enquiry. Record the URL, the evidence, who owns the fix, and when you will repeat the same check.</p>
          <p>For example, if an appointment page appears in Search Console but the booking link fails on mobile, reproduce the error and repair the link first. Revisit the page on a phone and confirm that your team receives a test booking.</p>
          <ArticleServiceNotes topic="seo" />
          <Link className="text-link mt-5" href="/blog/">Back to the Blog</Link>
        </div>
      </div>
    </article>
    <section className="section dark blog-article-cta">
      <div className="shell cta-row">
        <div><h2>Need help deciding what to fix?</h2><p className="copy">Bring your website, priority services and the areas you cover to a consultation. We can discuss what to review first and which fixes need a content owner or developer.</p></div>
        <div className="actions">
          <Link className="button" data-cta="consultation" href="/contact/">Request a Consultation</Link>
          <Link className="button outline" href={servicePath("seo")}>Explore SEO Services</Link>
        </div>
      </div>
    </section>
    <RelatedPosts post={seoAuditPost} />
    <RelatedServices serviceIds={relatedServices} />
    <JsonLd data={articleSchema(seoAuditPost)} />
    <JsonLd data={faqSchema(path, seoAuditFaq)} />
  </div>;
}
