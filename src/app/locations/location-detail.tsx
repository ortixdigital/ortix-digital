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
import { Fragment, type ReactNode } from "react";
import { InnerHero } from "@/components/layout/inner-page";
import { JsonLd } from "@/components/JsonLd";
import { ServiceFaq } from "@/components/ServiceFaq";
import { ContactForm } from "@/components/forms/contact-form";
import { WhatsAppLink } from "@/components/layout/whatsapp-link";
import { locationPath, locationsPath, yelahanka, type AreaChecklist, type AreaService } from "@/data/locations";
import { auditContactPath, servicePath } from "@/data/route-slugs";
import { locationFaqs } from "@/data/location-faqs";
import { businessOpeningHours, businessPhone, businessPhoneLabel, officeAddress, officeDirectionsUrl } from "@/lib/business";
import { siteConfig } from "@/lib/siteConfig";
import { schemaEntityRef, webPageSchema } from "@/lib/schema";
import "@/components/related-services.css";
import "./location-detail.css";
import "./challenges.css";
import "./industries.css";
import "./service-groups.css";

type AreaCopy = Partial<Record<"industries" | "services" | "more" | "audit" | "auditIntro" | "contact" | "contactIntro", ReactNode>>;

const areaCopy: Record<string, AreaCopy> = {
  "manyata-tech-park": {
    industries: <>What goes into <em>a useful brief?</em></>,
    services: <>From a supplier search <em>to a proposal.</em></>,
    more: <>Keep the conversation <em>moving.</em></>,
    audit: <>Can a buyer build a brief <em>from your website?</em></>,
    auditIntro: "Choose one service for a free marketing audit. We’ll follow a buyer’s path from their first search to your team’s follow-up.",
    contact: <>Which contracts <em>do you want to win?</em></>,
    contactIntro: "Tell us what you supply near Manyata Tech Park, who usually contacts you and what makes a request worth quoting. Leave confidential client details out of the form.",
  },
  koramangala: {
    industries: <>What makes customers <em>come back?</em></>,
    services: <>From the first impression <em>to the second order.</em></>,
    more: <>Make it easier <em>to buy again.</em></>,
    audit: <>What happens <em>after checkout?</em></>,
    auditIntro: "Pick a product or promotion for a free marketing audit. We’ll trace the steps from the first ad to the next purchase and suggest what to improve first.",
    contact: <>Which customers would you <em>like to see again?</em></>,
    contactIntro: "Tell us what you sell in Koramangala, how people find you and when you’d expect them to buy again. We’ll help you choose a campaign to test.",
  },
  "electronic-city": {
    industries: <>What does a buyer <em>need to know?</em></>,
    services: <>From product search <em>to quote request.</em></>,
    more: <>Stay in touch <em>after the quote.</em></>,
    audit: <>Can a buyer <em>request a quote?</em></>,
    auditIntro: "Choose one product or service for a free audit. We’ll review the path from a search result to the request your sales team receives.",
    contact: <>Which enquiries <em>can you fulfil?</em></>,
    contactIntro: "Tell us what you supply, where you deliver and what a good quote request includes. A public product page is enough to start. Please leave confidential specifications out of the form.",
  },
  "hsr-layout": {
    industries: <>What would you test <em>in your industry?</em></>,
    services: <>The essentials for <em>your first campaign.</em></>,
    more: <>After the <em>first sign-up.</em></>,
    audit: <>Is your launch ready <em>for paid traffic?</em></>,
    auditIntro: "Get a free marketing audit before you increase your budget. We’ll review your offer, sign-up process and how you measure results.",
    contact: <>What are you <em>testing next?</em></>,
    contactIntro: "Tell us about your product, who you’re building it for and what you’ve tried so far. We’ll help you choose a practical first campaign for your HSR Layout business.",
  },
  "indiranagar": {
    industries: <>What brings people <em>through your door?</em></>,
    services: <>Creative services <em>for Indiranagar brands.</em></>,
    more: <>Beyond the <em>first visit.</em></>,
    audit: <>Can customers book <em>from your latest post?</em></>,
    auditIntro: "Share a recent promotion for a free marketing audit. We’ll show you where customers might get stuck and what to change first.",
    contact: <>What are you <em>launching next?</em></>,
    contactIntro: "Tell us about your next collection, event or seasonal menu. Include the date, your Indiranagar location and the action you want customers to take.",
  },
  "whitefield": {
    industries: <>What buyers ask <em>before they enquire.</em></>,
    services: <>From the first search <em>to a sales conversation.</em></>,
    more: <>Stay visible <em>while buyers decide.</em></>,
    audit: <>What happens <em>after a buyer clicks?</em></>,
    contact: <>Who do you want <em>to reach?</em></>,
    contactIntro: "Tell us what your Whitefield business sells, who makes the buying decision and which enquiries your team wants more of.",
  },
  "hebbal": {
    industries: <>What does a valuable enquiry <em>look like for you?</em></>,
    services: <>Digital marketing services <em>for Hebbal businesses.</em></>,
    more: <>Keep customers <em>coming back.</em></>,
    audit: <>Where are customers <em>dropping off?</em></>,
    auditIntro: "Get a free marketing audit to find out where customers lose interest between finding you online, making an enquiry and confirming a booking.",
  },
};

type Props = {
  area: { slug: string; name: string };
  title: ReactNode;
  description: string;
  heading: ReactNode;
  checklist: readonly AreaChecklist[];
  featured: readonly (readonly [...AreaService, goal?: string])[];
  office?: boolean;
  heroPanel?: ReactNode;
  content: { painHeading?: string; painPoints: readonly AreaChecklist[]; industries: readonly (readonly [...AreaChecklist, question?: string, metric?: string])[]; auditSteps?: readonly AreaChecklist[] };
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

export function LocationDetail({ area, title, description, heading, checklist, featured, office = false, heroPanel, content }: Props) {
  const { slug, name } = area;
  const copy = areaCopy[slug];
  const questions = locationFaqs[slug];
  const featuredIds = new Set(featured.map(([id]) => id));
  const moreServices = siteConfig.services.filter(({ id }) => !featuredIds.has(id));
  const message = `Hi Ortix Digital, I need marketing help ${slug === "manyata-tech-park" ? "near" : "in"} ${name}.`;
  const hebbal = slug === "hebbal";
  const whitefield = slug === "whitefield";
  const indiranagar = slug === "indiranagar";
  const hsr = slug === "hsr-layout";
  const electronicCity = slug === "electronic-city";
  const koramangala = slug === "koramangala";
  const manyata = slug === "manyata-tech-park";
  const interactive = hebbal || indiranagar || electronicCity || koramangala || manyata;
  const consultation = Boolean(copy);
  const groupedServices = office || consultation;
  const auditSteps = content.auditSteps ?? checklist;
  const path = locationPath(slug);
  const pageName = `Digital Marketing Agency ${manyata ? "near" : "in"} ${name}`;
  const serviceRef = schemaEntityRef(path, "location-service");

  return <>
    <JsonLd data={webPageSchema(path, pageName, description, questions.length
      ? { about: [serviceRef], questions }
      : { about: [serviceRef], mainEntity: serviceRef })} />
    <div className="location-detail-page" data-area={slug} data-consultation={consultation || undefined} data-grouped-services={groupedServices || undefined}>
    <InnerHero
      title={title}
      description={description}
      visual={heroPanel}
      parents={[{ label: "Locations", href: locationsPath }]}
      current={{ label: name, href: locationPath(slug) }}
    >
      <div className="actions">
        <Link className="button location-detail-primary" data-cta="audit" href={auditContactPath}>
          Get a Free Marketing Audit
          {heroPanel && <ArrowRight size={18} aria-hidden="true" />}
        </Link>
        <WhatsAppLink className="button outline gap-2" message={message} />
      </div>
      {consultation ? <p className="area-coverage">Serving {manyata && "businesses near "}{name} from our <Link href={locationPath(yelahanka.slug)}>Yelahanka New Town office</Link>.</p> : !office && <>
        <p className="copy mt-4">We’ll review your website, Google visibility and enquiry flow, then suggest where to start.</p>
        <p className="copy mt-2">Based in Yelahanka New Town · Serving {name}</p>
      </>}
    </InnerHero>

    <section className="section location-detail-section" aria-labelledby="location-detail-problems-title">
      <div className={whitefield ? "shell whitefield-buyers" : office ? "shell yelahanka-challenges" : interactive || hsr ? "shell area-enquiries" : "shell"}>
        <div>
          <h2 id="location-detail-problems-title">
            {content.painHeading ?? `Why aren’t more customers in ${name} getting in touch?`}
            {office && <> <em>Can they find you?</em></>}
            {hebbal && <> <em>actual business?</em></>}
            {indiranagar && <> <em>Will they visit?</em></>}
            {hsr && <> <em>what have you learned?</em></>}
            {electronicCity && <> <em>three questions come first.</em></>}
            {koramangala && <> <em>What earns the second?</em></>}
            {manyata && <> <em>Three buying decisions.</em></>}
            {whitefield && <> <em>a buyer’s shortlist?</em></>}
          </h2>
          {office && <p className="copy yelahanka-intro">Getting attention is only part of the challenge. Customers also need a reason to choose you and an easy way to get in touch.</p>}
        </div>
        <ul className={whitefield ? "whitefield-criteria" : office ? "yelahanka-challenge-rows" : interactive || hsr ? "area-enquiry-steps" : "location-detail-checklist"}>
          {content.painPoints.map(([title, copy], index) => {
            const Icon = checklistIcons[index % checklistIcons.length] ?? Store;
            return <li key={title}>
              {groupedServices ? <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span> : <Icon size={34} aria-hidden="true" />}
              <h3>{title}</h3>
              <p className="copy">{copy}</p>
            </li>;
          })}
        </ul>
      </div>
    </section>

    <section className="section location-detail-section location-detail-industries-section" aria-labelledby="location-detail-checklist-title">
      <div className="shell">
        <h2 id="location-detail-checklist-title">{copy?.industries ?? (office ? <>Different businesses. <em>Different marketing needs.</em></> : <>Marketing ideas for businesses {slug === "manyata-tech-park" ? "near" : "in"} {name}</>)}</h2>
        {office && <p className="copy yelahanka-intro">A clinic needs appointments. A school needs admissions. A property developer needs site visits. Explore how marketing can support your business in Yelahanka.</p>}
        {interactive ? <div className="area-selector" role="radiogroup" aria-label="Choose your industry">
          {content.industries.map(([title, copy, question, metric], index) => (
            <Fragment key={title}>
              <input className="sr-only" type="radio" name={slug + "-industry"} id={`industry-${index}`} value={title}
                defaultChecked={index === 0} aria-describedby={`example-${index}`} />
              <label htmlFor={`industry-${index}`}>{title}<ArrowRight size={19} aria-hidden="true" /></label>
              <div className="area-example" id={`example-${index}`}>
                <span>Example enquiry</span>
                <h3>“{question}”</h3>
                <p>{copy}</p>
                <p><strong>What to track</strong> {metric}</p>
              </div>
            </Fragment>
          ))}
        </div> : groupedServices ? <div className="industry-ideas">
          {content.industries.map(([title, copy], index) => {
            const end = copy.indexOf("?") + 1;
            return <details key={title} name={`${slug}-industry`} open={index === 0}>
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

    <section className={`section location-detail-section location-detail-services${groupedServices ? " campaign-related-services" : ""}`} aria-labelledby="location-detail-services-title">
      <div className="shell">
        <h2 id="location-detail-services-title">{copy?.services ?? (office ? <>The right services for <em>your business goals.</em></> : <>Digital marketing services <em>{slug === "manyata-tech-park" ? "near" : "in"} {name}.</em></>)}</h2>
        {office && <p className="copy yelahanka-intro">Explore our digital marketing services in Yelahanka and choose a starting point based on what you want to achieve.</p>}

        <ul className={groupedServices ? "campaign-related-services-list" : "location-detail-featured location-detail-featured-grid"}>
          {featured.map(([id, copy, goal]) => {
            const Icon = serviceIcons[id];
            const service = siteConfig.services.find(item => item.id === id);
            const serviceName = id === "seo" && !whitefield && !electronicCity ? "Local SEO" : service?.name ?? id;
            if (groupedServices) return <li key={id}>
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
          {copy?.more ?? (office ? <>Beyond search <em>and websites.</em></> : "More services")}
        </h3>
        {office && <p className="copy location-services-intro">
          Reach new audiences, build customer relationships and manage enquiries with our branding, marketing and automation services.
        </p>}
        {hebbal && <p className="copy location-services-intro">Build trust with a consistent brand and website. Use your CRM to follow up on quotes and send booking reminders to customers who opt in.</p>}
        {groupedServices ? <div className="location-service-groups">
          {(manyata ? [
            { goal: "Get shortlisted", ids: ["seo", "branding-design"] },
            { goal: "Share your expertise", ids: ["social-media-marketing", "meta-ads"] },
            { goal: "Follow up with permission", ids: ["email-marketing", "whatsapp-marketing", "whatsapp-automation"] },
          ] : koramangala ? [
            { goal: "Get found nearby", ids: ["seo", "google-ads"] },
            { goal: "Improve the storefront", ids: ["branding-design", "website-development"] },
            { goal: "Manage repeat orders", ids: ["whatsapp-marketing", "whatsapp-automation", "custom-crm"] },
          ] : electronicCity ? [
            { goal: "Present your capabilities", ids: ["branding-design", "social-media-marketing"] },
            { goal: "Reconnect with buyers", ids: ["meta-ads", "email-marketing", "whatsapp-marketing"] },
            { goal: "Track open quotes", ids: ["whatsapp-automation", "custom-crm"] },
          ] : hsr ? [
            { goal: "Capture search demand", ids: ["seo", "google-ads"] },
            { goal: "Keep in touch", ids: ["social-media-marketing", "email-marketing", "whatsapp-marketing"] },
            { goal: "Manage follow-up", ids: ["whatsapp-automation", "custom-crm"] },
          ] : indiranagar ? [
            { goal: "Get found nearby", ids: ["seo", "google-ads"] },
            { goal: "Make booking easy", ids: ["website-development", "whatsapp-automation"] },
            { goal: "Invite customers back", ids: ["email-marketing", "whatsapp-marketing", "custom-crm"] },
          ] : whitefield ? [
            { goal: "Reach new buyers", ids: ["google-ads", "meta-ads"] },
            { goal: "Show your work", ids: ["branding-design", "social-media-marketing"] },
            { goal: "Follow up with prospects", ids: ["email-marketing", "whatsapp-marketing", "whatsapp-automation"] },
          ] : [
            { goal: hebbal ? "Build trust online" : "Reach new customers", ids: ["branding-design", "social-media-marketing", "meta-ads", "website-development"] },
            { goal: "Bring customers back", ids: ["email-marketing", "whatsapp-marketing"] },
            { goal: "Manage enquiries", ids: ["whatsapp-automation", "custom-crm"] },
          ]).map(({ goal, ids }) => (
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
        {groupedServices ? <div className="location-audit-panel">
          <div>
            <h2 id="location-detail-audit-title">{copy?.audit ?? heading}</h2>
            <p>{copy?.auditIntro ?? ("Get a free marketing audit to see where potential customers drop off and which changes to prioritise.")}</p>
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
      {groupedServices ? <ServiceFaq
        id="location-faq"
        heading={consultation ? <>Questions about <em>marketing {manyata ? "near" : "in"} {name}?</em></> : <>Your questions, <em>answered.</em></>}
        questions={questions}
        pricingLabel="Compare monthly plans"
      /> : <section className="section location-detail-section" aria-labelledby="location-faq-title">
      <div className="shell">
        <h2 id="location-faq-title">Questions about marketing in {name}</h2>
        <div className="faq-list mt-6">
          {questions.map(([question, answer]) => <details key={question}>
            <summary>{question}</summary>
            <p className="copy">{answer}</p>
          </details>)}
        </div>
      </div>
      </section>}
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
    </section> : consultation ? <section className="section location-detail-section" id="local-enquiry" aria-labelledby="location-detail-office-title">
      <div className="shell area-consultation">
        <div>
          <h2 id="location-detail-office-title">{copy?.contact ?? (<>Let’s discuss <em>your next campaign.</em></>)}</h2>
          <p className="copy">{copy?.contactIntro ?? ("Tell us what you offer in Hebbal, which neighbourhoods you serve and what you want customers to do next. We’ll help you choose where to start.")}</p>
          <p className="copy">Talk to us remotely or arrange a visit to our <Link className="underline" href={locationPath(yelahanka.slug)}>Yelahanka New Town office</Link>.</p>
          {hebbal && <p className="copy">Selling to corporate teams? Explore our <Link className="underline" href={locationPath("manyata-tech-park")}>B2B marketing services near Manyata Tech Park</Link>.</p>}
          {manyata && <p className="copy">Also serving local customers? See how we approach <Link className="underline" href={locationPath("hebbal")}>marketing in Hebbal</Link>.</p>}
          <div className="area-contact-icons">
            <WhatsAppLink branded className="button outline" message={message} />
            <a href={`tel:${businessPhone}`}><span><Phone size={20} aria-hidden="true" /></span><span>{businessPhoneLabel}</span></a>
          </div>
        </div>
        <ContactForm location={`${slug}_consultation`} submitLabel="Send my enquiry" />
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
  </>;
}
