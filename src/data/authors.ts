import { siteConfig } from "@/lib/siteConfig";

type Author = { name: string; type: "Person" | "Organization"; sameAs?: readonly string[]; bio?: string };

const organization: Author = { name: siteConfig.siteName, type: "Organization" };
export const authors: Partial<Record<string, Author>> = {
  "ortix-digital": organization,
  shervin: {
    name: "Shervin",
    type: "Person",
    bio: "Shervin writes for Ortix Digital about SEO, paid advertising, and website planning, with practical guides for businesses in Bengaluru.",
    sameAs: ["TODO_REPLACE: provide Shervin's verified public profile URL"],
  },
};

export function getAuthor(authorId?: string) {
  return authorId && Object.hasOwn(authors, authorId)
    ? authors[authorId] ?? organization
    : organization;
}
