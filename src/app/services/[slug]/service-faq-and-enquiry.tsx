import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { ContactForm } from "@/components/forms/contact-form";
import { serviceGuides, type ServiceSlug } from "@/data/service-guides";
import { ServiceReport } from "./service-report";

export const enquiryTitle: Record<ServiceSlug, string> = {
  seo: "Discuss Your SEO Goals",
  "google-ads": "Discuss Your Google Ads Goals",
  "meta-ads": "Discuss Your Meta Ads Goals",
  "social-media-marketing": "Plan Your Social Media Content",
  "website-development": "Discuss Your Website Project",
  "branding-design": "Discuss Your Branding Project",
  "email-marketing": "Discuss Your Email Campaign",
  "whatsapp-marketing": "Discuss Your WhatsApp Campaign",
  "whatsapp-automation": "Plan Your WhatsApp Workflow",
  "custom-crm": "Discuss Your Custom CRM",
};

const enquiryPrompt: Record<ServiceSlug, string> = {
  seo: "Tell us which services you want customers to find. If you have a website, include the link in Project Details. We’ll discuss what’s getting in the way and what to check first.",
  "google-ads": "In Project Details, tell us which service you want to advertise, which areas you serve and whether you already run Google Ads. If you have a budget in mind, include it so we can discuss what to test first.",
  "meta-ads": "In Project Details, tell us what you want to promote, what photos or videos you have, and how you’d like customers to enquire.",
  "social-media-marketing": "Share the profiles you want help with, the content you can supply and who will review posts before publishing.",
  "website-development": "Tell us whether you need a new website, online store, landing page or redesign. If you already have a site, include its URL and what you want to improve.",
  "branding-design": "Tell us what you need designed and where it will appear. If you have a logo or brand guidelines, share a link and tell us which elements you want to keep.",
  "email-marketing": "Tell us what you want to send, who has signed up to hear from you and which email platform you use, if any.",
  "whatsapp-marketing": "Tell us who has opted in, what you want to announce and which replies or actions your team wants to track.",
  "whatsapp-automation": "Describe a conversation your team handles repeatedly, the details it needs and when a person should take over.",
  "custom-crm": "Tell us how leads arrive today, who handles them and which handoff or follow-up your team needs to improve first.",
};

export function enquiryId(slug: ServiceSlug) {
  switch (slug) {
    case "website-development": return "website-enquiry";
    case "branding-design": return "branding-enquiry";
    case "email-marketing": return "email-enquiry";
    default: return `${slug}-enquiry`;
  }
}

const formLocations: Partial<Record<ServiceSlug, string>> = {
  "website-development": "website_service_page",
  "branding-design": "branding_service_page",
  "email-marketing": "email_marketing_service_page",
};

export const consultationLabel: Partial<Record<ServiceSlug, string>> = {
  seo: "Request a Free SEO Consultation",
  "google-ads": "Request a Free Google Ads Consultation",
  "meta-ads": "Request a Free Meta Ads Consultation",
};

export function ServiceFaqAndEnquiry({ slug, title }: { slug: ServiceSlug; title: string }) {
  const faqId = `${slug}-faq`;
  const formId = enquiryId(slug);
  const isSeo = slug === "seo";
  const isGoogleAds = slug === "google-ads";
  const isMetaAds = slug === "meta-ads";
  const name = isSeo ? "SEO" : title;
  const faqTopic = isSeo ? "SEO services" : isGoogleAds ? "Google Ads" : isMetaAds ? "Meta Ads" : undefined;

  return <>
    {!isGoogleAds && !isMetaAds && <ServiceReport slug={slug} serviceName={name} />}
    <section className={faqTopic ? "section paper service-faq-editorial" : "section paper"} id={faqId} aria-labelledby={`${faqId}-title`}>
      <div className="shell service-split">
        <h2 id={`${faqId}-title`}>{faqTopic ? <>Questions about <em>{faqTopic} in Bangalore?</em></> : `${name} FAQs`}</h2>
        <div className="faq-list">
          {serviceGuides[slug].faq.map(([question, answer], index) => <details key={question} name={faqId}>
            <summary><h3>{question}<ChevronDown size={18} aria-hidden="true" /></h3></summary>
            <p className="copy">{answer}</p>
            {isSeo && index === 0 && <Link className="seo-faq-pricing" href="/pricing/">See Ortix Digital pricing plans</Link>}
          </details>)}
        </div>
      </div>
    </section>
    <section className={faqTopic ? "section service-consultation-editorial" : "section cta dark service-consultation"} id={formId} aria-labelledby={`${formId}-title`}>
      <div className="shell service-split">
        <div className={faqTopic ? "service-consultation-editorial-intro" : undefined}>
          <h2 id={`${formId}-title`}>{isSeo ? <>Let’s discuss your <em>SEO goals.</em></> : isGoogleAds || isMetaAds ? <>Discuss your <em>{faqTopic} goals.</em></> : enquiryTitle[slug]}</h2>
          <p className="copy mt-4">{enquiryPrompt[slug]}</p>
        </div>
        <ContactForm defaultService={slug} location={formLocations[slug] ?? `${slug.replaceAll("-", "_")}_service_page`} submitLabel={consultationLabel[slug]} />
      </div>
    </section>
  </>;
}
