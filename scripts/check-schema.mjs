import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const origin = "https://www.ortixdigital.com";
const organizationId = origin + "/#organization";
const build = ".next/server/app";
const articlePages = new Set();
const servicePages = new Set();
const entities = new Set();
const namedEntities = { amp: "&", apos: "'", quot: '"', lt: "<", gt: ">", nbsp: " " };

function text(html) {
  return html.replace(/<[^>]*>/g, "").replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (entity, code) => {
    if (code.startsWith("#x")) return String.fromCodePoint(parseInt(code.slice(2), 16));
    if (code.startsWith("#")) return String.fromCodePoint(Number(code.slice(1)));
    return namedEntities[code] ?? entity;
  }).replace(/\s+/g, " ").trim();
}

function area(node) {
  assert.deepEqual(node.areaServed.map(place => place.name), ["Bengaluru", "Karnataka"]);
}

function date(value) {
  assert.match(value, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(new Date(value).toISOString().slice(0, 10), value);
}

for (const file of readdirSync(build, { recursive: true }).filter(name => name.endsWith(".html"))) {
  const path = file.replaceAll("\\", "/").replace(/\.html$/, "/").replace(/^index\/$/, "/");
  if (path.startsWith("_") || ["404/", "500/", "services/"].includes(path)) continue;
  const url = new URL(path, origin).href;
  const html = readFileSync(join(build, file), "utf8");
  const nodes = [...html.matchAll(/<script\b[^>]*\btype="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .map(([, json]) => {
      assert.ok(!json.includes("TODO_REPLACE"), file);
      const node = JSON.parse(json);
      assert.equal(node["@context"], "https://schema.org");
      assert.equal(new URL(node["@id"]).origin, origin);
      assert.ok(!node.aggregateRating, file);
      for (const type of [node["@type"]].flat()) entities.add(type);
      return node;
    });
  const one = type => {
    const matches = nodes.filter(node => [node["@type"]].flat().includes(type));
    assert.ok(matches.length <= 1, `${file} duplicates ${type}`);
    return matches[0];
  };

  const company = one("Organization");
  assert.ok(company, file);
  assert.equal(company["@id"], organizationId);
  assert.equal(company.url, origin + "/");
  assert.ok(company.name && company.telephone && company.email, file);
  assert.equal(new URL(company.logo).origin, origin);
  for (const host of ["instagram.com", "facebook.com"]) {
    assert.ok(company.sameAs.some(link => new URL(link).hostname.replace(/^www\./, "") === host), host);
  }
  area(company);

  const isHome = path === "/";
  const reviews = nodes.filter(node => node["@type"] === "Review");
  const visibleTestimonials = [...html.matchAll(/<figure class="signal-testimonial">[\s\S]*?<blockquote[^>]*>([\s\S]*?)<\/blockquote>[\s\S]*?<strong>([\s\S]*?)<\/strong>[\s\S]*?<\/figure>/g)]
    .map(([, quote, name]) => [text(name), text(quote).replace(/^[“"]|[”"]$/g, "")]);
  assert.equal(reviews.length, isHome ? visibleTestimonials.length : 0, file);
  for (const review of reviews) {
    assert.equal(review.itemReviewed["@id"], organizationId);
    assert.equal(review.author["@type"], "Person");
  }
  assert.deepEqual(reviews.map(review => [review.author.name, review.reviewBody]), visibleTestimonials, file);
  const breadcrumb = one("BreadcrumbList");
  const website = one("WebSite");
  assert.ok(website, file);
  const local = one("ProfessionalService");
  assert.equal(Boolean(local), isHome || path === "contact/", file);
  if (local) {
    assert.equal(local["@id"], origin + "/#local-business");
    assert.equal(local.parentOrganization["@id"], organizationId);
    assert.ok(local.name && local.url && local.logo && local.image, file);
    area(local);
    assert.equal(local.openingHoursSpecification["@type"], "OpeningHoursSpecification");
    assert.ok(local.openingHoursSpecification.dayOfWeek.length > 0);
    if (local.address) {
      assert.equal(local.address["@type"], "PostalAddress");
      for (const field of ["streetAddress", "addressLocality", "addressRegion", "postalCode", "addressCountry"]) assert.ok(local.address[field], field);
    }
  }
  assert.equal(Boolean(breadcrumb), !isHome, file);
  if (website) {
    assert.equal(website["@id"], origin + "/#website");
    assert.equal(website.publisher["@id"], organizationId);
  }
  if (breadcrumb) {
    assert.equal(breadcrumb["@id"], url + "#breadcrumb");
    const visible = html.match(/<nav aria-label="Breadcrumb">([\s\S]*?)<\/nav>/)?.[1] ?? "";
    const crumbs = [...visible.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map(([, item], index) => {
      const anchor = item.match(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/);
      return { "@type": "ListItem", position: index + 1, name: text(anchor?.[2] ?? item), item: anchor ? new URL(text(anchor[1]), origin).href : url };
    });
    assert.ok(crumbs.length >= 2, file);
    assert.deepEqual(breadcrumb.itemListElement, crumbs, file);
  }

  const service = one("Service");
  assert.equal(Boolean(service), path.startsWith("services/"), file);
  if (service) {
    servicePages.add(path);
    assert.equal(service["@id"], url + "#service");
    assert.equal(service.provider["@id"], organizationId);
    assert.equal(service.url, url);
    assert.ok(service.name && service.description && service.serviceType, file);
    area(service);
  }

  const faqs = [...html.matchAll(/<details\b[^>]*>\s*<summary[^>]*>([\s\S]*?)<\/summary>\s*<p\b[^>]*>([\s\S]*?)<\/p>/g)]
    .map(([, question, answer]) => [text(question), text(answer)]);
  const faq = one("FAQPage");
  assert.equal(Boolean(faq), faqs.length > 0, file);
  if (faq) {
    assert.equal(faq["@id"], url + "#faq");
    assert.deepEqual(faq.mainEntity.map(question => [question.name, question.acceptedAnswer.text]), faqs, file);
    assert.ok(faq.mainEntity.every(question => question["@type"] === "Question" && question.acceptedAnswer["@type"] === "Answer"));
  }

  const article = one("Article");
  const isDraft = html.includes(">Draft outline<");
  if (isDraft) assert.match(html, /<meta name="robots" content="noindex/, file);
  const isArticle = path.startsWith("blog/") && path !== "blog/" && !isDraft;
  assert.equal(Boolean(article), isArticle, file);
  if (article) {
    articlePages.add(path);
    assert.equal(article["@id"], url + "#article");
    assert.equal(article.mainEntityOfPage, url);
    assert.equal(article.publisher["@id"], organizationId);
    assert.equal(article.headline, text(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? ""));
    assert.equal(new URL(article.image).origin, origin);
    date(article.dateModified);
    if (article.datePublished !== undefined) {
      date(article.datePublished);
      assert.ok(article.datePublished <= article.dateModified, file);
    }
    assert.equal(article.author["@type"], "Person");
    assert.ok(article.author.name && article.author["@id"], file);
  }
}

assert.equal(servicePages.size, 10);
assert.equal(articlePages.size, 5);
assert.ok(!entities.has("AggregateRating"));
console.log(`JSON-LD verified across the built routes (${servicePages.size} services, ${articlePages.size} articles).`);
