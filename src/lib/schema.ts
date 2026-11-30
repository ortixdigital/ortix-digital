import { getAuthor } from "@/data/authors";
import { serviceRegions } from "@/data/navigation";
import { businessEmail, businessOpeningHours, businessPhone, googleBusinessProfile } from "./business";
import { siteConfig } from "./siteConfig";

const context = "https://schema.org";
const absolute = (path: string) => new URL(path, siteConfig.url).href;
const organization = { "@id": absolute("/#organization") };
const areaServed = [
  { "@type": "City", name: serviceRegions[0] },
  { "@type": "State", name: serviceRegions[1] },
];

function confirmed(value?: string) {
  const text = value?.trim();
  return text && !text.includes("TODO_REPLACE") ? text : undefined;
}

function profileLinks(values: readonly string[] = []) {
  const urls = values.flatMap(value => {
    const link = confirmed(value);
    if (!link || !URL.canParse(link)) return [];
    const url = new URL(link);
    return url.protocol === "https:" && !url.username && !url.password ? [url.href] : [];
  });
  return urls.length ? [...new Set(urls)] : undefined;
}

export function organizationSchema(logoAvailable: boolean) {
  const { streetAddress, locality, region, postalCode, country } = siteConfig.address;
  const address = {
    streetAddress: confirmed(streetAddress),
    addressLocality: confirmed(locality),
    addressRegion: confirmed(region),
    postalCode: confirmed(postalCode),
    addressCountry: confirmed(country),
  };
  return {
    "@context": context,
    "@type": ["Organization", "ProfessionalService"],
    ...organization,
    name: confirmed(siteConfig.siteName),
    legalName: confirmed(siteConfig.legalName),
    url: absolute("/"),
    logo: logoAvailable ? absolute(siteConfig.logoPath) : undefined,
    telephone: confirmed(businessPhone),
    email: confirmed(businessEmail),
    address: Object.values(address).some(Boolean) ? { "@type": "PostalAddress", ...address } : undefined,
    areaServed,
    openingHours: businessOpeningHours?.schema,
    sameAs: profileLinks([siteConfig.social.instagram, siteConfig.social.facebook, googleBusinessProfile ?? ""]),
  };
}

export function websiteSchema() {
  return {
    "@context": context,
    "@type": "WebSite",
    "@id": absolute("/#website"),
    url: absolute("/"),
    name: siteConfig.siteName,
    inLanguage: "en-IN",
    publisher: organization,
  };
}

export type Crumb = { label: string; href: string };

export function breadcrumbSchema(parentCrumbs: readonly Crumb[], current: Crumb) {
  return {
    "@context": context,
    "@type": "BreadcrumbList",
    "@id": absolute(current.href + "#breadcrumb"),
    itemListElement: [...parentCrumbs, current].map(({ label, href }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: label,
      item: absolute(href),
    })),
  };
}

export function serviceSchema(path: string, name: string, description: string) {
  return {
    "@context": context,
    "@type": "Service",
    "@id": absolute(path + "#service"),
    url: absolute(path),
    name,
    description,
    serviceType: name,
    provider: organization,
    areaServed,
  };
}

export function faqSchema(path: string, questions: readonly (readonly [string, string, ...unknown[]])[]) {
  return {
    "@context": context,
    "@type": "FAQPage",
    "@id": absolute(path + "#faq"),
    url: absolute(path),
    mainEntity: questions.flatMap(([question, answer]) =>
      confirmed(question) && confirmed(answer) ? [{
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      }] : [],
    ),
  };
}

type Article = {
  path: string; title: string; description: string; cover: string;
  lastUpdated: string; datePublished: string; authorId?: string;
};

export function articleSchema(post: Article) {
  const author = getAuthor(post.authorId);
  const cover = confirmed(post.cover);
  return {
    "@context": context,
    "@type": "Article",
    "@id": absolute(post.path + "#article"),
    mainEntityOfPage: absolute(post.path),
    url: absolute(post.path),
    headline: post.title,
    description: post.description,
    inLanguage: "en-IN",
    datePublished: confirmed(post.datePublished),
    dateModified: confirmed(post.lastUpdated),
    image: cover ? absolute(cover) : undefined,
    author: author.type === "Person" && confirmed(author.name) ? {
      "@type": "Person",
      "@id": absolute("/#author-" + encodeURIComponent(post.authorId ?? "")),
      name: author.name,
      sameAs: profileLinks(author.sameAs),
    } : organization,
    publisher: organization,
  };
}

export type Testimonial = { id: string; name: string; service: string; quote: string; verified: boolean };

export function reviewSchemas(testimonials: readonly Testimonial[]) {
  return testimonials.flatMap(({ id, name, quote, verified }) =>
    verified === true && confirmed(id) && confirmed(name) && confirmed(quote) ? [{
      "@context": context,
      "@type": "Review",
      "@id": absolute("/#review-" + encodeURIComponent(id)),
      itemReviewed: organization,
      author: { "@type": "Person", name },
      reviewBody: quote,
    }] : [],
  );
}
