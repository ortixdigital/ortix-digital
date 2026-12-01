import { servicePath } from "@/data/route-slugs";
import Image from "next/image";
import Link from "next/link";
import { ConceptGrid } from "@/components/home/visuals";
import { InnerHero } from "@/components/layout/inner-page";
import { pageMetadata } from "@/lib/seo";

const description = "See how Ortix Digital built its responsive website, then browse illustrative projects covering brand identity, web design, social media and Meta Ads creative.";
export const metadata = pageMetadata("Digital Marketing Portfolio & Case Study | ORTIX DIGITAL", description, "/portfolio/");

const clientWork = [{
  title: "TODO_REPLACE: approved project title",
  industry: "TODO_REPLACE: client industry",
  scope: "TODO_REPLACE: work completed for the client",
  result: "TODO_REPLACE: approved measured result, baseline and reporting period",
}].filter(project => Object.values(project).every(value => value.trim() && !value.includes("TODO_REPLACE")));

export default function PortfolioPage() {
  return <>
    <InnerHero title="Digital Marketing and Design Portfolio" description={description} current={{ label: "Portfolio", href: "/portfolio/" }} />
    <section className="section" id="case-studies">
      <article className="shell prose-site">
        <p className="kicker">In-house case study</p>
        <h2>Building the ORTIX DIGITAL Website</h2>
        <p className="copy">Website development and on-page SEO</p>
        <Image
          className="mt-6 h-auto w-full rounded-xl"
          src="/brand/portfolio/ortix-website-case-study.webp"
          alt="The Ortix Digital homepage at desktop and mobile screen widths"
          width={1280}
          height={720}
          sizes="(max-width: 800px) calc(100vw - 40px), 760px"
        />
        <h3 className="mt-6">The brief</h3>
        <p className="copy mt-2">Build a site that explains our services to businesses in Bengaluru and makes it easy to request a consultation from a phone or desktop.</p>
        <h3 className="mt-6">What we built</h3>
        <p className="copy mt-2">We created a responsive homepage, individual service pages with distinct search topics, and a consultation form with server-side validation. The homepage uses custom SVG icons so visitors can scan the services quickly.</p>
        <h3 className="mt-6">What we verified</h3>
        <p className="copy mt-2">Local checks confirmed that the service pages and internal links responded and that a valid test enquiry prepared a WhatsApp message for the business number.</p>
        <Link className="text-link mt-4" href={servicePath("website-development")}>Explore Website Development</Link>
      </article>
    </section>
    {clientWork.length > 0 && <section className="section" aria-labelledby="client-work-title">
      <div className="shell">
        <h2 id="client-work-title">Client Work</h2>
        <div className="cards mt-6">
          {clientWork.map(project => <article className="service-card" key={project.title}>
            <h3>{project.title}</h3>
            <p className="copy mt-2">{project.industry}</p>
            <p className="copy mt-2">{project.scope}</p>
            <p className="copy mt-2">{project.result}</p>
          </article>)}
        </div>
      </div>
    </section>}
    <section className="section paper" id="concept-showcase">
      <div className="shell">
        <h2>Concept Showcase</h2>
        <p className="copy mt-4 mb-8">Illustrative work across branding, web design, social media, and Meta Ads.</p>
        <ConceptGrid />
        <Link className="button" href="/contact/">Start Your Project</Link>
      </div>
    </section>
  </>;
}
