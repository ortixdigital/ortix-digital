import Image from "next/image";
import Link from "next/link";
import { Clock3 } from "lucide-react";
import { InnerHero } from "@/components/layout/inner-page";
import { guidePosts, seoAuditPost } from "@/data/blog";
import { pageMetadata } from "@/lib/seo";
import "./blog-index.css";

const description = "Find practical guides on auditing your SEO, budgeting for Google Ads, choosing Meta lead forms, planning social content and briefing a new website.";
export const metadata = pageMetadata("Bangalore Digital Marketing Blog & Guides | ORTIX DIGITAL", description, "/blog/");

const categories = {
  seo: "SEO",
  "google-ads": "Google Ads",
  "meta-ads": "Meta Ads",
  "social-media-marketing": "Social Media",
  "website-development": "Web Design",
  "branding-design": "Branding",
};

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
      <div className="shell blog-note-grid" id="more-guides">
        {[seoAuditPost, ...guidePosts].map(({ service, title, description, path, cover, coverWidth, coverHeight, readingMinutes }) => (
          <article className="blog-note" key={path}>
            <Image
              src={cover}
              alt=""
              width={coverWidth}
              height={coverHeight}
              sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 999px) 48vw, (max-width: 1320px) 32vw, 410px"
            />
            <div className="blog-note-content">
              <div className="blog-note-meta">
                <span>{categories[service]}</span>
                <span><Clock3 size={16} aria-hidden="true" />{readingMinutes} min read</span>
              </div>
              <h2><Link href={path}>{title}</Link></h2>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  </div>;
}
