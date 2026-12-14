import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { WorkVisual, workServiceName } from "@/components/home/client-work";
import { InnerHero } from "@/components/layout/inner-page";
import { clientWork, featuredWork, workPath } from "@/data/client-work";
import { pageMetadata } from "@/lib/seo";
import "./portfolio.css";

const path = "/portfolio/";
const description = "Explore Ortix Digital’s client work in website development, paid advertising, social media and custom CRM, with a breakdown of what each project covered.";
export const metadata = pageMetadata("Digital Marketing & Website Portfolio | ORTIX DIGITAL", description, path, false, {
  src: "/brand/portfolio/teammates-hr-solutions.webp",
  width: 960,
  height: 720,
  alt: "Illustration of a recruitment website on a desktop and phone",
});

export default function PortfolioPage() {
  return <>
    <div className="portfolio-hero">
      <InnerHero
        title={<>Website and digital marketing <em>case studies.</em></>}
        eyebrow="Ortix Digital Portfolio"
        description="Explore what Ortix Digital built and managed for clients, from websites and paid campaigns to social media and custom CRM. Each case study explains the brief, our role, and what we delivered."
        current={{ label: "Portfolio", href: path }}
        visual={<WorkVisual work={featuredWork} sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1320px) calc(48vw - 20px), 616px" preload />}
      >
        <div className="actions">
          <Link className="button" href="#case-studies">Explore Case Studies</Link>
          <Link className="button outline" href="/contact/">Discuss Your Project</Link>
        </div>
      </InnerHero>
    </div>
    <section className="section portfolio-projects" id="case-studies" aria-labelledby="projects-heading">
      <div className="shell" id="concept-showcase">
        <p className="kicker">Project Case Studies</p>
        <h2 className="section-title" id="projects-heading">The work. <em>The thinking behind it.</em></h2>
        <div className="portfolio-project-grid">
          {clientWork.map(work => {
            const featured = work.id === featuredWork.id;

            return <article className={`portfolio-project${featured ? " portfolio-project-featured" : ""}`} key={work.id} id={work.id} aria-labelledby={`${work.id}-title`}>
              <WorkVisual
                work={work}
                sizes={featured
                  ? "(max-width: 767px) calc(100vw - 40px), (max-width: 1320px) 58vw, 730px"
                  : "(max-width: 767px) calc(100vw - 40px), (max-width: 1320px) calc(50vw - 38px), 620px"}
              />
              <div className="portfolio-project-copy">
                {featured && <p className="portfolio-project-label">Featured Project</p>}
                <h3 id={`${work.id}-title`}>{work.name}</h3>
                {work.credits && <p className="portfolio-project-credit">{work.credits}</p>}
                <p className="copy">{work.summary}</p>
                <ul className="portfolio-project-services" aria-label="Services in this case study">
                  {work.scope.map(({ service }) => <li key={service}>{workServiceName(service)}</li>)}
                </ul>
                <Link className="button outline portfolio-project-link" href={workPath(work.id)} aria-label={`View ${work.name} case study`}>
                  View Case Study <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </article>;
          })}
        </div>
        <section className="portfolio-project-cta dark cta-row" id="discuss-your-project" aria-labelledby="portfolio-project-cta-title">
          <div>
            <h2 id="portfolio-project-cta-title">Have a similar project in mind?</h2>
            <p className="copy">Tell us what you’re planning, whether it’s a website, a paid campaign, or a better way to manage enquiries. We’ll discuss the scope and where to start.</p>
          </div>
          <Link className="button" data-cta="consultation" href="/contact/">Discuss Your Project</Link>
        </section>
      </div>
    </section>
  </>;
}
