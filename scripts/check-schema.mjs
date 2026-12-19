import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const origin = "https://www.ortixdigital.com";
const organizationId = origin + "/#organization";
const build = ".next/server/app";
const articlePages = new Set();
const servicePages = new Set();
const locationPages = new Set();
const portfolioPages = new Set();
const pageEntities = new Set();
const entities = new Set();
const definedIds = new Set();
const listItemReferences = [];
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
  if (path.startsWith("_") || ["404/", "500/"].includes(path)) continue;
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
  assert.equal(new Set(nodes.map(node => node["@id"])).size, nodes.length, `${file} has duplicate @id values`);
  nodes.forEach(node => definedIds.add(node["@id"]));
  const one = type => {
    const matches = nodes.filter(node => [node["@type"]].flat().includes(type));
    assert.ok(matches.length <= 1, `${file} duplicates ${type}`);
    return matches[0];
  };

  const company = one("LocalBusiness");
  assert.ok(company, file);
  assert.ok(!one("Organization"), file);
  assert.ok(!one("ProfessionalService"), file);
  assert.ok(!nodes.some(node => node["@id"] === origin + "/#local-business"), file);
  assert.equal(company["@id"], organizationId);
  assert.equal(company.url, origin + "/");
  assert.ok(company.name && company.telephone && company.email, file);
  assert.equal(new URL(company.logo).origin, origin);
  for (const host of ["instagram.com", "facebook.com"]) {
    assert.ok(company.sameAs.some(link => new URL(link).hostname.replace(/^www\./, "") === host), host);
  }
  area(company);
  assert.ok(company.image && company.hasMap && company.sameAs.includes(company.hasMap), file);
  assert.equal(company.address["@type"], "PostalAddress");
  for (const field of ["streetAddress", "addressLocality", "addressRegion", "postalCode"]) assert.ok(company.address[field], field);
  assert.equal(company.address.addressCountry, "IN", file);
  assert.equal(company.openingHoursSpecification["@type"], "OpeningHoursSpecification");
  assert.ok(company.openingHoursSpecification.dayOfWeek.length > 0);
  assert.ok(!company.parentOrganization && !Object.hasOwn(company, "priceRange"), file);

  const isHome = path === "/";
  assert.ok(!nodes.some(node => node["@type"] === "Review"), file);
  const breadcrumb = one("BreadcrumbList");
  const website = one("WebSite");
  const noindex = /<meta name="robots" content="[^"]*noindex/i.test(html);
  const isDraft = html.includes(">Draft outline<");
  const isCanonicalPage = !["offer-terms/", "thank-you/"].includes(path) && !isDraft;
  assert.equal(html.match(/<link rel="canonical" href="([^"]+)"/i)?.[1], url, file);
  assert.ok(website, file);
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

  const webpage = one("WebPage");
  assert.equal(Boolean(webpage), isCanonicalPage, file);
  if (!isCanonicalPage) assert.ok(noindex, file);
  if (webpage) {
    pageEntities.add(path);
    assert.equal(webpage["@id"], url + "#webpage");
    assert.equal(webpage.url, url);
    assert.equal(webpage.isPartOf["@id"], website["@id"]);
    assert.ok(webpage.about.some(entity => entity["@id"] === organizationId), file);
    assert.equal(webpage.breadcrumb?.["@id"], breadcrumb?.["@id"]);
  }

  const service = one("Service");
  const isServicePage = path.startsWith("services/") && path !== "services/";
  const isLocationPage = path.startsWith("locations/") && path !== "locations/";
  assert.equal(Boolean(service), isServicePage || isLocationPage, file);
  if (service) {
    assert.equal(service.provider["@id"], organizationId);
    assert.equal(service.url, url);
    assert.equal(service.mainEntityOfPage["@id"], webpage["@id"]);
    assert.ok(service.name && service.description && service.serviceType, file);
    if (isLocationPage) {
      locationPages.add(path);
      assert.equal(service["@id"], url + "#location-service");
      assert.ok(webpage.about.some(entity => entity["@id"] === service["@id"]), file);
      assert.equal(service.areaServed["@type"], "Place", file);
      assert.equal(service.areaServed.name, breadcrumb.itemListElement.at(-1).name, file);
      const city = service.areaServed.containedInPlace;
      assert.equal(city["@type"], "City", file);
      assert.equal(city.name, "Bengaluru", file);
      assert.deepEqual(city.containedInPlace, { "@type": "State", name: "Karnataka" }, file);
    } else {
      servicePages.add(path);
      assert.equal(service["@id"], url + "#service");
      area(service);
    }
  }

  // A non-FAQ accordion must not consume the next summary while looking for an answer.
  const faqs = [...html.matchAll(/<details\b[^>]*>\s*<summary[^>]*>((?:(?!<\/summary>)[\s\S])*)<\/summary>\s*<p\b[^>]*>([\s\S]*?)<\/p>/g)]
    .map(([, question, answer]) => [text(question), text(answer)]);
  const faq = one("FAQPage");
  assert.equal(Boolean(faq), faqs.length > 0, file);
  if (faq) {
    assert.equal(faq, webpage);
    assert.equal(faq["@id"], url + "#webpage");
    assert.deepEqual(faq.mainEntity.map(question => [question.name, question.acceptedAnswer.text]), faqs, file);
    assert.ok(faq.mainEntity.every(question => question["@type"] === "Question" && question.acceptedAnswer["@type"] === "Answer"));
  }

  const article = one("BlogPosting");
  assert.ok(!one("Article"), file);
  if (isDraft) assert.match(html, /<meta name="robots" content="noindex/, file);
  const isArticle = path.startsWith("blog/") && path !== "blog/" && !isDraft;
  assert.equal(Boolean(article), isArticle, file);
  if (article) {
    articlePages.add(path);
    assert.equal(article["@id"], url + "#article");
    assert.equal(article.mainEntityOfPage["@id"], webpage["@id"]);
    assert.ok(webpage.about.some(entity => entity["@id"] === article["@id"]), file);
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

  const collectionTypes = {
    "services/": 10,
    "locations/": 8,
    "blog/": 7,
    "portfolio/": 5,
  };
  const expectedItems = collectionTypes[path];
  const collectionPage = [webpage?.["@type"]].flat().includes("CollectionPage");
  assert.equal(collectionPage, expectedItems !== undefined, file);
  const itemList = one("ItemList");
  assert.equal(Boolean(itemList), expectedItems !== undefined, file);
  if (itemList) {
    assert.equal(itemList["@id"], url + "#itemlist");
    assert.equal(itemList.numberOfItems, expectedItems);
    assert.equal(itemList.itemListElement.length, expectedItems);
    assert.ok(itemList.itemListElement.every((item, index) =>
      item["@type"] === "ListItem" && item.position === index + 1 && item.item?.["@id"],
    ), file);
    assert.equal(webpage.mainEntity["@id"], itemList["@id"]);
    listItemReferences.push(...itemList.itemListElement.map(item => item.item["@id"]));
  }

  const work = one("CreativeWork");
  const isPortfolioDetail = path.startsWith("portfolio/") && path !== "portfolio/";
  assert.equal(Boolean(work), isPortfolioDetail, file);
  if (work) {
    portfolioPages.add(path);
    assert.equal(work["@id"], url + "#creativework");
    assert.equal(work.mainEntityOfPage["@id"], webpage["@id"]);
    assert.equal(webpage.mainEntity["@id"], work["@id"]);
    assert.equal(work.creator["@id"], organizationId);
  }

  const expectedPageType = {
    "about/": "AboutPage",
    "contact/": "ContactPage",
  }[path];
  if (expectedPageType) assert.ok([webpage["@type"]].flat().includes(expectedPageType), file);
}

assert.equal(servicePages.size, 10);
assert.equal(locationPages.size, 8);
assert.equal(articlePages.size, 7);
assert.equal(portfolioPages.size, 5);
assert.equal(pageEntities.size, 41);
assert.ok(listItemReferences.every(id => definedIds.has(id)), "Every ItemList item must reference a defined page entity");
assert.ok(!entities.has("AggregateRating"));
console.log(`JSON-LD verified across ${pageEntities.size} canonical pages (${servicePages.size} services, ${locationPages.size} locations, ${articlePages.size} articles, ${portfolioPages.size} case studies).`);
