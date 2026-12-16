import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  MousePointer2,
  Store,
  Search,
  Megaphone,
  Share2,
  Monitor,
  Palette,
  Mail,
  MessageCircle,
  Workflow,
  Database,
} from "lucide-react";
import type { ReactNode } from "react";
import { InnerHero } from "@/components/layout/inner-page";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppLink } from "@/components/layout/whatsapp-link";
import { locationPath, locationsPath, yelahanka, type AreaChecklist, type AreaService } from "@/data/locations";
import { auditContactPath, servicePath } from "@/data/route-slugs";
import { locationFaqs } from "@/data/location-faqs";
import { businessOpeningHours, officeAddress } from "@/lib/business";
import { siteConfig } from "@/lib/siteConfig";
import { faqSchema } from "@/lib/schema";
import "./location-detail.css";

type Props = {
  area: { slug: string; name: string };
  title: ReactNode;
  description: string;
  heading: string;
  checklist: readonly AreaChecklist[];
  featured: readonly AreaService[];
  office?: boolean;
  content: { painHeading?: string; painPoints: readonly AreaChecklist[]; industries: readonly AreaChecklist[]; auditSteps?: readonly AreaChecklist[] };
};

const checklistIcons = [Store, CalendarDays, MousePointer2];

/* Visual treatment only: existing ServiceId values and location content stay intact. */
const serviceIcons = {
  seo: Search,
  "google-ads": MousePointer2,
  "meta-ads": Megaphone,
  "social-media-marketing": Share2,
  "website-development": Monitor,
  "branding-design": Palette,
  "email-marketing": Mail,
  "whatsapp-marketing": MessageCircle,
  "whatsapp-automation": Workflow,
  "custom-crm": Database,
} as const;

/* Short objectives explain the service; they are not guarantees of results. */
const serviceFocus: Record<AreaService[0], string> = {
  seo: "Visibility in relevant local and organic searches.",
  "google-ads": "Relevant search enquiries and campaign measurement.",
  "meta-ads": "Audience discovery and qualified campaign enquiries.",
  "social-media-marketing": "Consistent brand messaging and customer engagement.",
  "website-development": "Clear service information and easier enquiry paths.",
  "branding-design": "A distinctive, consistent visual identity.",
  "email-marketing": "Relevant, consent-based customer communication.",
  "whatsapp-marketing": "Updates for customers who have opted in.",
  "whatsapp-automation": "Clear enquiry handoffs and routine replies.",
  "custom-crm": "Lead ownership, tracking and follow-up.",
};

export function LocationDetail({ area, title, description, heading, checklist, featured, office = false, content }: Props) {
  const { slug, name } = area;
  const questions = locationFaqs[slug];
  const featuredById = new Map(featured);
  const moreServices = siteConfig.services.filter(({ id }) => !featuredById.has(id));
  const message = `Hi Ortix Digital, I need marketing help ${slug === "manyata-tech-park" ? "near" : "in"} ${name}.`;
  const auditSteps = content.auditSteps ?? checklist;

  return <div className="location-detail-page" data-area={slug}>
    <InnerHero
      title={title}
      description={description}
      eyebrow={office ? "Based in Yelahanka New Town" : undefined}
      parents={[{ label: "Locations", href: locationsPath }]}
      current={{ label: name, href: locationPath(slug) }}
    >
      <div className="actions">
        <Link className="button location-detail-primary" data-cta="audit" href={auditContactPath}>
          Get a Free Marketing Audit
          {office && <ArrowRight size={18} aria-hidden="true" />}
        </Link>
        <WhatsAppLink className="button outline gap-2" message={message} />
      </div>
      <p className="copy mt-4">We’ll review your website, Google visibility and enquiry flow, then suggest where to start.</p>
      {office ? <Link className="location-detail-office-hero-link" href="#yelahanka-contact">Yelahanka New Town office details <ArrowRight size={16} aria-hidden="true" /></Link> :
        <p className="copy mt-2">Based in Yelahanka New Town · Serving {name}</p>}
    </InnerHero>

    <section className="section location-detail-section" aria-labelledby="location-detail-problems-title">
      <div className="shell">
        <h2 id="location-detail-problems-title">{content.painHeading ?? `Why aren’t more customers in ${name} getting in touch?`}</h2>
        <ul className="location-detail-checklist">
          {content.painPoints.map(([title, copy], index) => {
            const Icon = checklistIcons[index % checklistIcons.length] ?? Store;
            return <li key={title}>
              <Icon size={34} aria-hidden="true" />
              <h3>{title}</h3>
              <p className="copy">{copy}</p>
            </li>;
          })}
        </ul>
      </div>
    </section>

    <section className="section location-detail-section location-detail-industries-section" aria-labelledby="location-detail-checklist-title">
      <div className="shell">
        <h2 id="location-detail-checklist-title">Marketing ideas for businesses {slug === "manyata-tech-park" ? "near" : "in"} {name}</h2>
        <ul className="location-detail-industries">
          {content.industries.map(([title, copy]) => <li key={title}>
            <h3>{title}</h3>
            <p className="copy">{copy}</p>
          </li>)}
        </ul>
      </div>
    </section>

    <section className="section location-detail-section location-detail-services" aria-labelledby="location-detail-services-title">
      <div className="shell">
        <h2 id="location-detail-services-title">Digital marketing services <em>{slug === "manyata-tech-park" ? "near" : "in"} {name}.</em></h2>

        <ul className="location-detail-featured location-detail-featured-grid">
          {featured.map(([id, copy]) => {
            const Icon = serviceIcons[id];
            const service = siteConfig.services.find(item => item.id === id);
            const serviceName = id === "seo" ? "Local SEO" : service?.name ?? id;
            return <li key={id}>
              <Link className="location-detail-service-link location-detail-editorial-service" href={servicePath(id)}>
                <span className="location-detail-service-heading">
                  <span className="location-detail-service-icon"><Icon size={22} aria-hidden="true" /></span>
                  <strong>{serviceName}</strong>
                </span>

                <span className="copy location-detail-service-description">{copy}</span>

                <span className="location-detail-service-output">
                  <span className="location-detail-service-output-label">What it supports <ArrowRight size={16} aria-hidden="true" /></span>
                  <span className="location-detail-service-output-copy">{serviceFocus[id]}</span>
                </span>
              </Link>
            </li>;
          })}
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
        {!office && <p className="copy">We serve {name} from our <Link className="underline" href={locationPath(yelahanka.slug)}>office in Yelahanka New Town</Link>.</p>}
        {office && officeAddress && <address className="copy not-italic">{officeAddress}</address>}
        {office && businessOpeningHours && <p className="copy">{businessOpeningHours.label}</p>}
        <div className="actions">
          <Link className="button outline" data-cta="audit" href={auditContactPath}>Get a Free Marketing Audit</Link>
          <WhatsAppLink className="button location-detail-contact-link gap-2" message={message} />
        </div>
      </div>
    </section>
  </div>;
}
