import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve, sep } from "node:path";
import htmlParser from "next/dist/compiled/node-html-parser/index.js";

const { parse } = htmlParser;
const origin = "https://www.ortixdigital.com";
const app = ".next/server/app";
const publicDir = resolve("public");
const errors = new Set();
const pages = new Map();
const redirects = new Map();
const resources = new Set(["/_next/image"]);
const titles = new Map();
const descriptions = new Map();

function report(path, issue) {
  errors.add(`${path} — ${issue}`);
}

function route(path) {
  return path === "/" ? path : path.replace(/\/+$/, "");
}

function readJson(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

function checkUnique(page, kind, elements, readValue, seen) {
  const value = elements[0] && readValue(elements[0])?.replace(/\s+/g, " ").trim();
  if (!value) report(page, `missing ${kind}`);
  if (elements.length > 1) report(page, `multiple ${kind} tags`);
  if (!value) return;
  const [min, max] = kind === "title" ? [50, 60] : [140, 160];
  if (value.length < min || value.length > max) report(page, `${kind} is ${value.length} characters (expected ${min}–${max})`);
  const normalized = value.toLowerCase();
  if (seen.has(normalized)) report(page, `duplicate ${kind} shared with ${seen.get(normalized)}: ${value}`);
  else seen.set(normalized, page);
}

if (!existsSync(join(app, "index.html")) || !existsSync(join(app, "sitemap.xml.body"))) {
  console.error("Build the site with npm run build before running the SEO check.");
  process.exit(1);
}

for (const item of readJson(".next/routes-manifest.json").redirects) {
  if (!item.internal && !item.has?.length && !item.missing?.length && !item.source.includes(":")) {
    redirects.set(route(item.source), item.destination);
  }
}

for (const file of readdirSync(app, { recursive: true })) {
  const path = "/" + file.replaceAll("\\", "/");
  if (/^\/(?:_|404\.|500\.)/.test(path)) continue;
  if (path.endsWith(".body")) resources.add(route(path.slice(0, -5)));
  if (!path.endsWith(".html")) continue;
  const pathname = path === "/index.html" ? "/" : path.slice(0, -5) + "/";
  const metadataPath = join(app, file.replace(/\.html$/, ".meta"));
  const metadata = existsSync(metadataPath) ? readJson(metadataPath) : {};
  const { status = 200, headers = {} } = metadata;
  const page = route(pathname);
  if (status >= 300 && status < 400 && headers.location) {
    redirects.set(page, headers.location);
    continue;
  }
  if (status !== 200) continue;
  const doc = parse(readFileSync(join(app, file), "utf8"));
  const canonical = doc.querySelectorAll("link[rel=canonical]");
  const expected = origin + pathname;
  if (!canonical[0]?.getAttribute("href")?.trim()) report(page, "missing canonical");
  else if (canonical[0].getAttribute("href") !== expected) report(page, `expected self-canonical ${expected}`);
  if (canonical.length > 1) report(page, "multiple canonical tags");
  checkUnique(page, "title", doc.querySelectorAll("title"), tag => tag.text, titles);
  checkUnique(page, "description", doc.querySelectorAll("meta[name=description]"), tag => tag.getAttribute("content"), descriptions);
  const headings = doc.querySelectorAll("h1").length;
  if (headings !== 1) report(page, `expected one H1, found ${headings}`);
  for (const image of doc.querySelectorAll("img")) {
    if (!image.hasAttribute("alt")) report(page, `image missing alt: ${image.getAttribute("src") ?? "(no src)"}`);
  }
  const robots = doc.querySelectorAll("meta").filter(tag => /^(robots|googlebot)$/i.test(tag.getAttribute("name") ?? ""));
  const noindex = [headers["x-robots-tag"], ...robots.map(tag => tag.getAttribute("content"))]
    .some(value => /\b(noindex|none)\b/i.test(value ?? ""));
  const draft = doc.querySelectorAll(".kicker").some(tag => tag.text.trim() === "Draft outline");
  if (draft && !noindex) report(page, "draft is missing noindex");
  const anchors = new Set(doc.querySelectorAll("[id]").map(element => element.getAttribute("id")));
  for (const anchor of doc.querySelectorAll("a[name]")) anchors.add(anchor.getAttribute("name"));
  pages.set(page, { doc, anchors, noindex, draft, expected });
}

function publicFile(path) {
  const file = resolve(publicDir, "." + path);
  return file.startsWith(publicDir + sep) && existsSync(file) && statSync(file).isFile();
}

function brokenLink(href, base, visited = new Set()) {
  let url, target, fragment;
  try {
    url = new URL(href, base);
    if (!["www.ortixdigital.com", "ortixdigital.com"].includes(url.hostname) || !/^https?:$/.test(url.protocol)) return;
    target = route(decodeURIComponent(url.pathname));
    fragment = decodeURIComponent(url.hash.slice(1).split(":~:text=")[0]);
  } catch {
    return "invalid URL encoding";
  }
  if (visited.has(target)) return "redirect loop";
  const redirect = redirects.get(target);
  if (redirect) {
    visited.add(target);
    const destination = new URL(redirect, url);
    if (!destination.hash) destination.hash = url.hash;
    return brokenLink(destination.href, base, visited);
  }
  const page = pages.get(target);
  if (page) return fragment && !page.anchors.has(fragment) ? "missing fragment target" : undefined;
  if (!resources.has(target) && !publicFile(target)) return "route or file does not exist";
}

let linkCount = 0;
for (const [page, { doc, expected }] of pages) {
  for (const link of doc.querySelectorAll("a[href], area[href]")) {
    const href = link.getAttribute("href");
    const issue = brokenLink(href, expected);
    if (issue) report(page, `broken link ${href} (${issue})`);
    try {
      const url = new URL(href, expected);
      if (/^https?:$/.test(url.protocol) && ["www.ortixdigital.com", "ortixdigital.com"].includes(url.hostname)) linkCount++;
    } catch {}
  }
}

const sitemap = parse(readFileSync(join(app, "sitemap.xml.body"), "utf8"));
const listed = new Set();
if (!sitemap.querySelector("urlset")) report("/sitemap.xml", "missing urlset");
for (const loc of sitemap.querySelectorAll("url")) {
  const href = loc.querySelector("loc")?.text.trim();
  if (!href || !URL.canParse(href)) {
    report("/sitemap.xml", `invalid sitemap URL: ${href ?? "(missing loc)"}`);
    continue;
  }
  if (listed.has(href)) report("/sitemap.xml", `duplicate sitemap URL: ${href}`);
  listed.add(href);
  const url = new URL(href);
  const page = pages.get(route(url.pathname));
  if (!page || page.expected !== href) report("/sitemap.xml", `noncanonical or missing page: ${href}`);
  if (page?.noindex || page?.draft) report("/sitemap.xml", `noindex or draft page is listed: ${href}`);
}
for (const { expected, noindex, draft } of pages.values()) {
  if (!noindex && !draft && !listed.has(expected)) report("/sitemap.xml", `indexable page missing: ${expected}`);
}

if (errors.size) {
  for (const error of errors) console.error(error);
  process.exitCode = 1;
}
console.log(`SEO check: ${pages.size} pages, ${listed.size} sitemap URLs, ${linkCount} internal links, ${errors.size} issues.`);
