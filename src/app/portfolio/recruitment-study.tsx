import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/inner-page";
import { featuredWork, workPath } from "@/data/client-work";
import { servicePath } from "@/data/route-slugs";
import { StudyFooter } from "./study-footer";
import { RecruitmentVisual } from "./project-card";
import "./portfolio.css";

const work = featuredWork;
const website = work.website!.href;

export function RecruitmentStudy() {
  return <article className="folio">
    <div className="shell">
      <Breadcrumbs parents={[{ label: "Portfolio", href: "/portfolio/" }]} current={{ label: work.name, href: workPath(work.id) }} />
      <header className="folio-study" id="overview">
        <div>
          <p className="kicker">Recruitment &amp; staffing &nbsp; / &nbsp; Case study</p>
          <h1>Teammates <em>HR Solutions</em></h1>
          <p>Job seekers want to find a role. Employers want to fill one. We built a website for both audiences and managed paid advertising and social media for the recruitment firm.</p>
          <a className="button" href={website}>Visit the live website <ArrowUpRight aria-hidden size={18} /></a>
        </div>
        <RecruitmentVisual />
      </header>
      <section className="folio-story" id="focus">
        <div>
          <p className="kicker">The brief</p>
          <h2>One homepage. <em>Two decisions.</em></h2>
        </div>
        <div id="approach">
          <p>The first decision on a recruitment website is simple. Are you looking for work or hiring someone? Teammates puts both choices on the opening screen, so visitors can go straight to the task that brought them there.</p>
          <a href={website + "jobs"}><strong>Find Jobs</strong> Browse openings as a candidate <ArrowUpRight aria-hidden /></a>
          <a href={website + "contact-us"}><strong>Hire Talent</strong> Contact the recruitment team <ArrowUpRight aria-hidden /></a>
        </div>
      </section>
      <section id="delivery" className="folio-delivery">
        <p className="kicker brand-label">What Ortix Digital delivered</p>
        <h2>Beyond the <em>homepage</em></h2>
        <div>
          <section><span>01</span><h3><Link href={servicePath("website-development")}>Website development</Link></h3><p>We built the public site. It gives candidates a place to explore jobs and employers a way to start a hiring conversation.</p></section>
          <section><span>02</span><h3>Paid advertising</h3><p>We ran paid campaigns to introduce Teammates and its recruitment services to new audiences.</p></section>
          <section><span>03</span><h3><Link href={servicePath("social-media-marketing")}>Social media</Link></h3><p>We managed the company&rsquo;s social channels, giving people another way to discover and follow Teammates.</p></section>
        </div>
      </section>
      <StudyFooter work={work} heading={<>Who needs to find <em>your services?</em></>} />
    </div>
  </article>;
}
