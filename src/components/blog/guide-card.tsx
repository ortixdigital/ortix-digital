import Image from "next/image";
import Link from "next/link";
import { Clock3 } from "lucide-react";
import type { blogPosts } from "@/data/blog";
import "./guide-card.css";

const categories = {
  seo: "SEO",
  "google-ads": "Google Ads",
  "meta-ads": "Meta Ads",
  "social-media-marketing": "Social Media",
  "website-development": "Web Design",
  "branding-design": "Branding",
};

type Post = (typeof blogPosts)[number];

export function GuideCard({ post, heading: Heading = "h2" }: { post: Post; heading?: "h2" | "h3" }) {
  const { service, title, description, path, cover, coverWidth, coverHeight, readingMinutes } = post;
  return <article className="blog-note">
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
      <Heading><Link href={path}>{title}</Link></Heading>
      <p>{description}</p>
    </div>
  </article>;
}
