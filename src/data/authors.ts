import { siteConfig } from "@/lib/siteConfig";

type Author = { name: string; type: "Person" | "Organization"; sameAs?: readonly string[] };

const organization: Author = { name: siteConfig.siteName, type: "Organization" };
export const authors: Partial<Record<string, Author>> = {
  "ortix-digital": organization,
  shervin: { name: "Shervin", type: "Person", sameAs: ["TODO_REPLACE: provide Shervin's verified public profile URL"] },
};

export function getAuthor(authorId?: string) {
  return authorId && Object.hasOwn(authors, authorId)
    ? authors[authorId] ?? organization
    : organization;
}
