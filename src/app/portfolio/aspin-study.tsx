import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/inner-page";
import { workPath, type Work } from "@/data/client-work";
import { servicePath } from "@/data/route-slugs";
import { AspinVisual } from "./project-card";
import { StudyFooter } from "./study-footer";
import "./portfolio.css";

export function AspinStudy({ work }: { work: Work }) {
  const website = work.website!.href;
  return <article className="folio">
    <div className="shell">
      <Breadcrumbs parents={[{ label: "Portfolio", href: "/portfolio/" }]} current={{ label: work.name, href: workPath(work.id) }} />
      <header className="folio-study" id="overview">
        <div>
          <p className="kicker">Online education &nbsp; / &nbsp; Case study</p>
          <h1>Aspin <em>Abacus</em></h1>
          <p>How does a parent choose between Abacus, Vedic Maths and Phonics? We built Aspin&rsquo;s website to help families explore the classes and request a free demo. We also managed the academy&rsquo;s social media.</p>
          <a className="button" href={website}>Visit Aspin Abacus <ArrowUpRight aria-hidden size={18} /></a>
        </div>
        <AspinVisual preload />
      </header>
      <section className="folio-story" id="focus">
        <div>
          <p className="kicker">The brief</p>
          <h2>From a parent&rsquo;s first question <em>to a demo class.</em></h2>
        </div>
        <div id="approach">
          <p>A family exploring classes for the first time might want to see what children learn. A parent who already knows the programme may be ready to talk to a teacher. The homepage names the subjects and puts the demo invitation alongside them.</p>
          <a href={website + "abacus/"}><strong>Explore</strong> See how the Abacus programme works <ArrowUpRight aria-hidden /></a>
          <a href={website + "contact-us/"}><strong>Enquire</strong> Request a free demo class <ArrowUpRight aria-hidden /></a>
        </div>
      </section>
      <section id="delivery" className="folio-delivery aspin-delivery">
        <p className="kicker brand-label">What Ortix Digital delivered</p>
        <h2>How families <em>discover Aspin</em></h2>
        <div>
          <section><span>01</span><h3><Link href={servicePath("social-media-marketing")}>Social media management</Link></h3><p>We managed Aspin&rsquo;s social channels so families could discover the academy while browsing their feeds. A parent could start with a subject of interest and then explore the full range of classes on the website.</p></section>
          <section><span>02</span><h3><Link href={servicePath("website-development")}>Website development</Link></h3><p>We built the website around the academy&rsquo;s programmes. The Abacus page explains the learning path, while the homepage gives parents a direct route to the demo enquiry form on desktop and mobile.</p></section>
        </div>
      </section>
      <StudyFooter work={work} heading={<>How do families find <em>your classes?</em></>} />
    </div>
  </article>;
}
