import Link from "next/link";
import { blogPosts } from "@/data/blog";
import type { ServiceId } from "@/lib/siteConfig";

type PostTopic = { path: string; service: ServiceId; relatedServices: readonly ServiceId[] };

export function RelatedPosts({ post }: { post: PostTopic }) {
  const rank = (candidate: PostTopic) =>
    (candidate.service === post.service ? 3 : 0) +
    candidate.relatedServices.filter(service => post.relatedServices.includes(service)).length;

  const related = blogPosts.filter(({ path }) => path !== post.path)
    .sort((first, second) => rank(second) - rank(first))
    .slice(0, 3);

  if (!related.length) return null;

  return <section className="section" aria-labelledby="related-posts-heading">
    <div className="shell">
      <h2 className="section-title" id="related-posts-heading">Related Articles</h2>
      <ul className="cards">
        {related.map(({ path, title, description }) => <li className="service-card" key={path}>
          <h3><Link className="underline" href={path}>{title}</Link></h3>
          <p className="copy">{description}</p>
        </li>)}
      </ul>
    </div>
  </section>;
}
