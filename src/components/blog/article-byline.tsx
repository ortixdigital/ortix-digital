import { getAuthor } from "@/data/authors";
import Image from "next/image";
import Link from "next/link";

const dateFormat = new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "UTC" });

export function ArticleDates({ datePublished, lastUpdated }: { datePublished?: string; lastUpdated: string }) {
  return <>
    {datePublished && /^\d{4}-\d{2}-\d{2}$/.test(datePublished) && (
      <span>Published <time dateTime={datePublished}>{dateFormat.format(new Date(datePublished))}</time></span>
    )}
    <span>Updated <time dateTime={lastUpdated}>{dateFormat.format(new Date(lastUpdated))}</time></span>
  </>;
}

export function ArticleByline({ authorId, ...dates }: { authorId?: string; datePublished?: string; lastUpdated: string }) {
  const { name, bio, photo } = getAuthor(authorId);
  return <div className="blog-article-byline">
    {photo?.startsWith("/") && <Image src={photo} alt={name} width={40} height={40} sizes="40px" />}
    <span>By <Link className="underline" href="/about/">{name}</Link></span>
    <ArticleDates {...dates} />
    {bio && !bio.includes("TODO_REPLACE") && <p className="basis-full">{bio}</p>}
  </div>;
}
