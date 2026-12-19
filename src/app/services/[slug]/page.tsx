import { schemaEntityRef, serviceSchema, webPageSchema } from "@/lib/schema";
import { serviceArt } from "@/data/service-art";
import { servicePath, serviceUrlSlugs } from "@/data/route-slugs";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services, type CoreServiceSlug } from "@/data/services";
import { serviceGuides, type ServiceSlug } from "@/data/service-guides";
import { servicesDirectoryPath } from "@/data/navigation";
import { InnerHero } from "@/components/layout/inner-page";
import { JsonLd } from "@/components/JsonLd";
import { RelatedServices } from "@/components/related-services";
import { ServiceFaqAndEnquiry, consultationLabel, enquiryId, enquiryTitle } from "./service-faq-and-enquiry";
import { pageMetadata } from "@/lib/seo";
import { SeoSections } from "./seo-sections";
import { GoogleAdsSections } from "./google-ads-sections";
import { CommunicationSections } from "./communication-sections";
import { CustomCrmSections } from "./custom-crm-sections";
import { GuidedServiceSections } from "./guided-service-sections";
import { ResultsSnapshot } from "./results-snapshot";
import "./service-design.css";

type Props = { params: Promise<{ slug: string }> };

const designs: Record<CoreServiceSlug, {
  description: string;
  eyebrow: string;
}> = {
  seo: {
    description: "We help Bengaluru businesses improve how their service pages appear in Google Search and Maps. We review technical issues, map keywords to the right pages, and recommend changes based on what customers search for.",
    eyebrow: "Technical, On-Page & Local SEO",
  },
  "google-ads": {
    description: "See which searches drive enquiries and where your ad budget goes.",
    eyebrow: "Paid Search & Conversion Tracking",
  },
  "meta-ads": {
    description: "Test ad creative and compare enquiries from instant forms, landing pages and WhatsApp to see which route brings people your team can follow up with.",
    eyebrow: "Facebook & Instagram Advertising",
  },
  "social-media-marketing": {
    description: "We plan and create posts, publish on the channels you use, and review what earns replies, saves and enquiries.",
    eyebrow: "Social Strategy & Content Planning",
  },
  "website-development": {
    description: "We design and build mobile-friendly business websites, landing pages and online stores, with clear navigation and a straightforward path to enquire or buy.",
    eyebrow: "Responsive Websites & Enquiry Flows",
  },
  "branding-design": {
    description: "We design logos, brand guidelines and reusable graphics for your website, social posts and campaigns, so your team can create new materials that look consistent.",
    eyebrow: "Visual Identity & Digital Creative",
  },
};

const editorialHeroArt = {
  seo: { src: "/brand/seo-audit-hero.webp", alt: "Illustration of an analyst reviewing an SEO page audit and a keyword-to-page map", width: 1200, height: 800 },
  "google-ads": { src: "/brand/google-ads-search-hero.webp", alt: "Laptop showing an illustrative paid search campaign dashboard", width: 1200, height: 800 },
  "meta-ads": { src: "/brand/meta-ads-social-hero.webp", alt: "Two phones showing illustrative feed and story ads for the same interior design campaign", width: 1200, height: 800 },
  "social-media-marketing": { src: "/brand/social-media-planning-hero.webp", alt: "Phone displaying a social media carousel next to a publishing calendar", width: 1200, height: 800 },
  "email-marketing": { src: "/brand/email-marketing-newsletter-hero.webp", alt: "Laptop and phone showing desktop and mobile layouts of an email newsletter", width: 1200, height: 800 },
  "whatsapp-marketing": { src: "/brand/whatsapp-marketing-campaign-hero.webp", alt: "Phone showing an illustrative WhatsApp campaign offer and a customer reply", width: 1200, height: 800 },
  "website-development": { src: "/brand/website-development-responsive-hero.webp", alt: "Laptop and phone showing desktop and mobile layouts of the same website", width: 1200, height: 800 },
  "branding-design": { src: "/brand/branding-design-identity-hero.webp", alt: "Illustrative brand guide, colour swatches, printed materials and a matching digital design", width: 1200, height: 800 },
  "whatsapp-automation": { src: "/brand/whatsapp-automation-handoff-hero.webp", alt: "Phone showing an illustrative automated chat reply and a handover to a team member", width: 1200, height: 800 },
  "custom-crm": { src: "/brand/custom-crm-pipeline-hero.webp", alt: "Laptop showing an illustrative CRM pipeline with lead stages, assigned owners and follow-up tasks", width: 1200, height: 800 },
} satisfies Record<ServiceSlug, { src: string; alt: string; width: number; height: number }>;

const editorialHeroSupport = {
  seo: "Find out what’s limiting your search visibility and which fixes to prioritise.",
  "google-ads": "Reach people already searching for your services.",
  "meta-ads": "Reach new customers on Facebook and Instagram.",
  "social-media-marketing": "Give customers a clear picture of what you do before they get in touch.",
  "email-marketing": "Stay in touch with people who’ve opted in to hear from you.",
  "whatsapp-marketing": "Send offers, launch announcements and service updates to customers who’ve opted in.",
  "website-development": "Make it easy for customers to understand what you offer and take the next step.",
  "branding-design": "Make your business easy to recognise wherever customers see it.",
  "whatsapp-automation": "Give customers a clear next step when they message you.",
  "custom-crm": "Know who owns each enquiry and what needs to happen next.",
} satisfies Record<keyof typeof editorialHeroArt, string>;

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
    "SEO Services for Bangalore Businesses | Ortix Digital",
    "Explore SEO services in Bangalore covering technical audits, keyword mapping, on-page updates, local search and reporting. See what’s included in each plan.",
  ],
  "/services/google-ads-management-bangalore/": [
    "Google Ads Management in Bangalore | Ortix Digital",
    "Plan and manage Google Ads campaigns in Bangalore. Use search terms, budgets, landing pages and conversion tracking to see which clicks become enquiries.",
  ],
  "/services/meta-ads-management-bangalore/": [
    "Meta Ads Agency in Bangalore for Leads | Ortix Digital",
    "Run Facebook and Instagram ads with Ortix Digital in Bangalore. Compare creative, instant forms and landing pages, then use lead quality to guide campaigns.",
  ],
  "/services/social-media-marketing-bangalore/": [
    "Social Media Marketing in Bangalore | Ortix Digital",
    "Plan social media content for your Bangalore business. Build a publishing calendar, develop brand-aligned creative and track how audiences respond.",
  ],
  "/services/website-development-bangalore/": [
    "Website Design & Development in Bangalore | Ortix Digital",
    "Explore responsive website design and development in Bangalore for service businesses and online stores. Compare website types, features and the build process.",
  ],
  "/services/branding-design-services-bangalore/": [
    "Branding & Design Services in Bangalore | Ortix Digital",
    "Create a consistent visual identity for your Bangalore business. Explore logo design, brand guidelines and creative assets for your website and campaigns.",
  ],
  "/services/email-marketing-bangalore/": [
    "Email Marketing Services in Bangalore | Ortix Digital",
    "Build email campaigns for opted-in contacts, from newsletters and welcome sequences to follow-ups. Explore campaign planning, segmentation and reporting.",
  ],
  "/services/whatsapp-marketing-bangalore/": [
    "WhatsApp Marketing Services in Bangalore | Ortix Digital",
    "Plan WhatsApp marketing in Bangalore for opted-in customers. Write offers and updates, schedule sends and track replies, redemptions and orders.",
  ],
  "/services/whatsapp-automation-bangalore/": [
    "WhatsApp Business Automation in Bangalore | Ortix Digital",
    "Set up WhatsApp workflows that collect enquiry details, route conversations and hand requests to the right team. Explore automation for Bangalore businesses.",
  ],
  "/services/custom-crm-development-bangalore/": [
    "Custom CRM Development in Bangalore | Ortix Digital",
    "Build a CRM around how your team handles leads, follow-ups and sales. Define pipeline stages, assign enquiries and track the next action in one place.",
  ],
};

export async function generateMetadata({ params }: Props) {
  const service = findService((await params).slug);
  const path = servicePath(service.slug);
  const [title, description] = searchMetadata[path];
  if (
    service.slug === "social-media-marketing"
    || service.slug === "email-marketing"
    || service.slug === "whatsapp-marketing"
    || service.slug === "website-development"
    || service.slug === "branding-design"
    || service.slug === "whatsapp-automation"
    || service.slug === "custom-crm"
  ) {
    return pageMetadata(title, description, path, false, editorialHeroArt[service.slug]);
  }
  return pageMetadata(title, description, path, false, {
    src: `/brand/signal/${service.slug}.webp`,
    ...serviceArt[service.slug],
  });
}

export default async function ServicePage({ params }: Props) {
  const service = findService((await params).slug);
  const { slug } = service;
  const isEmailMarketing = slug === "email-marketing";
  const isWhatsAppMarketing = slug === "whatsapp-marketing";
  const isWhatsAppAutomation = slug === "whatsapp-automation";
  const isCustomCrm = slug === "custom-crm";
  const isWebsiteDevelopment = slug === "website-development";
  const isBranding = slug === "branding-design";
  const guide = serviceGuides[slug];
  const path = servicePath(slug);
  const core = hasCoreDesign(slug);
  const design = core ? designs[slug] : undefined;
  const description = isEmailMarketing
    ? "We plan newsletters, welcome sequences and follow-up emails, then review clicks and replies to decide what to send next."
    : isWhatsAppMarketing
    ? "We help you choose who receives each campaign, write the message and track replies so you can plan the next send."
    : isWhatsAppAutomation
    ? "We set up WhatsApp workflows to answer common questions, collect enquiry details and pass conversations to your team when a person needs to take over."
    : isCustomCrm
    ? "We build a CRM around how your team receives leads, assigns follow-ups and tracks deals from first contact to close."
    : design?.description ?? guide.description.replace(/\bBangalore\b/g, "Bengaluru");
  const heroArt = editorialHeroArt[slug];

  return <div className="service-landing service-landing-editorial">
    <InnerHero
      title={isWebsiteDevelopment ? <>Website Design &amp; Development in <em>Bangalore</em></> : isBranding ? <>Branding &amp; Design Services in <em>Bangalore</em></> : isWhatsAppAutomation ? <>WhatsApp Business Automation in <em>Bangalore</em></> : <>{service.headline.slice(0, -"Bangalore".length)}<em>Bangalore</em></>}
      description={<><strong className="service-hero-support">{editorialHeroSupport[slug]}</strong>{description}</>}
      parents={[{ label: "Services", href: servicesDirectoryPath }]}
      current={{ label: service.title, href: path }}
      eyebrow={isEmailMarketing ? "Email Campaigns & Automation" : isWhatsAppMarketing ? "Opt-in WhatsApp Campaigns" : isWhatsAppAutomation ? "Automated Replies & Team Handover" : isCustomCrm ? "Lead Tracking & Follow-up" : design?.eyebrow}
      visual={
        <Image
          className="service-hero-art"
          src={heroArt.src}
          alt={heroArt.alt}
          width={heroArt.width}
          height={heroArt.height}
          title={service.title}
          sizes="(max-width: 767px) min(calc(100vw - 40px), 550px), min(calc(47vw - 20px), 550px)"
          preload
        />
      }
    >
      <div className="actions">
        <Link className="button" data-cta="consultation" href={`#${enquiryId(slug)}`}>{consultationLabel[slug] ?? enquiryTitle[slug]}</Link>
        <a className="button outline" href={`#${service.slug}-deliverables`}>{slug === "website-development" ? "Explore Website Services" : slug === "branding-design" ? "Explore Branding Services" : "See What’s Included"}</a>
      </div>
    </InnerHero>
    {core ? <>
      {slug === "seo" ? <SeoSections /> : slug === "google-ads" ? <GoogleAdsSections /> : (
        <GuidedServiceSections slug={slug} />
      )}
    </> : isEmailMarketing || isWhatsAppMarketing || isWhatsAppAutomation ? <CommunicationSections slug={slug} /> : <CustomCrmSections />}
    <ServiceFaqAndEnquiry slug={slug} title={service.title} />
    <ResultsSnapshot service={slug} />
    <RelatedServices serviceIds={guide.related} campaign={slug} />
    <JsonLd data={webPageSchema(path, service.title, description, {
      about: [schemaEntityRef(path, "service")],
      questions: guide.faq,
    })} />
    <JsonLd data={serviceSchema(path, service.title, guide.description)} />
  </div>;
}
