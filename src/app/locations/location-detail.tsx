import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, MousePointer2, Search, Store } from "lucide-react";
import { InnerHero } from "@/components/layout/inner-page";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppLink } from "@/components/layout/whatsapp-link";
import { locationPath, locationsPath, type AreaChecklist, type AreaService } from "@/data/locations";
import { servicePath } from "@/data/route-slugs";
import { locationFaqs } from "@/data/location-faqs";
import { businessOpeningHours, officeAddress, officeDirectionsUrl } from "@/lib/business";
import { siteConfig } from "@/lib/siteConfig";
import { faqSchema } from "@/lib/schema";
import "./location-detail.css";

type Props = {
  area: { slug: string; name: string };
  title: string;
  description: string;
  heading: string;
  checklist: readonly AreaChecklist[];
  featured: readonly AreaService[];
  office?: boolean;
};

const checklistIcons = [Store, CalendarDays, MousePointer2];

export function LocationDetail({ area, title, description, heading, checklist, featured, office = false }: Props) {
  const { slug, name } = area;
  const questions = locationFaqs[slug];
  const featuredById = new Map(featured);
  const moreServices = siteConfig.services.filter(({ id }) => !featuredById.has(id));

  return <div className="location-detail-page">
    <InnerHero
      title={title}
      description={description}
      parents={[{ label: "Locations", href: locationsPath }]}
      current={{ label: name, href: locationPath(slug) }}
      visual={<div className="location-detail-hero-art" aria-hidden="true">
        <div className="location-detail-art-search"><Search size={30} /></div>
        <div className="location-detail-art-listing">
          <Store size={56} />
          <div className="location-detail-art-lines"><span /><span /><span /></div>
          <MapPin className="location-detail-art-pin" size={88} />
        </div>
      </div>}
    >
      <div className="actions">
        <Link className="button outline" data-cta="audit" href="/audit/">Get a Free Marketing Audit</Link>
      </div>
    </InnerHero>

    <section className="section location-detail-section" aria-labelledby="location-detail-checklist-title">
      <div className="shell">
        <h2 id="location-detail-checklist-title">{heading}</h2>
        <ul className="location-detail-checklist">
          {checklist.map(([title, copy], index) => {
            const Icon = checklistIcons[index];
            return <li key={title}>
              <Icon size={34} aria-hidden="true" />
              <h3>{title}</h3>
              <p className="copy">{copy}</p>
            </li>;
          })}
        </ul>
      </div>
    </section>

    <section className="section location-detail-section location-detail-services" aria-labelledby="location-detail-services-title">
      <div className="shell">
        <h2 id="location-detail-services-title">Services for {name} businesses</h2>
        <ul className="location-detail-featured">
          {featured.map(([id, copy]) => <li key={id}>
            <Link href={servicePath(id)} className="location-detail-service-link">
              <span>
                <strong>{id === "seo" ? "Local SEO" : siteConfig.services.find(service => service.id === id)?.name}</strong>
                <span className="copy">{copy}</span>
              </span>
              <ArrowRight aria-hidden="true" size={20} />
            </Link>
          </li>)}
        </ul>
        <h3>More services</h3>
        <ul className="location-detail-more-services">
          {moreServices.map(({ id, name }) => (
            <li key={id}><Link href={servicePath(id)} className="location-detail-service-link" prefetch={false}>
              {name}<ArrowRight aria-hidden="true" size={18} />
            </Link></li>
          ))}
        </ul>
      </div>
    </section>

    {questions?.length > 0 && <section className="section location-detail-section">
      <div className="shell">
        <h2>Questions about marketing in {name}</h2>
        <div className="faq-list mt-6">
          {questions.map(([question, answer]) => <details key={question}>
            <summary>{question}</summary>
            <p className="copy">{answer}</p>
          </details>)}
        </div>
        <JsonLd data={faqSchema(locationPath(slug), questions)} />
      </div>
    </section>}

    <section className="section location-detail-section" id={office ? "yelahanka-contact" : "local-enquiry"} aria-labelledby="location-detail-office-title">
      <div className="shell location-detail-office dark">
        <h2 id="location-detail-office-title">{office ? "Ortix Digital in Yelahanka New Town" : <>Discuss your business in {name}</>}</h2>
        {office ? <>
          {officeAddress && <address className="copy not-italic">{officeAddress}</address>}
          {businessOpeningHours && <p className="copy">{businessOpeningHours.label}</p>}
        </> : <p className="copy">Tell us what you want to promote and where your customers are. For an in-person meeting, <Link className="underline" href="/contact/#office-location">see our Yelahanka office details</Link>.</p>}
        <div className="actions">
          {office ? <>
            {officeDirectionsUrl && <a className="button outline" href={officeDirectionsUrl}>Get Directions</a>}
            <Link className="button location-detail-contact-link" href="/contact/">Contact Us</Link>
          </> : <>
            <Link className="button outline" href="/contact/">Contact Us</Link>
            <WhatsAppLink className="button location-detail-contact-link gap-2" />
          </>}
        </div>
      </div>
    </section>
  </div>;
}
