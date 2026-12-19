import Image from "next/image";
import Link from "next/link";
import { GuideCard } from "@/components/blog/guide-card";
import { InnerHero } from "@/components/layout/inner-page";
import { blogPosts, guidePosts, seoAuditPost } from "@/data/blog";
import { pageMetadata } from "@/lib/seo";
import { itemListSchema, schemaEntityRef, webPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import "./blog-index.css";

const description = "Find practical guides on auditing your SEO, budgeting for Google Ads, choosing Meta lead forms, planning social content and briefing a new website.";
const path = "/blog/";
const pageName = "Bangalore Digital Marketing Blog & Guides | Ortix Digital";
const articleItems = blogPosts.map(({ path: articlePath, title }) => ({
  name: title,
  path: articlePath,
  fragment: "article",
}));
export const metadata = pageMetadata(pageName, description, path);

export default function BlogPage() {
  return <>
    <JsonLd data={webPageSchema(path, pageName, description, {
      pageTypes: ["CollectionPage"],
      mainEntity: schemaEntityRef(path, "itemlist"),
    })} />
    <JsonLd data={itemListSchema(path, articleItems)} />
    <div className="blog-index">
    <InnerHero
      title={<>Digital marketing guides for <em>Bangalore businesses.</em></>}
      eyebrow="Ortix Digital Blog & Insights"
      description="Practical guides to auditing your website, planning an ad budget, and turning more enquiries into conversations your team can follow up on."
      current={{ label: "Blog", href: "/blog/" }}
      visual={<Image
        className="blog-hero-image"
        src="/brand/blog-editorial-hero.webp"
        alt="Illustrative writing desk with a notebook, laptop and marketing charts"
        title="Digital marketing research and writing desk"
        width={1320}
        height={880}
        sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1320px) calc(44vw - 25px), 548px"
        preload
      />}
    >
      <div className="actions">
        <Link className="button" href="#guides">Explore the Guides</Link>
      </div>
    </InnerHero>
    <section className="section blog-guides" id="guides" aria-label="Blog articles">
      <div className="shell blog-note-grid" id="more-guides">
        {[seoAuditPost, ...guidePosts].map(post => (
          <GuideCard key={post.path} post={post} />
        ))}
      </div>
    </section>
    </div>
  </>;
}
