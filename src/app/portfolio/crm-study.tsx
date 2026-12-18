import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/inner-page";
import { featuredWork, workPath, type Work } from "@/data/client-work";
import { servicePath } from "@/data/route-slugs";
import { CrmVisual } from "./crm-visual";
import { StudyFooter } from "./study-footer";
import "./portfolio.css";

export function CrmStudy({ work }: { work: Work }) {
  return <article className="folio">
    <div className="shell">
      <Breadcrumbs parents={[{ label: "Portfolio", href: "/portfolio/" }]} current={{ label: work.name, href: workPath(work.id) }} />
      <header className="folio-study" id="overview">
        <div>
          <p className="kicker">TeamMates HR Solutions</p>
          <h1>Recruitment <em>CRM</em></h1>
          <p>{work.overview}</p>
          <a className="button" href="#delivery">Explore the workspace <ArrowDown size={18} aria-hidden /></a>
        </div>
        <CrmVisual />
      </header>
      <section className="folio-story" id="focus">
        <div>
          <p className="kicker">The brief</p>
          <h2>Who needs <em>a follow-up?</em></h2>
        </div>
        <div id="approach">
          <p>{work.focus} {work.approach}</p>
          <Link href={workPath(featuredWork.id)}><strong>Website</strong> See how candidates find TeamMates <ArrowUpRight aria-hidden /></Link>
          <Link href={servicePath("custom-crm")}><strong>CRM</strong> Explore custom CRM development <ArrowUpRight aria-hidden /></Link>
        </div>
      </section>
      <section id="delivery" className="folio-delivery">
        <p className="kicker brand-label">What Ortix Digital delivered</p>
        <h2>From an open role <em>to a new hire</em></h2>
        <div>
          <section><span>01</span><h3>Clients and vacancies</h3><p>Recruiters can add a job from the dashboard, check open vacancies and switch between client records, jobs and internships.</p></section>
          <section><span>02</span><h3>Applications and interviews</h3><p>The workspace separates Meta leads, candidate records and applications. The dashboard shows upcoming interviews alongside interviews awaiting feedback.</p></section>
          <section><span>03</span><h3>Placements and reporting</h3><p>Separate views for placements and joined candidates help the team distinguish an offer from a confirmed start. Reports and data exports support further review.</p></section>
        </div>
      </section>
      <StudyFooter work={work} heading={<>What does your team <em>track every day?</em></>} />
    </div>
  </article>;
}
