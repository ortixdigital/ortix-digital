import { ChevronDown } from "lucide-react";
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
  seo: "Share your website, the services you want customers to find and the areas you serve. Mention any recent redesign or change in search traffic.",
  "google-ads": "Tell us which service and locations you want to advertise, your proposed ad budget and how your team handles enquiries.",
  "meta-ads": "Tell us what you want to promote, what images or video you already have, and where customers should go after seeing the ad.",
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

export function ServiceFaqAndEnquiry({ slug, title }: { slug: ServiceSlug; title: string }) {
  const faqId = `${slug}-faq`;
  const formId = enquiryId(slug);
  const name = slug === "seo" ? "SEO" : title;

  return <>
    <ServiceReport slug={slug} serviceName={name} />
    <section className="section paper" id={faqId} aria-labelledby={`${faqId}-title`}>
      <div className="shell service-split">
        <h2 id={`${faqId}-title`}>{name} FAQs</h2>
        <div className="faq-list">
          {serviceGuides[slug].faq.map(([question, answer]) => <details key={question} name={faqId}>
            <summary><h3>{question}<ChevronDown size={18} aria-hidden="true" /></h3></summary>
            <p className="copy">{answer}</p>
          </details>)}
        </div>
      </div>
    </section>
    <section className="section cta dark service-consultation" id={formId} aria-labelledby={`${formId}-title`}>
      <div className="shell service-split">
        <div>
          <h2 id={`${formId}-title`}>{enquiryTitle[slug]}</h2>
          <p className="copy mt-4">{enquiryPrompt[slug]}</p>
        </div>
        <ContactForm defaultService={slug} location={formLocations[slug] ?? `${slug.replaceAll("-", "_")}_service_page`} />
      </div>
    </section>
  </>;
}
