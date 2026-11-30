import { getAuthor } from "@/data/authors";

const dateFormat = new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "UTC" });

export function ArticleByline({ authorId, lastUpdated }: { authorId?: string; lastUpdated: string }) {
  const author = getAuthor(authorId);

  return <p className="blog-article-byline">
    <span>By {author.name}</span>
    <span>Last updated <time dateTime={lastUpdated}>{dateFormat.format(new Date(lastUpdated))}</time></span>
  </p>;
}
