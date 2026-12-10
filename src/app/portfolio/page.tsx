import Link from "next/link";
import { WorkVisual } from "@/components/home/client-work";
import { InnerHero } from "@/components/layout/inner-page";
import { clientWork, workPath } from "@/data/client-work";
import { pageMetadata } from "@/lib/seo";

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
    <InnerHero title="Digital Marketing & Website Portfolio" description={description} current={{ label: "Portfolio", href: path }}>
      <div className="actions">
        <Link className="button" href="#case-studies">View Case Studies</Link>
        <Link className="button outline" href="/contact/">Discuss Your Project</Link>
      </div>
    </InnerHero>
    <section className="section" id="case-studies" aria-labelledby="projects-heading">
      <div className="shell" id="concept-showcase">
        <h2 id="projects-heading">Project Case Studies</h2>
        <ul className="actions" aria-label="Jump to a project">
          {clientWork.map(({ id, name }) => <li key={id}><Link className="button outline" href={`#${id}`}>{name}</Link></li>)}
        </ul>
        {clientWork.map(work => <article className="work-detail split" key={work.id} id={work.id} aria-labelledby={`${work.id}-title`}>
          <div>
            <h3 id={`${work.id}-title`}>{work.name}</h3>
            {work.credits && <p className="mt-2">{work.credits}</p>}
            {!work.credits && <p className="copy mt-4">{work.summary}</p>}
            <Link className="button outline mt-4" href={workPath(work.id)}>View {work.name} Case Study</Link>
          </div>
          <WorkVisual work={work} sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1320px) 48vw, 620px" />
        </article>)}
        <Link className="button mt-8" href="/contact/">Discuss Your Project</Link>
      </div>
    </section>
  </>;
}
