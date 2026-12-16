import Link from "next/link";
import {
  ArrowRight,
  Plus,
  CalendarDays,
  Clock,
  MapPin,
  Phone,
  Check,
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
import { ServiceFaq } from "@/components/ServiceFaq";
import { WhatsAppLink } from "@/components/layout/whatsapp-link";
import { locationPath, locationsPath, yelahanka, type AreaChecklist, type AreaService } from "@/data/locations";
import { auditContactPath, servicePath } from "@/data/route-slugs";
import { locationFaqs } from "@/data/location-faqs";
import { businessOpeningHours, businessPhone, businessPhoneLabel, officeAddress, officeDirectionsUrl } from "@/lib/business";
import { siteConfig } from "@/lib/siteConfig";
import { faqSchema } from "@/lib/schema";
import "@/components/related-services.css";
import "./location-detail.css";
import "./challenges.css";
import "./industries.css";

type Props = {
  area: { slug: string; name: string };
  title: ReactNode;
  description: string;
  heading: ReactNode;
  checklist: readonly AreaChecklist[];
  featured: readonly (readonly [...AreaService, goal?: string])[];
  office?: boolean;
  officePanel?: ReactNode;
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

export function LocationDetail({ area, title, description, heading, checklist, featured, office = false, officePanel, content }: Props) {
  const { slug, name } = area;
  const questions = locationFaqs[slug];
  const featuredIds = new Set(featured.map(([id]) => id));
  const moreServices = siteConfig.services.filter(({ id }) => !featuredIds.has(id));
  const message = `Hi Ortix Digital, I need marketing help ${slug === "manyata-tech-park" ? "near" : "in"} ${name}.`;
  const auditSteps = content.auditSteps ?? checklist;

  return <div className="location-detail-page" data-area={slug}>
    <InnerHero
      title={title}
      description={description}
      visual={officePanel}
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
      {!office && <>
        <p className="copy mt-4">We’ll review your website, Google visibility and enquiry flow, then suggest where to start.</p>
        <p className="copy mt-2">Based in Yelahanka New Town · Serving {name}</p>
      </>}
    </InnerHero>

    <section className="section location-detail-section" aria-labelledby="location-detail-problems-title">
      <div className={office ? "shell yelahanka-challenges" : "shell"}>
        <div>
          <h2 id="location-detail-problems-title">{content.painHeading ?? `Why aren’t more customers in ${name} getting in touch?`}{office && <> <em>Can they find you?</em></>}</h2>
          {office && <p className="copy yelahanka-intro">Getting attention is only part of the challenge. Customers also need a reason to choose you and an easy way to get in touch.</p>}
        </div>
        <ul className={office ? "yelahanka-challenge-rows" : "location-detail-checklist"}>
          {content.painPoints.map(([title, copy], index) => {
            const Icon = checklistIcons[index % checklistIcons.length] ?? Store;
            return <li key={title}>
              {office ? <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span> : <Icon size={34} aria-hidden="true" />}
              <h3>{title}</h3>
              <p className="copy">{copy}</p>
            </li>;
          })}
        </ul>
      </div>
    </section>

    <section className="section location-detail-section location-detail-industries-section" aria-labelledby="location-detail-checklist-title">
      <div className="shell">
        <h2 id="location-detail-checklist-title">{office ? <>Different businesses. <em>Different marketing needs.</em></> : <>Marketing ideas for businesses {slug === "manyata-tech-park" ? "near" : "in"} {name}</>}</h2>
        {office && <p className="copy yelahanka-intro">A clinic needs appointments. A school needs admissions. A property developer needs site visits. Explore how marketing can support your business in Yelahanka.</p>}
        {office ? <div className="yelahanka-ideas">
          {content.industries.map(([title, copy], index) => {
            const end = copy.indexOf("?") + 1;
            return <details key={title} name="yelahanka-industry" open={index === 0}>
              <summary>{title}<Plus size={22} aria-hidden="true" /></summary>
              <div>
                <h3>{copy.slice(0, end)}</h3>
                <p className="copy">{copy.slice(end).trim()}</p>
              </div>
            </details>;
          })}
        </div> : <ul className="location-detail-industries">
          {content.industries.map(([title, copy]) => <li key={title}>
            <h3>{title}</h3>
            <p className="copy">{copy}</p>
          </li>)}
        </ul>}
      </div>
    </section>

    <section className={`section location-detail-section location-detail-services${office ? " campaign-related-services" : ""}`} aria-labelledby="location-detail-services-title">
      <div className="shell">
        <h2 id="location-detail-services-title">{office ? <>The right services for <em>your business goals.</em></> : <>Digital marketing services <em>{slug === "manyata-tech-park" ? "near" : "in"} {name}.</em></>}</h2>
        {office && <p className="copy yelahanka-intro">Explore our digital marketing services in Yelahanka and choose a starting point based on what you want to achieve.</p>}

        <ul className={office ? "campaign-related-services-list" : "location-detail-featured location-detail-featured-grid"}>
          {featured.map(([id, copy, goal]) => {
            const Icon = serviceIcons[id];
            const service = siteConfig.services.find(item => item.id === id);
            const serviceName = id === "seo" ? "Local SEO" : service?.name ?? id;
            if (office) return <li key={id}>
              <Link className="campaign-related-service-row" href={servicePath(id)}>
                <div>
                  {goal && <span className="service-goal">{goal}</span>}
                  <h3>{serviceName}</h3>
                </div>
                <p>{copy}</p>
                <span className="campaign-related-service-arrow"><ArrowRight size={20} aria-hidden="true" /></span>
              </Link>
            </li>;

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

        <h3 id="location-more-services">
          {office ? <>Beyond search <em>and websites.</em></> : "More services"}
        </h3>
        {office && <p className="copy yelahanka-services-intro">
          Reach new audiences, build customer relationships and manage enquiries with our branding, marketing and automation services.
        </p>}
        {office ? <div className="yelahanka-more-services">
          {[
            { goal: "Reach new customers", ids: ["branding-design", "social-media-marketing", "meta-ads"] },
            { goal: "Bring customers back", ids: ["email-marketing", "whatsapp-marketing"] },
            { goal: "Manage enquiries", ids: ["whatsapp-automation", "custom-crm"] },
          ].map(({ goal, ids }) => (
            <div key={goal}>
              <h4>{goal}</h4>
              <ul>
                {moreServices.filter(({ id }) => ids.includes(id)).map(({ id, name }) => (
                  <li key={id}><Link href={servicePath(id)} prefetch={false}>
                    {name}<ArrowRight aria-hidden="true" size={17} />
                  </Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div> : <ul className="location-detail-more-services">
          {moreServices.map(({ id, name }) => (
            <li key={id}><Link href={servicePath(id)} className="location-detail-service-link" prefetch={false}>
              {name}<ArrowRight aria-hidden="true" size={18} />
            </Link></li>
          ))}
        </ul>}
      </div>
    </section>

    <section className="section location-detail-section" aria-labelledby="location-detail-audit-title">
      <div className="shell">
        {office ? <div className="yelahanka-audit">
          <div>
            <h2 id="location-detail-audit-title">{heading}</h2>
            <p>Get a free marketing audit to see where potential customers drop off and which changes to prioritise.</p>
          </div>
          <ul>
            {auditSteps.map(([title, copy]) => <li key={title}>
              <Check size={21} aria-hidden="true" />
              <div><h3>{title}</h3><p>{copy}</p></div>
            </li>)}
          </ul>
          <Link className="button" data-cta="audit" href={auditContactPath}>
            Request my free audit <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div> : <>
        <h2 id="location-detail-audit-title">{content.auditSteps ? "How the free audit works" : heading}</h2>
        <ol className="location-detail-checklist">
          {auditSteps.map(([title, copy], index) => <li key={title}>
            <h3>{index + 1}. {title}</h3>
            <p className="copy">{copy}</p>
          </li>)}
        </ol>
        </>}
      </div>
    </section>

    {questions?.length > 0 && <>
      {office ? <ServiceFaq
        id="location-faq"
        heading={<>Your questions, <em>answered.</em></>}
        questions={questions}
        pricingLabel="Compare monthly plans"
      /> : <section className="section location-detail-section" aria-labelledby="location-faq-title">
      <div className="shell">
        <h2 id="location-faq-title">Questions about marketing in {name}</h2>
        <div className="faq-list mt-6">
          {questions.map(([question, answer]) => <details key={question}>
            <summary>{question}</summary>
            <p className="copy">{answer}</p>
            {slug === "hebbal" && question === "How much does digital marketing cost in Hebbal?" && <Link className="underline" href="/pricing/">View digital marketing pricing</Link>}
          </details>)}
        </div>
      </div>
      </section>}
      <JsonLd data={faqSchema(locationPath(slug), questions)} />
    </>}

    {office ? <section className="section location-detail-section" id="yelahanka-contact" aria-labelledby="location-detail-office-title">
      <div className="shell yelahanka-visit">
        <div>
          <h2 id="location-detail-office-title">Let’s meet in <em>Yelahanka.</em></h2>
          <p className="copy">Planning a visit to our Yelahanka New Town office? Call or message us first so we can agree on a time to discuss your business.</p>
          <div className="actions">
            <WhatsAppLink className="button" message="Hi Ortix Digital, I’d like to arrange a visit to your Yelahanka New Town office. When would be a good time?" />
            <Link className="button outline visit-enquiry" href="/contact/#enquiry-title">Send an enquiry <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
        <dl>
          {officeAddress && <div>
            <dt><MapPin aria-hidden="true" size={20} />Ortix Digital office</dt>
            <dd>
              <address>{officeAddress}</address>
              {officeDirectionsUrl && <a href={officeDirectionsUrl}>Open in Google Maps <ArrowRight size={17} aria-hidden="true" /></a>}
            </dd>
          </div>}
          {businessOpeningHours && <div>
            <dt><Clock aria-hidden="true" size={20} />Office hours</dt>
            <dd>{businessOpeningHours.label}</dd>
          </div>}
          <div>
            <dt><Phone aria-hidden="true" size={20} />Call the team</dt>
            <dd><a href={`tel:${businessPhone}`}>{businessPhoneLabel}</a></dd>
          </div>
        </dl>
      </div>
    </section> : <section className="section location-detail-section" id="local-enquiry" aria-labelledby="location-detail-office-title">
      <div className="shell location-detail-office dark">
        <h2 id="location-detail-office-title">Discuss your {name} enquiries</h2>
        <p className="copy">We serve {name} from our <Link className="underline" href={locationPath(yelahanka.slug)}>office in Yelahanka New Town</Link>.</p>
        <div className="actions">
          <Link className="button outline" data-cta="audit" href={auditContactPath}>Get a Free Marketing Audit</Link>
          <WhatsAppLink className="button location-detail-contact-link gap-2" message={message} />
        </div>
      </div>
    </section>}
  </div>;
}
