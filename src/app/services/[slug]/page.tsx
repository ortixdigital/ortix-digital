import { faqSchema, serviceSchema } from "@/lib/schema";
import { blogPosts, seoAuditPost } from "@/data/blog";
import { serviceArt } from "@/data/service-art";
import { servicePath, serviceUrlSlugs } from "@/data/route-slugs";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { services, type CoreServiceSlug } from "@/data/services";
import { serviceGuides, type ServiceSlug } from "@/data/service-guides";
import { servicesSection } from "@/data/navigation";
import { InnerHero } from "@/components/layout/inner-page";
import { JsonLd } from "@/components/JsonLd";
import { RelatedServices } from "@/components/related-services";
import { pageMetadata } from "@/lib/seo";
import { SeoSections } from "./seo-sections";
import { GoogleAdsSections } from "./google-ads-sections";
import { GuidedServiceSections } from "./guided-service-sections";
import { ServiceReport } from "./service-report";
import { ResultsSnapshot } from "./results-snapshot";
import "./service-design.css";

type Props = { params: Promise<{ slug: string }> };

const designs: Record<CoreServiceSlug, {
  description: string;
  eyebrow: string;
  cta: string;
}> = {
  seo: {
    description: "We help businesses in Bengaluru make priority pages easier to find through technical SEO, clearer service content, and local search improvements.",
    eyebrow: "Organic Search & Local Visibility",
    cta: "Discuss Your SEO Goals",
  },
  "google-ads": {
    description: "Reach people already searching for your services. Plan focused Search campaigns, track completed enquiries, and use lead feedback to improve the next test.",
    eyebrow: "Paid Search & Enquiry Tracking",
    cta: "Discuss Your Google Ads Goals",
  },
  "meta-ads": {
    description: "Reach the right people on Facebook and Instagram. Test creative, choose a clear enquiry path, and use lead feedback to improve campaigns.",
    eyebrow: "Facebook & Instagram Advertising",
    cta: "Discuss Your Meta Ads Goals",
  },
  "social-media-marketing": {
    description: "Give people a reason to follow your business. Plan useful posts, create a manageable publishing calendar, and learn from how people respond.",
    eyebrow: "Social Strategy & Content Planning",
    cta: "Plan Your Social Media Content",
  },
  "website-development": {
    description: "Build a responsive, search-friendly website that explains your services and makes it easy for customers to enquire.",
    eyebrow: "Responsive Websites & Enquiry Flows",
    cta: "Discuss Your Website Project",
  },
  "branding-design": {
    description: "Make your business recognisable across websites, social posts and ads with a visual identity and assets your team can use.",
    eyebrow: "Visual Identity & Digital Creative",
    cta: "Discuss Your Branding Project",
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

export async function generateMetadata({ params }: Props) {
  const service = findService((await params).slug);
  const titles: Partial<Record<typeof service.slug, string>> = {
    seo: "SEO Services for Bangalore Businesses | ORTIX DIGITAL",
    "meta-ads": "Meta Ads Campaign Management in Bangalore | ORTIX DIGITAL",
    "website-development": "Website Development for Bangalore Firms | ORTIX DIGITAL",
  };
  return pageMetadata(titles[service.slug] ?? `${service.headline} | ORTIX DIGITAL`, serviceGuides[service.slug].description, servicePath(service.slug));
}

export default async function ServicePage({ params }: Props) {
  const service = findService((await params).slug);
  const { slug } = service;
  const guide = serviceGuides[slug];
  const matchingArticles = blogPosts.filter(post => post.service === slug || post.relatedServices.some(id => id === slug));
  const articles = matchingArticles.length ? matchingArticles : [seoAuditPost];
  const core = hasCoreDesign(slug);
  const design = core ? designs[slug] : undefined;

  return <div className="service-landing">
    <InnerHero
      title={service.headline}
      description={design?.description ?? guide.description.replace(/\bBangalore\b/g, "Bengaluru")}
      parents={[{ label: "Services", href: servicesSection }]}
      current={{ label: service.title, href: servicePath(service.slug) }}
      eyebrow={design?.eyebrow}
      visual={
        <Image
          className="service-hero-art"
          src={`/brand/signal/${slug}.webp`}
          alt={serviceArt[slug].alt}
          width={serviceArt[slug].width}
          height={serviceArt[slug].height}
          sizes="(max-width: 767px) min(calc(100vw - 40px), 550px), min(calc(47vw - 20px), 550px)"
          preload
        />
      }
    >
      <div className="actions">
        <Link className="button" data-cta="consultation" href="/contact/">{design?.cta ?? "Discuss Your Project"}</Link>
        <a className="button outline" href={`#${service.slug}-deliverables`}>See What’s Included</a>
      </div>
      <p className="service-consultation-note">During the free consultation, we’ll discuss your goals, what you’ve tried, and the next step that fits your budget.</p>
    </InnerHero>
    {core ? <>
      <ServiceReport slug={slug} serviceName={slug === "seo" ? "SEO" : service.title} />
      {slug === "seo" ? <SeoSections /> : slug === "google-ads" ? <GoogleAdsSections /> : (
        <GuidedServiceSections slug={slug} title={service.title} />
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
        <section className="section">
          <div className="shell service-split">
            <h2>{service.title} FAQs</h2>
            <div className="faq-list">
              {guide.faq.map(([question, answer]) => <details key={question}>
                <summary><h3>{question}<ChevronDown size={18} aria-hidden="true" /></h3></summary>
                <p className="copy">{answer}</p>
              </details>)}
            </div>
          </div>
        </section>
      </>
    )}
    <ResultsSnapshot service={slug} />
    <RelatedServices serviceIds={guide.related} />
    <section className="section" aria-labelledby="service-guides-title">
      <div className="shell">
        <h2 id="service-guides-title">Related guides</h2>
        <ul className="mt-4 space-y-3">
          {articles.map(({ path, title }) => <li key={path}><Link className="underline" href={path}>{title}</Link></li>)}
        </ul>
      </div>
    </section>
    <JsonLd data={serviceSchema(servicePath(slug), service.title, guide.description)} />
    <JsonLd data={faqSchema(servicePath(slug), guide.faq)} />
  </div>;
}
