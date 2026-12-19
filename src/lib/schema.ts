import { getAuthor } from "@/data/authors";
import type { Work } from "@/data/client-work";
import { serviceRegions } from "@/data/navigation";
import { businessEmail, businessOpeningHours, businessPhone, businessProfileLinks, googleBusinessProfile, officeAddress } from "./business";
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

const weekdays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const schemaDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export function localBusinessSchema(logoAvailable: boolean) {
  const { streetAddress, locality, region, postalCode, countryCode } = siteConfig.address;
  const address = officeAddress ? {
    "@type": "PostalAddress",
    streetAddress: confirmed(streetAddress),
    addressLocality: confirmed(locality),
    addressRegion: confirmed(region),
    postalCode: confirmed(postalCode),
    addressCountry: confirmed(countryCode),
  } : undefined;
  const hours = businessOpeningHours;
  const [first, last] = hours?.days.split("-") ?? [];
  const days = first && weekdays.includes(first) && (!last || weekdays.includes(last))
    ? schemaDays.slice(weekdays.indexOf(first), weekdays.indexOf(last ?? first) + 1)
    : [];
  const { latitude, longitude } = siteConfig.geo;
  const validGeo = Number.isFinite(latitude) && Number.isFinite(longitude) &&
    latitude >= -90 && latitude <= 90 && longitude >= -180 && longitude <= 180;
  return {
    "@context": context,
    "@type": address ? "LocalBusiness" : "Organization",
    ...organization,
    name: confirmed(siteConfig.siteName),
    legalName: confirmed(siteConfig.legalName),
    url: absolute("/"),
    logo: logoAvailable ? absolute(siteConfig.logoPath) : undefined,
    image: absolute("/brand/social-card.jpg"),
    geo: address && validGeo ? { "@type": "GeoCoordinates", ...siteConfig.geo } : undefined,
    hasMap: address ? googleBusinessProfile : undefined,
    telephone: confirmed(businessPhone),
    email: confirmed(businessEmail),
    address,
    areaServed,
    openingHoursSpecification: address && hours && days.length ? {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: days.map(day => `https://schema.org/${day}`),
      opens: hours.opens,
      closes: hours.closes,
    } : undefined,
    sameAs: profileLinks(businessProfileLinks.map(({ href }) => href)),
  };
}

export function websiteSchema() {
  return {
    "@context": context,
    "@type": "WebSite",
    "@id": absolute("/#website"),
    url: absolute("/"),
    name: siteConfig.siteName,
    image: absolute(siteConfig.logoPath),
    inLanguage: "en-IN",
    publisher: organization,
  };
}

export type Crumb = { label: string; href: string };
type EntityReference = { "@id": string };
type FaqQuestion = readonly [question: string, answer: string, ...unknown[]];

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

export function schemaEntityRef(path: string, fragment: string): EntityReference {
  return { "@id": absolute(path + "#" + fragment) };
}

export function webPageSchema(
  path: string,
  name: string,
  description: string,
  options: {
    pageTypes?: readonly ("AboutPage" | "ContactPage" | "CollectionPage")[];
    about?: readonly EntityReference[];
    mainEntity?: EntityReference;
    questions?: readonly FaqQuestion[];
  } = {},
) {
  const about = [...new Map(
    [organization, ...(options.about ?? [])].map(entity => [entity["@id"], entity]),
  ).values()];
  const questions = options.questions?.flatMap(([question, answer]) =>
    confirmed(question) && confirmed(answer) ? [{
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    }] : [],
  );
  const pageTypes = ["WebPage", ...(options.pageTypes ?? []), ...(options.questions ? ["FAQPage"] : [])];

  return {
    "@context": context,
    "@type": [...new Set(pageTypes)],
    "@id": absolute(path + "#webpage"),
    url: absolute(path),
    name,
    description: confirmed(description),
    isPartOf: { "@id": absolute("/#website") },
    about,
    breadcrumb: path === "/" ? undefined : schemaEntityRef(path, "breadcrumb"),
    mainEntity: questions ?? options.mainEntity,
  };
}

export function itemListSchema(
  path: string,
  items: readonly { name: string; path: string; fragment: string }[],
) {
  return {
    "@context": context,
    "@type": "ItemList",
    "@id": absolute(path + "#itemlist"),
    numberOfItems: items.length,
    itemListElement: items.map(({ name, path: itemPath, fragment }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: schemaEntityRef(itemPath, fragment),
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
    mainEntityOfPage: schemaEntityRef(path, "webpage"),
    provider: organization,
    areaServed,
  };
}

/* A served neighbourhood is a Place, not an additional Ortix Digital office. */
export function locationServiceSchema(path: string, locationName: string, description: string) {
  const preposition = locationName === "Manyata Tech Park" ? "near" : "in";
  return {
    "@context": context,
    "@type": "Service",
    "@id": absolute(path + "#location-service"),
    url: absolute(path),
    name: `Digital Marketing Services ${preposition} ${locationName}`,
    description,
    serviceType: "Digital Marketing",
    mainEntityOfPage: schemaEntityRef(path, "webpage"),
    provider: organization,
    areaServed: {
      "@type": "Place",
      name: locationName,
      containedInPlace: {
        "@type": "City",
        name: "Bengaluru",
        containedInPlace: {
          "@type": "State",
          name: "Karnataka",
        },
      },
    },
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
    "@type": "BlogPosting",
    "@id": absolute(post.path + "#article"),
    mainEntityOfPage: schemaEntityRef(post.path, "webpage"),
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
      description: confirmed(author.bio),
      sameAs: profileLinks(author.sameAs),
    } : organization,
    publisher: organization,
  };
}

export function creativeWorkSchema(work: Work, path: string) {
  return {
    "@context": context,
    "@type": "CreativeWork",
    "@id": absolute(path + "#creativework"),
    url: absolute(path),
    name: work.name,
    description: work.summary,
    creator: organization,
    mainEntityOfPage: schemaEntityRef(path, "webpage"),
  };
}

export type Testimonial = {
  id: string; name: string; service: string; quote: string; verified: boolean;
  company?: string; role?: string; image?: string;
};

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
