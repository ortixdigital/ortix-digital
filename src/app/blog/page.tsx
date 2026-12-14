import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { InnerHero } from "@/components/layout/inner-page";
import { ArticleDates } from "@/components/blog/article-byline";
import { guidePosts, seoAuditPost } from "@/data/blog";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/seo";
import "./blog-index.css";

const description = "Find practical guides on auditing your SEO, budgeting for Google Ads, choosing Meta lead forms, planning social content and briefing a new website.";
export const metadata = pageMetadata("Bangalore Digital Marketing Blog & Guides | ORTIX DIGITAL", description, "/blog/");

export default function BlogPage() {
  return <div className="blog-index">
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
      <div className="shell blog-library">
        <article className="blog-feature" aria-labelledby="featured-guide-title">
          <div className="blog-feature-art">
            <Image src={seoAuditPost.cover} alt={seoAuditPost.coverAlt} title={seoAuditPost.title} width={seoAuditPost.coverWidth} height={seoAuditPost.coverHeight} sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1320px) 55vw, 705px" />
          </div>
          <div className="blog-feature-copy">
            <p className="kicker">Featured SEO Guide</p>
            <h2 id="featured-guide-title">{seoAuditPost.title}</h2>
            <p className="mt-3 flex flex-wrap gap-x-4 text-sm"><ArticleDates {...seoAuditPost} /></p>
            <p className="copy">Use six checks to review how your site appears in search, what your service pages explain, and how visitors get in touch. Then use the copyable checklist to prioritise fixes.</p>
            <Link className="button" href={seoAuditPost.path} aria-label={`Read the checklist: ${seoAuditPost.title}`}>
              Read the Checklist <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </article>
        <section id="more-guides" aria-labelledby="more-guides-title">
          <p className="kicker blog-library-label">More Guides</p>
          <h2 className="section-title" id="more-guides-title">Find a guide for <em>what you’re working on.</em></h2>
          <div className="blog-note-grid">
            {guidePosts.map(({ service, title, description, path, cover, coverAlt, coverWidth, coverHeight, datePublished, lastUpdated }) => <article className="blog-note" key={path}>
              <div className="blog-note-art">
                <Image
                  src={cover}
                  alt={coverAlt}
                  title={title}
                  width={coverWidth}
                  height={coverHeight}
                  sizes="(max-width: 479px) calc(100vw - 40px), (max-width: 899px) 32vw, (max-width: 1320px) 16vw, 205px"
                />
              </div>
              <div className="blog-note-content">
                <p className="blog-note-category">{services.find(({ slug }) => slug === service)?.title}</p>
                <h3>{title}</h3>
                <p className="blog-note-date"><ArticleDates datePublished={datePublished} lastUpdated={lastUpdated} /></p>
                <p className="copy">{description}</p>
                <Link className="button outline blog-card-action" href={path} aria-label={`Read more: ${title}`}>
                  Read More <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>)}
          </div>
        </section>
      </div>
    </section>
  </div>;
}
