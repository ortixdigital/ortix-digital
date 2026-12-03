import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, MousePointer2, Search, Store } from "lucide-react";
import { InnerHero } from "@/components/layout/inner-page";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppLink } from "@/components/layout/whatsapp-link";
import { locationPath, locationsPath, type AreaChecklist, type AreaIndustry, type AreaService } from "@/data/locations";
import { auditContactPath, servicePath } from "@/data/route-slugs";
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
  content: { painHeading?: string; painPoints: readonly AreaChecklist[]; industries: readonly AreaIndustry[]; auditSteps?: readonly AreaChecklist[] };
};

const checklistIcons = [Store, CalendarDays, MousePointer2];

export function LocationDetail({ area, title, description, heading, checklist, featured, office = false, content }: Props) {
  const { slug, name } = area;
  const questions = locationFaqs[slug];
  const featuredById = new Map(featured);
  const moreServices = siteConfig.services.filter(({ id }) => !featuredById.has(id));
  const message = `Hi Ortix Digital, I need marketing help ${slug === "manyata-tech-park" ? "near" : "in"} ${name}.`;
  const auditSteps = content.auditSteps ?? checklist;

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
        <Link className="button outline" data-cta="audit" href={auditContactPath}>Get a Free Marketing Audit</Link>
        <WhatsAppLink className="button outline gap-2" message={message} />
      </div>
      <p className="copy mt-4">We’ll review your website, Google visibility and enquiry flow, then suggest where to start.</p>
      <p className="copy mt-2">{office ? "Visit by appointment in Yelahanka New Town" : `Based in Yelahanka New Town · Serving ${name}`}</p>
    </InnerHero>

    <section className="section location-detail-section" aria-labelledby="location-detail-problems-title">
      <div className="shell">
        <h2 id="location-detail-problems-title">{content.painHeading ?? `Why aren’t more customers in ${name} getting in touch?`}</h2>
        <ul className="location-detail-checklist">
          {content.painPoints.map(([title, copy], index) => {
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

    <section className="section location-detail-section location-detail-search-section" aria-labelledby="location-detail-checklist-title">
      <div className="shell">
        <h2 id="location-detail-checklist-title">How customers search {slug === "manyata-tech-park" ? "near" : "in"} {name}</h2>
        <ul className="location-detail-industries">
          {content.industries.map(([title, copy, exampleSearch]) => <li key={title}>
            <h3>{title}</h3>
            {exampleSearch && <p className="location-detail-search-example">
              <Search size={17} aria-hidden="true" />
              <span>Example search <strong>“{exampleSearch}”</strong></span>
            </p>}
            <p className="copy">{copy}</p>
          </li>)}
        </ul>
      </div>
    </section>

    <section className="section location-detail-section location-detail-services" aria-labelledby="location-detail-services-title">
      <div className="shell">
        <h2 id="location-detail-services-title">Services for {name} businesses</h2>
        <ul className="location-detail-featured location-detail-featured-grid">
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

    <section className="section location-detail-section" aria-labelledby="location-detail-audit-title">
      <div className="shell">
        <h2 id="location-detail-audit-title">{content.auditSteps ? "How the free audit works" : heading}</h2>
        <ol className="location-detail-checklist">
          {auditSteps.map(([title, copy], index) => <li key={title}>
            <h3>{index + 1}. {title}</h3>
            <p className="copy">{copy}</p>
          </li>)}
        </ol>
      </div>
    </section>

    {questions?.length > 0 && <section className="section location-detail-section">
      <div className="shell">
        <h2>Questions about marketing in {name}</h2>
        <div className="faq-list mt-6">
          {questions.map(([question, answer]) => <details key={question}>
            <summary>{question}</summary>
            <p className="copy">{answer}</p>
            {slug === "hebbal" && question === "How much does digital marketing cost in Hebbal?" && <Link className="underline" href="/pricing/">View digital marketing pricing</Link>}
          </details>)}
        </div>
        <JsonLd data={faqSchema(locationPath(slug), questions)} />
      </div>
    </section>}

    <section className="section location-detail-section" id={office ? "yelahanka-contact" : "local-enquiry"} aria-labelledby="location-detail-office-title">
      <div className="shell location-detail-office dark">
        <h2 id="location-detail-office-title">{office ? "Ortix Digital in Yelahanka New Town" : `Discuss your ${name} enquiries`}</h2>
        {!office && <p className="copy">We serve {name} from our office in Yelahanka New Town.</p>}
        {officeAddress && <address className="copy not-italic">{officeAddress}</address>}
        {businessOpeningHours && <p className="copy">{businessOpeningHours.label}</p>}
        <div className="actions">
          <Link className="button outline" data-cta="audit" href={auditContactPath}>Get a Free Marketing Audit</Link>
          <WhatsAppLink className="button location-detail-contact-link gap-2" message={message} />
          {office && officeDirectionsUrl && <a className="underline" href={officeDirectionsUrl}>Get Directions</a>}
        </div>
      </div>
    </section>
  </div>;
}
