import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { clientWork, featuredWork, workPath, type Work } from "@/data/client-work";
import { siteConfig } from "@/lib/siteConfig";
import "./client-work.css";

export function workServiceName(service: Work["scope"][number]["service"]) {
  return service === "paid-ads" ? "Paid Advertising" : siteConfig.services.find(item => item.id === service)?.name;
}

export function WorkVisual({ work, sizes }: { work: Work; sizes: string }) {
  return <figure className="work-visual">
    <Image src={`/brand/portfolio/${work.id}.webp`} alt={work.imageAlt} width={960} height={720} sizes={sizes} />
  </figure>;
}

export function FeaturedClientWork() {
  const supportingWork = clientWork.filter(({ id }) => id === "aspin-abacus" || id === "tata-varnam");

  return <section className="section work-showcase" id="featured-work" aria-labelledby="featured-work-title">
    <div className="shell">
      <h2 id="featured-work-title">Digital Marketing & Website Projects</h2>
      <article className="work-feature mt-8">
        <div className="work-feature-copy">
          <h3>{featuredWork.name}</h3>
          <p className="copy">{featuredWork.summary}</p>
          <ul className="work-services" aria-label="Services delivered">
            {featuredWork.scope.map(({ service }) => <li key={service}>{workServiceName(service)}</li>)}
          </ul>
          <Link className="button" href={workPath(featuredWork.id)}>View Teammates HR Solutions Case Study <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
        <WorkVisual work={featuredWork} sizes="(max-width: 767px) calc(100vw - 40px), 55vw" />
      </article>
      <div className="work-support">
        {supportingWork.map(work => <article key={work.id}>
          <WorkVisual work={work} sizes="(max-width: 767px) calc(100vw - 40px), 48vw" />
          <div className="work-support-copy">
            <h3>{work.name}</h3>
            <p className="copy">{work.summary}</p>
            <Link className="text-link" href={workPath(work.id)}>View {work.name} Case Study <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </article>)}
      </div>
      <Link className="button outline mt-8" href="/portfolio/">View All Projects <ArrowRight size={18} aria-hidden="true" /></Link>
    </div>
  </section>;
}
