import { locationsPath } from "@/data/locations";
import Link from "next/link";
import { seoAuditPost } from "@/data/blog";
import { seoAuditFaq, seoAuditIntro, seoAuditSections } from "@/data/posts/seo-audit";
import { ArrowUpRight, CircleCheck, CircleX } from "lucide-react";
import { CopyChecklist } from "@/components/blog/copy-checklist";
import { GuideLayout } from "@/components/blog/guide-layout";
import { pageMetadata, siteUrl } from "@/lib/seo";
import "./article.css";

const { path, description, cover, lastUpdated } = seoAuditPost;
const auditActions = {
  seo: "Find out why a priority page is missing from Google and fix indexing or content issues.",
  "website-development": "Repair broken forms, slow pages and booking links that fail on mobile.",
  "custom-crm": "Assign each enquiry to a team member and track the next follow-up.",
  "whatsapp-automation": "Route WhatsApp enquiries to the right team when customers start a chat.",
};
const page = pageMetadata("SEO Audit Checklist for Bangalore Firms | ORTIX DIGITAL", description, path);
const coverUrl = siteUrl(cover);
export const metadata = {
  ...page,
  openGraph: { ...page.openGraph, type: "article" as const, publishedTime: seoAuditPost.datePublished, modifiedTime: lastUpdated, images: [{ url: coverUrl, width: seoAuditPost.coverWidth, height: seoAuditPost.coverHeight, alt: seoAuditPost.coverAlt }] },
  twitter: { ...page.twitter, images: [{ url: coverUrl, alt: seoAuditPost.coverAlt }] },
};

const toc = [
  ...seoAuditSections.map(({ id, heading }) => ({ id, heading: heading.replace(/^\d+\. /, "") })),
  { id: "copyable-checklist", heading: "Copyable audit checklist" },
  { id: "audit-reference", heading: "Google reference guides" },
  { id: "audit-summary", heading: "What to fix first" },
  { id: "audit-faq", heading: "SEO audit FAQs" },
];
const checklistHeaders = ["Audit step", "Pass criterion", "Status", "Owner and next action"];
// TODO_REPLACE: permission and supporting evidence for a real client audit example.
const checklistTsv = [
  checklistHeaders,
  ...seoAuditSections.map(({ heading, pass }) => [heading, pass, "To check", ""]),
].map(row => row.join("\t")).join("\n");

export default function SeoAuditArticle() {
  return <GuideLayout
    post={seoAuditPost}
    toc={toc}
    topic="SEO audit"
    accent="Bangalore Businesses"
    questions={seoAuditFaq}
    actions={auditActions}
    serviceHeading={["What did your", "audit uncover?"]}
    cta={["Which fix will help customers", "reach you?", "Share your website and audit findings. We can help you prioritise the fixes that make it easier to find your business or send an enquiry."]}
  >
    <div className="blog-article-content">
      <h2>Before you start</h2>
      <p>{seoAuditIntro}</p>
      {seoAuditSections.map(({ id, heading, check, steps, mistakes, pass, fail }, index) => <section key={id} className="seo-guide-step">
        <h2 id={id}><span>Step {index + 1} of {seoAuditSections.length}</span>{heading.replace(/^\d+\. /, "")}</h2>
        <p>{check}</p>
        <h3>How to check it</h3>
        <ol>{steps.map(step => <li key={step}>{step}</li>)}</ol>
        <h3>Common mistakes</h3>
        <p>{mistakes}</p>
        {id === "local-business" && <p>If you cover several neighbourhoods from one office, explain the areas you serve separately from your office address. See <Link className="underline" href={locationsPath}>how we describe our Bangalore service areas</Link> for an example.</p>}
        <dl className="seo-guide-criteria">
          <div><dt><CircleCheck size={19} aria-hidden="true" />Pass</dt><dd>{pass}</dd></div>
          <div><dt><CircleX size={19} aria-hidden="true" />Fail</dt><dd>{fail}</dd></div>
        </dl>
      </section>)}
      <section>
        <h2 id="copyable-checklist">Copyable audit checklist</h2>
        <p>Copy the table into a spreadsheet. Use the status column to record Pass, Fail or Needs evidence, and assign each follow-up to an owner.</p>
        <CopyChecklist text={checklistTsv} />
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
      </section>
      <section className="audit-sources" aria-labelledby="audit-reference">
        <h2 id="audit-reference">Google reference guides</h2>
        <ul>
          <li><a href="https://support.google.com/webmasters/answer/9012289">URL Inspection in Search Console<ArrowUpRight size={18} aria-hidden="true" /></a></li>
          <li><a href="https://support.google.com/webmasters/answer/7576553">Search Console Performance report<ArrowUpRight size={18} aria-hidden="true" /></a></li>
          <li><a href="https://support.google.com/webmasters/answer/7440203">Search Console Page indexing report<ArrowUpRight size={18} aria-hidden="true" /></a></li>
          <li><a href="https://support.google.com/webmasters/answer/9205520">Search Console Core Web Vitals report<ArrowUpRight size={18} aria-hidden="true" /></a></li>
          <li><a href="https://support.google.com/business/answer/3039617">Edit your Google Business Profile<ArrowUpRight size={18} aria-hidden="true" /></a></li>
        </ul>
      </section>
    </div>
    <h2 id="audit-summary">What to fix first</h2>
    <p>Choose the issue that prevents a customer from finding a priority page or completing an enquiry. Record the URL, the evidence, who owns the fix, and when you will repeat the same check.</p>
    <p>For example, if an appointment page appears in Search Console but the booking link fails on mobile, reproduce the error and repair the link first. Revisit the page on a phone and confirm that your team receives a test booking.</p>
  </GuideLayout>;
}
