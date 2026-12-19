import { ClipboardList, Clock, Compass, MapPin, MessagesSquare } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { ContactEnquiryContent, ContactEnquiryForm } from "./contact-enquiry-form";
import { BusinessLinks } from "@/components/layout/business-links";
import { InnerHero } from "@/components/layout/inner-page";
import { JsonLd } from "@/components/JsonLd";
import { servicesDirectoryPath } from "@/data/navigation";
import { businessOpeningHours, officeAddress } from "@/lib/business";
import { pageMetadata } from "@/lib/seo";
import { schemaEntityRef, webPageSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/siteConfig";
import "./contact.css";

const description = "Request a free marketing consultation with Ortix Digital. Tell us about your SEO, advertising or website needs, and find our Bengaluru office details.";
const pageName = "Contact Ortix Digital | Free Marketing Consultation";
export const metadata = pageMetadata(pageName, description, "/contact/");

const officeMapUrl = new URL("https://maps.google.com/maps");
officeMapUrl.search = new URLSearchParams({
  q: `${siteConfig.geo.latitude},${siteConfig.geo.longitude}`,
  z: "17",
  output: "embed",
}).toString();

const nextSteps = [
  { title: "We read your enquiry", copy: "We review what you want to improve and any website, campaign, or lead follow-up details you share.", Icon: ClipboardList },
  { title: "We clarify your priorities", copy: "If we need more context, we’ll use the contact details you provided to ask about your goals, budget, or timeline.", Icon: MessagesSquare },
  { title: "We suggest where to start", copy: "We’ll explain which work makes sense first and what we’d need to put together a scope or quote.", Icon: Compass },
];

export default function ContactPage() {
  return <div className="contact-page">
    <JsonLd data={webPageSchema("/contact/", pageName, description, {
      pageTypes: ["ContactPage"],
      mainEntity: schemaEntityRef("/", "organization"),
    })} />
    <InnerHero
      title={<>Let’s talk about <em>what you want to improve.</em></>}
      description="Tell us where your business needs help, whether it’s reaching more customers, improving your website, or following up on enquiries. Share what you’ve tried so far so we can discuss where to start."
      eyebrow="Contact Ortix Digital"
      current={{ label: "Contact", href: "/contact/" }}
      visual={<section className="contact-enquiry" aria-labelledby="enquiry-title">
        <Suspense fallback={<ContactEnquiryContent />}>
          <ContactEnquiryForm />
        </Suspense>
      </section>}
    />
    <section className="section contact-next" id="what-happens-next" aria-labelledby="contact-next-title"><div className="shell">
      <p className="kicker">What Happens Next</p>
      <h2 className="section-title" id="contact-next-title">From your enquiry to <em>a clear next step.</em></h2>
      <ol className="contact-steps" role="list">
        {nextSteps.map(({ title, copy, Icon }, index) => <li key={title}>
          <span className="contact-step-icon"><Icon size={24} stroke="var(--burgundy)" aria-hidden="true" /></span>
          <div className="contact-step-body">
            <h3><span aria-hidden="true">0{index + 1}</span>{title}</h3>
            <p className="copy">{copy}</p>
          </div>
        </li>)}
      </ol>
      <Link className="text-link mt-5" href={servicesDirectoryPath}>Compare our digital marketing services</Link>
    </div></section>
    <section className="section contact-office-section" id="office-location" aria-labelledby="office-heading">
      <div className="shell contact-office">
        <div className="contact-office-heading">
          <p className="kicker">Office Location</p>
          <h2 id="office-heading">Find us in <em>Bengaluru.</em></h2>
          {officeAddress && <address className="contact-office-info">
            <MapPin size={18} aria-hidden="true" />
            <span>{officeAddress}</span>
          </address>}
          {businessOpeningHours && <p className="contact-office-info">
            <Clock size={18} aria-hidden="true" />
            <span><strong>Opening hours</strong><br />{businessOpeningHours.label}</span>
          </p>}
          <BusinessLinks showWhatsApp={false} />
        </div>
        <iframe
          className="contact-office-map"
          title="Map of the Ortix Digital office in Yelahanka New Town"
          src={officeMapUrl.href}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </section>
  </div>;
}
