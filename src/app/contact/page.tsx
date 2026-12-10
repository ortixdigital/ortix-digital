import { ClipboardList, Compass, MessagesSquare } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { ContactForm } from "@/components/forms/contact-form";
import { ContactEnquiryForm } from "./contact-enquiry-form";
import { BusinessLinks } from "@/components/layout/business-links";
import { InnerHero } from "@/components/layout/inner-page";
import { servicesSection } from "@/data/navigation";
import { businessOpeningHours, officeAddress } from "@/lib/business";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import "./contact.css";

const description = "Request a free marketing consultation with Ortix Digital. Tell us about your SEO, advertising or website needs, and find our Bengaluru office details.";
export const metadata = pageMetadata("Contact ORTIX DIGITAL | Free Marketing Consultation", description, "/contact/");

const officeMapUrl = new URL("https://maps.google.com/maps");
officeMapUrl.search = new URLSearchParams({
  q: `${siteConfig.geo.latitude},${siteConfig.geo.longitude}`,
  z: "17",
  output: "embed",
}).toString();

const nextSteps = [
  { title: "We review your enquiry", copy: "We look at what you sell, your priority service, and where you want to reach more customers.", Icon: ClipboardList },
  { title: "We talk through your goals", copy: "We discuss how enquiries come in today, what you want to improve, and what your team can support.", Icon: MessagesSquare },
  { title: "We discuss where to start", copy: "We explain which work makes sense first and what we would need to put together a scope.", Icon: Compass },
];

export default function ContactPage() {
  return <div className="contact-page">
    <InnerHero
      title="Request a Free Digital Marketing Consultation"
      description="Tell us what you want to improve. We can discuss where customers find you today and which change would be most useful."
      eyebrow="Contact Us"
      current={{ label: "Contact", href: "/contact/" }}
      visual={<section className="contact-enquiry" aria-labelledby="enquiry-title">
        <h2 id="enquiry-title">Tell us about your project</h2>
        <Suspense fallback={<ContactForm />}>
          <ContactEnquiryForm />
        </Suspense>
      </section>}
    />
    <section className="section paper"><div className="shell">
      <h2 className="section-title">What happens after you enquire?</h2>
      <ol className="contact-steps">
        {nextSteps.map(({ title, copy, Icon }) => <li key={title}>
          <Icon aria-hidden="true" size={26} />
          <h3>{title}</h3>
          <p className="copy">{copy}</p>
        </li>)}
      </ol>
      <Link className="text-link mt-5" href={servicesSection}>Compare our digital marketing services</Link>
    </div></section>
    <section className="section" id="office-location" aria-labelledby="office-heading">
      <div className="shell contact-office">
        <div className="contact-office-heading">
          <p className="kicker">Yelahanka New Town</p>
          <h2 id="office-heading">Office Location</h2>
          {officeAddress && <address className="contact-office-address">{officeAddress}</address>}
          {businessOpeningHours && <p className="copy">Opening hours: {businessOpeningHours.label}</p>}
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
