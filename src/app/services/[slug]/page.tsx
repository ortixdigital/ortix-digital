import { faqSchema, serviceSchema } from "@/lib/schema";
import { blogPosts, seoAuditPost } from "@/data/blog";
import { serviceArt } from "@/data/service-art";
import { servicePath, serviceUrlSlugs } from "@/data/route-slugs";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { services, type CoreServiceSlug } from "@/data/services";
import { serviceGuides, type ServiceSlug } from "@/data/service-guides";
import { servicesDirectoryPath } from "@/data/navigation";
import { InnerHero } from "@/components/layout/inner-page";
import { JsonLd } from "@/components/JsonLd";
import { RelatedServices } from "@/components/related-services";
import { ServiceFaqAndEnquiry, enquiryId, enquiryTitle } from "./service-faq-and-enquiry";
import { pageMetadata } from "@/lib/seo";
import { SeoSections } from "./seo-sections";
import { GoogleAdsSections } from "./google-ads-sections";
import { GuidedServiceSections } from "./guided-service-sections";
import { ResultsSnapshot } from "./results-snapshot";
import "./service-design.css";

type Props = { params: Promise<{ slug: string }> };

const designs: Record<CoreServiceSlug, {
  description: string;
  eyebrow: string;
}> = {
  seo: {
    description: "We help businesses in Bengaluru make priority pages easier to find through technical SEO, clearer service content, and local search improvements.",
    eyebrow: "Organic Search & Local Visibility",
  },
  "google-ads": {
    description: "Reach people already searching for your services. Plan focused Search campaigns, track completed enquiries, and use lead feedback to improve the next test.",
    eyebrow: "Paid Search & Enquiry Tracking",
  },
  "meta-ads": {
    description: "Reach the right people on Facebook and Instagram. Test creative, choose a clear enquiry path, and use lead feedback to improve campaigns.",
    eyebrow: "Facebook & Instagram Advertising",
  },
  "social-media-marketing": {
    description: "Give people a reason to follow your business. Plan useful posts, create a manageable publishing calendar, and learn from how people respond.",
    eyebrow: "Social Strategy & Content Planning",
  },
  "website-development": {
    description: "Build a responsive, search-friendly website that explains your services and makes it easy for customers to enquire.",
    eyebrow: "Responsive Websites & Enquiry Flows",
  },
  "branding-design": {
    description: "Make your business recognisable across websites, social posts and ads with a visual identity and assets your team can use.",
    eyebrow: "Visual Identity & Digital Creative",
  },
};

function hasCoreDesign(slug: ServiceSlug): slug is CoreServiceSlug {
  return Object.hasOwn(designs, slug);
}

function findService(slug: string) {
  return services.find((service) => serviceUrlSlugs[service.slug] === slug) ?? notFound();
}

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug: serviceUrlSlugs[slug] }));
}

const searchMetadata: Record<string, readonly [title: string, description: string]> = {
  "/services/seo-services-bangalore/": [
    "SEO Services for Bangalore Businesses | ORTIX DIGITAL",
    "Explore SEO services in Bangalore covering technical audits, keyword mapping, on-page updates, local search and reporting. See what’s included in each plan.",
  ],
  "/services/google-ads-management-bangalore/": [
    "Google Ads Management in Bangalore | ORTIX DIGITAL",
    "Plan and manage Google Ads campaigns in Bangalore. Use search terms, budgets, landing pages and conversion tracking to see which clicks become enquiries.",
  ],
  "/services/meta-ads-management-bangalore/": [
    "Meta Ads Agency in Bangalore for Leads | ORTIX DIGITAL",
    "Run Facebook and Instagram ads with Ortix Digital in Bangalore. Compare creative, instant forms and landing pages, then use lead quality to guide campaigns.",
  ],
  "/services/social-media-marketing-bangalore/": [
    "Social Media Marketing in Bangalore | ORTIX DIGITAL",
    "Plan social media content for your Bangalore business. Build a publishing calendar, develop brand-aligned creative and track how audiences respond.",
  ],
  "/services/website-development-bangalore/": [
    "Website Design & Development in Bangalore | ORTIX DIGITAL",
    "Explore responsive website design and development in Bangalore for service businesses and online stores. Compare website types, features and the build process.",
  ],
  "/services/branding-design-services-bangalore/": [
    "Branding & Design Services in Bangalore | ORTIX DIGITAL",
    "Create a consistent visual identity for your Bangalore business. Explore logo design, brand guidelines and creative assets for your website and campaigns.",
  ],
  "/services/email-marketing-bangalore/": [
    "Email Marketing Services in Bangalore | ORTIX DIGITAL",
    "Build email campaigns for opted-in contacts, from newsletters and welcome sequences to follow-ups. Explore campaign planning, segmentation and reporting.",
  ],
  "/services/whatsapp-marketing-bangalore/": [
    "WhatsApp Marketing Services in Bangalore | ORTIX DIGITAL",
    "Plan WhatsApp campaigns for customers who opt in. Use relevant offers, announcements and follow-ups, with a clear way for customers to reply or enquire.",
  ],
  "/services/whatsapp-automation-bangalore/": [
    "WhatsApp Business Automation in Bangalore | ORTIX DIGITAL",
    "Set up WhatsApp workflows that collect enquiry details, route conversations and hand requests to the right team. Explore automation for Bangalore businesses.",
  ],
  "/services/custom-crm-development-bangalore/": [
    "Custom CRM Development in Bangalore | ORTIX DIGITAL",
    "Build a CRM around how your team handles leads, follow-ups and sales. Define pipeline stages, assign enquiries and track the next action in one place.",
  ],
};

export async function generateMetadata({ params }: Props) {
  const service = findService((await params).slug);
  const path = servicePath(service.slug);
  const [title, description] = searchMetadata[path];
  return pageMetadata(title, description, path, false, {
    src: `/brand/signal/${service.slug}.webp`,
    ...serviceArt[service.slug],
  });
}

export default async function ServicePage({ params }: Props) {
  const service = findService((await params).slug);
  const { slug } = service;
  const guide = serviceGuides[slug];
  const matchingArticles = blogPosts.filter(post => post.service === slug || post.relatedServices.some(id => id === slug));
  const relatedArticles = blogPosts.filter(post => guide.related.some(id => id === post.service));
  const articles = (matchingArticles.length ? matchingArticles : relatedArticles.length ? relatedArticles : [seoAuditPost]).slice(0, 3);
  const core = hasCoreDesign(slug);
  const design = core ? designs[slug] : undefined;

  return <div className="service-landing">
    <InnerHero
      title={service.headline}
      description={design?.description ?? guide.description.replace(/\bBangalore\b/g, "Bengaluru")}
      parents={[{ label: "Services", href: servicesDirectoryPath }]}
      current={{ label: service.title, href: servicePath(service.slug) }}
      eyebrow={design?.eyebrow}
      visual={
        <Image
          className="service-hero-art"
          src={`/brand/signal/${slug}.webp`}
          alt={serviceArt[slug].alt}
          title={service.title}
          width={serviceArt[slug].width}
          height={serviceArt[slug].height}
          sizes="(max-width: 767px) min(calc(100vw - 40px), 550px), min(calc(47vw - 20px), 550px)"
          preload
        />
      }
    >
      <div className="actions">
        <Link className="button" data-cta="consultation" href={`#${enquiryId(slug)}`}>{enquiryTitle[slug]}</Link>
        <a className="button outline" href={`#${service.slug}-deliverables`}>{slug === "website-development" ? "Explore Website Services" : slug === "branding-design" ? "Explore Branding Services" : "See What’s Included"}</a>
      </div>
      <p className="service-consultation-note">During the free consultation, we’ll discuss your goals, what you’ve tried, and the next step that fits your budget.</p>
    </InnerHero>
    {core ? <>
      {slug === "seo" ? <SeoSections /> : slug === "google-ads" ? <GoogleAdsSections /> : (
        <GuidedServiceSections slug={slug} />
      )}
    </> : (
      <>
        <section className="section paper" id={`${slug}-deliverables`}>
          <div className="shell">
            {guide.sections.map(({ title, copy, topics }) => <div key={title}>
              <div className="service-heading"><h2>{title}</h2><p className="copy">{copy}</p></div>
              <div className="service-card-grid">
                {topics?.map(([heading, detail]) => <article className="service-detail-card" key={heading}>
                  <h3>{heading}</h3><p className="copy">{detail}</p>
                </article>)}
              </div>
            </div>)}
          </div>
        </section>
      </>
    )}
    <ServiceFaqAndEnquiry slug={slug} title={service.title} />
    <ResultsSnapshot service={slug} />
    <RelatedServices serviceIds={guide.related} />
    <section className="section service-guide-showcase" aria-labelledby="service-guides-title">
      <div className="shell">
        <h2 id="service-guides-title">Related guides</h2>
        <div className="service-guide-grid">
          {articles.map(({ path, title, description, cover, coverAlt, coverWidth, coverHeight }) => <article key={path} className="service-guide-card">
            <Image src={cover} alt={coverAlt} title={title} width={coverWidth} height={coverHeight} sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1320px) calc(33vw - 28px), 410px" />
            <div className="service-guide-card-copy">
              <h3><Link href={path}>{title}</Link></h3>
              <p className="copy">{description}</p>
              <span className="service-guide-action" aria-hidden="true">Read guide <ArrowRight size={17} /></span>
            </div>
          </article>)}
        </div>
      </div>
    </section>
    <JsonLd data={serviceSchema(servicePath(slug), service.title, guide.description)} />
    <JsonLd data={faqSchema(servicePath(slug), guide.faq)} />
  </div>;
}
