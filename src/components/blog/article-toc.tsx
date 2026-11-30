import { ClipboardList } from "lucide-react";

export function ArticleToc({ sections }: { sections: readonly { id: string; heading: string }[] }) {
  return <nav className="blog-article-checklist" aria-label="Table of contents">
    <p><ClipboardList size={20} aria-hidden="true" /> Table of contents</p>
    <ol>
      {sections.map(({ id, heading }) => <li key={id}><a href={`#${id}`}>{heading}</a></li>)}
    </ol>
  </nav>;
}
