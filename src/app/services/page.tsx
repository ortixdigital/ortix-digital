import { SignalServiceIcon } from "@/components/home/signal-service-icon";
import { InnerHero } from "@/components/layout/inner-page";
import { JsonLd } from "@/components/JsonLd";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { servicesDirectoryPath } from "@/data/navigation";
import { auditContactPath, servicePath } from "@/data/route-slugs";
import { serviceCategories, services } from "@/data/services";
import { pageMetadata } from "@/lib/seo";
import { itemListSchema, schemaEntityRef, webPageSchema } from "@/lib/schema";
import "./services-directory.css";

const description = "Explore Ortix Digital’s marketing services in Bangalore, from SEO and paid ads to website design, branding, WhatsApp automation and custom CRM development.";
const pageName = "Digital Marketing Services in Bangalore | Ortix Digital";
const path = servicesDirectoryPath;
const serviceItems = services.map(({ slug, title }) => ({
  name: title,
  path: servicePath(slug),
  fragment: "service",
}));

const categories = [
  { id: "marketing", title: "Marketing", summary: "Reach people through search, advertising, social media, email and WhatsApp campaigns." },
  { id: "web", title: "Web & Branding", summary: "Give customers a clear picture of your business and an easy way to get in touch." },
  { id: "automation", title: "Automation & CRM", summary: "Help your team respond to enquiries, assign leads and keep track of follow-ups." },
] as const;

export const metadata = pageMetadata(pageName, description, path);

export default function ServicesPage() {
  return <>
    <JsonLd data={webPageSchema(path, pageName, description, {
      pageTypes: ["CollectionPage"],
      mainEntity: schemaEntityRef(path, "itemlist"),
    })} />
    <JsonLd data={itemListSchema(path, serviceItems)} />
    <div className="services-directory-hero">
      <InnerHero
        title={<>Digital marketing services for <em>Bangalore businesses.</em></>}
        eyebrow="Ortix Digital Services"
        description="Choose support for the part of your marketing you want to improve, from reaching customers through search and ads to building your website and following up on enquiries."
        current={{ label: "Services", href: servicesDirectoryPath }}
      >
        <div className="actions">
          <Link className="button" href="#services-directory">Explore Services</Link>
          <Link className="button outline" data-cta="audit" href={auditContactPath}>Get a Free Marketing Audit</Link>
        </div>
      </InnerHero>
    </div>
    <section className="section services-directory" id="services-directory" aria-labelledby="services-directory-title">
      <div className="shell">
        <p className="kicker">Explore Our Services</p>
        <h2 id="services-directory-title">Find the service that fits <em>your next step.</em></h2>
        <nav className="services-directory-jumps" aria-label="Service categories">
          {categories.map(({ id, title }) => (
            <a href={`#services-${id}`} key={id}>{title} <ArrowDown size={15} aria-hidden="true" /></a>
          ))}
        </nav>
        <div className="services-directory-groups">
          {categories.map(({ id, title, summary }) => (
            <section className="services-directory-group" id={`services-${id}`} aria-labelledby={`services-${id}-title`} key={id}>
              <div className="services-directory-group-copy">
                <h3 id={`services-${id}-title`}>{title}</h3>
                <p className="copy">{summary}</p>
              </div>
              <ul className="services-directory-grid" role="list">
                {services.filter(({ slug }) => serviceCategories[slug] === id).map(({ slug, title, shortDescription }) => (
                  <li key={slug}>
                    <Link className="services-directory-card" href={servicePath(slug)}>
                      <span className="services-directory-icon"><SignalServiceIcon service={slug} /></span>
                      <div><h4>{title}</h4><p className="copy">{shortDescription}</p></div>
                      <ArrowUpRight className="services-directory-arrow" size={19} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
    <section className="section services-directory services-directory-help" id="choose-a-service" aria-labelledby="choose-a-service-title">
      <div className="shell services-directory-help-grid">
        <div>
          <p className="kicker">Choosing a Service</p>
          <h2 id="choose-a-service-title">Start with <em>what needs to change.</em></h2>
          <div className="services-directory-scenarios">
            <div>
              <h3>Too few customers find you</h3>
              <p className="copy">Use <Link href={servicePath("seo")}>SEO services</Link> to improve visibility over time, or <Link href={servicePath("google-ads")}>Google Ads management</Link> to test an offer with people already searching.</p>
            </div>
            <div>
              <h3>Customers have trouble enquiring</h3>
              <p className="copy">Start with <Link href={servicePath("website-development")}>website development</Link> if visitors struggle to understand your offer or contact you on mobile.</p>
            </div>
            <div>
              <h3>Enquiries are getting missed</h3>
              <p className="copy">Use <Link href={servicePath("whatsapp-automation")}>WhatsApp automation</Link> for initial replies and routing, or <Link href={servicePath("custom-crm")}>custom CRM development</Link> to assign leads and track follow-ups.</p>
            </div>
          </div>
        </div>
        <aside className="services-directory-audit">
          <h3>Need help choosing?</h3>
          <p className="copy">Tell us where you’re getting stuck. We’ll look at how customers find and contact you, then suggest where to start.</p>
          <div className="actions services-directory-audit-actions">
            <Link className="button" data-cta="audit" href={auditContactPath}>Get a Free Marketing Audit</Link>
            <Link className="button outline" href="/pricing/">Compare Monthly Plans</Link>
          </div>
        </aside>
      </div>
    </section>
  </>;
}
