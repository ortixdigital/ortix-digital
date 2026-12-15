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
  "whatsapp-automation": "Discuss Your WhatsApp Workflow",
  "custom-crm": "Discuss Your CRM Project",
};

const enquiryPrompt: Record<ServiceSlug, string> = {
  seo: "Tell us which services you want customers to find. If you have a website, include the link in Project Details. We’ll discuss what’s getting in the way and what to check first.",
  "google-ads": "In Project Details, tell us which service you want to advertise, which areas you serve and whether you already run Google Ads. If you have a budget in mind, include it so we can discuss what to test first.",
  "meta-ads": "In Project Details, tell us what you want to promote, what photos or videos you have, and how you’d like customers to enquire.",
  "social-media-marketing": "In Project Details, share the profiles you want help with, what you want to promote and any photos or footage you already have.",
  "website-development": "In Project Details, tell us what you want to build and what visitors should be able to do. If you have a website, share its URL and what needs to improve.",
  "branding-design": "In Project Details, tell us what you need designed and where it will appear. Share a link to your existing assets if you have them.",
  "email-marketing": "In Project Details, tell us what you want to send, how people subscribed and which email platform you use, if any.",
  "whatsapp-marketing": "In Project Details, tell us what you want to announce, how customers opted in and what you’d like them to do after receiving the message.",
  "whatsapp-automation": "In Project Details, tell us which conversations repeat, what details your team needs and when someone should take over.",
  "custom-crm": "In Project Details, share where leads arrive, who handles them and the first handoff or follow-up you want to improve.",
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
  "social-media-marketing": "Request a Free Social Media Consultation",
  "email-marketing": "Request a Free Email Marketing Consultation",
  "whatsapp-marketing": "Request a Free WhatsApp Marketing Consultation",
  "website-development": enquiryTitle["website-development"],
  "branding-design": enquiryTitle["branding-design"],
  "whatsapp-automation": enquiryTitle["whatsapp-automation"],
  "custom-crm": enquiryTitle["custom-crm"],
};

export function ServiceFaqAndEnquiry({ slug, title }: { slug: ServiceSlug; title: string }) {
  const faqId = `${slug}-faq`;
  const formId = enquiryId(slug);
  const isSeo = slug === "seo";
  const isGoogleAds = slug === "google-ads";
  const isMetaAds = slug === "meta-ads";
  const isSocialMedia = slug === "social-media-marketing";
  const isEmailMarketing = slug === "email-marketing";
  const isWhatsAppMarketing = slug === "whatsapp-marketing";
  const isWebsiteDevelopment = slug === "website-development";
  const isBranding = slug === "branding-design";
  const isWhatsAppAutomation = slug === "whatsapp-automation";
  const isCustomCrm = slug === "custom-crm";
  const name = isSeo ? "SEO" : title;
  const faqTopic = isSeo ? "SEO services" : isGoogleAds ? "Google Ads" : isMetaAds ? "Meta Ads" : isSocialMedia ? "social media marketing" : isEmailMarketing ? "email marketing" : isWhatsAppMarketing ? "WhatsApp marketing" : isWebsiteDevelopment ? "website development" : isBranding ? "branding and design" : isWhatsAppAutomation ? "WhatsApp automation" : isCustomCrm ? "custom CRM development" : undefined;

  return <>
    {(!faqTopic || isSeo) && <ServiceReport slug={slug} serviceName={name} />}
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
          <h2 id={`${formId}-title`}>{isSeo ? <>Let’s discuss your <em>SEO goals.</em></> : isSocialMedia ? <>Plan your <em>social media content.</em></> : isEmailMarketing || isWhatsAppMarketing ? <>Plan your <em>{isEmailMarketing ? "email" : "WhatsApp"} campaigns.</em></> : isWebsiteDevelopment || isBranding || isCustomCrm ? <>Discuss your <em>{isCustomCrm ? "CRM" : isBranding ? "branding" : "website"} project.</em></> : isWhatsAppAutomation ? <>Discuss your <em>WhatsApp workflow.</em></> : faqTopic ? <>Discuss your <em>{faqTopic} goals.</em></> : enquiryTitle[slug]}</h2>
          <p className="copy mt-4">{enquiryPrompt[slug]}</p>
        </div>
        <ContactForm defaultService={slug} location={formLocations[slug] ?? `${slug.replaceAll("-", "_")}_service_page`} submitLabel={consultationLabel[slug]} />
      </div>
    </section>
  </>;
}
