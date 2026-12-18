import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/inner-page";
import { workPath, type Work } from "@/data/client-work";
import { servicePath } from "@/data/route-slugs";
import { HavensVisual } from "./project-card";
import { StudyFooter } from "./study-footer";
import "./portfolio.css";

const services = [
  ["Build", "Construction services", "construction-services-bangalore"],
  ["Design", "Interior design", "interior-design-bangalore"],
  ["Manage", "Property management", "property-management-bangalore"],
];

export function HavensStudy({ work }: { work: Work }) {
  const website = work.website!.href;
  return <article className="folio">
    <div className="shell">
      <Breadcrumbs parents={[{ label: "Portfolio", href: "/portfolio/" }]} current={{ label: work.name, href: workPath(work.id) }} />
      <header className="folio-study" id="overview">
        <div>
          <p className="kicker">Property services &nbsp; / &nbsp; Bangalore</p>
          <h1>Hidden <em>Havens</em></h1>
          <p>A homeowner planning a build and an investor looking for someone to manage a property arrive with different questions. We built the Hidden Havens website to give each a clear place to start.</p>
          <a className="button" href={website}>Visit Hidden Havens <ArrowUpRight aria-hidden size={18} /></a>
        </div>
        <HavensVisual preload />
      </header>
      <section className="folio-story" id="focus">
        <div>
          <p className="kicker">The brief</p>
          <h2>What stage is <em>your property at?</em></h2>
        </div>
        <div id="approach">
          <p>Some visitors have a plot and a building plan. Others have the keys to a finished home. The homepage introduces the three services together, then gives each a dedicated page. Explore them on the live site.</p>
          {services.map(([stage, label, path]) => <a key={path} href={website + path}>
            <strong>{stage}</strong> {label} <ArrowUpRight aria-hidden />
          </a>)}
        </div>
      </section>
      <section id="delivery" className="folio-delivery">
        <p className="kicker brand-label">What Ortix Digital delivered</p>
        <h2>From the first view <em>to an enquiry</em></h2>
        <div>
          <section><span>01</span><h3>Property in focus</h3><p>A full-width video introduces the homes behind the services. The opening headline names Bangalore and the three areas of work so visitors can check the fit at a glance.</p></section>
          <section><span>02</span><h3>Direct navigation</h3><p>Each service has its own link in the desktop menu. An owner who needs ongoing management can go straight there without browsing construction or interior projects.</p></section>
          <section><span>03</span><h3>Mobile enquiries</h3><p>On a phone, the website keeps Call Now and WhatsApp together at the bottom of the screen. Visitors can choose a conversation or a message without searching for contact details.</p></section>
        </div>
        <Link className="text-link mt-6" href={servicePath("website-development")}>Explore website development <ArrowUpRight size={17} aria-hidden /></Link>
      </section>
      <StudyFooter work={work} heading={<>How will visitors find <em>the right service?</em></>} />
    </div>
  </article>;
}
