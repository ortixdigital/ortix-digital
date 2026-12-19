import { CrmStudy } from "../crm-study";
import { VarnamStudy } from "../varnam-study";
import { HavensStudy } from "../havens-study";
import { AspinStudy } from "../aspin-study";
import { RecruitmentStudy } from "../recruitment-study";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WorkVisual, workServiceName } from "@/components/home/client-work";
import { InnerHero } from "@/components/layout/inner-page";
import { JsonLd } from "@/components/JsonLd";
import { clientWork, featuredWork, workPath } from "@/data/client-work";
import { servicePath } from "@/data/route-slugs";
import { pageMetadata } from "@/lib/seo";
import { creativeWorkSchema, schemaEntityRef, webPageSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return clientWork.map(({ id }) => ({ slug: id }));
}

async function findWork(params: Props["params"]) {
  const { slug } = await params;
  return clientWork.find(item => item.id === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const work = await findWork(params);
  if (work.id === "hidden-havens") return pageMetadata(work.metaTitle, work.metaDescription, workPath(work.id), false, {
    src: "/brand/portfolio/hidden-havens-desktop.webp", width: 1425, height: 850, alt: "Hidden Havens property services homepage",
  });
  if (work.id === "aspin-abacus") return pageMetadata(work.metaTitle, work.metaDescription, workPath(work.id), false, {
    src: "/brand/portfolio/aspin-desktop.webp", width: 1425, height: 695, alt: "Aspin Abacus online classes homepage",
  });
  if (work.id === featuredWork.id) return pageMetadata(work.metaTitle, work.metaDescription, workPath(work.id), false, {
    src: "/brand/portfolio/teammates-desktop.webp", width: 1425, height: 850, alt: "Teammates HR Solutions recruitment homepage",
  });
  return pageMetadata(work.metaTitle, work.metaDescription, workPath(work.id), false, {
    src: `/brand/portfolio/${work.id}.webp`,
    width: 960,
    height: 720,
    alt: work.imageAlt,
  });
}

export default async function CaseStudy({ params }: Props) {
  const work = await findWork(params);
  const path = workPath(work.id);
  const structuredData = <>
    <JsonLd data={webPageSchema(path, work.name, work.summary, {
      mainEntity: schemaEntityRef(path, "creativework"),
    })} />
    <JsonLd data={creativeWorkSchema(work, path)} />
  </>;

  if (work.id === "custom-crm") return <>{structuredData}<CrmStudy work={work} /></>;
  if (work.id === "tata-varnam") return <>{structuredData}<VarnamStudy work={work} /></>;
  if (work.id === "hidden-havens") return <>{structuredData}<HavensStudy work={work} /></>;
  if (work.id === featuredWork.id) return <>{structuredData}<RecruitmentStudy /></>;
  if (work.id === "aspin-abacus") return <>{structuredData}<AspinStudy work={work} /></>;

  return <>
    {structuredData}
    <InnerHero
      title={work.name}
      description={work.summary}
      eyebrow="Case study"
      parents={[{ label: "Portfolio", href: "/portfolio/" }]}
      current={{ label: work.name, href: workPath(work.id) }}
      visual={<WorkVisual work={work} sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1320px) 48vw, 620px" />}
    >
      <div className="actions">
        <Link className="button outline" href="#delivery">See What Ortix Digital Delivered</Link>
        <Link className="button" href="/contact/">Discuss Your Project</Link>
      </div>
    </InnerHero>
    <section className="section case-study-body" aria-label="Case study details">
      <div className="shell case-study-layout">
        <nav className="case-study-nav" aria-label="On this page">
          <ul>
            <li><a href="#overview">Overview</a></li>
            <li><a href="#focus">Project focus</a></li>
            <li><a href="#approach">Our approach</a></li>
            <li><a href="#delivery">What Ortix Digital delivered</a></li>
          </ul>
        </nav>
        <div className="prose-site copy">
          <h2 id="overview">Overview</h2>
          {work.credits && <p><strong>{work.credits}</strong></p>}
          <p>{work.overview}</p>
          <h2 id="focus">Project Focus</h2>
          <p>{work.focus}</p>
          <h2 id="approach">Our Approach</h2>
          <p>{work.approach}</p>
          <h2 id="delivery">What Ortix Digital Delivered</h2>
          <dl className="case-study-deliverables">
            {work.scope.map(({ service, description }) => <div key={service}>
              <dt>{service === "paid-ads" ? workServiceName(service) : <Link className="underline" href={servicePath(service)}>{workServiceName(service)}</Link>}</dt>
              <dd>{description}</dd>
            </div>)}
          </dl>
          {work.website && <a className="text-link mt-4" href={work.website.href}>{work.website.label}</a>}
        </div>
      </div>
    </section>
    <section className="section work-showcase" aria-labelledby="related-work">
      <div className="shell">
        <h2 id="related-work">Explore More Projects</h2>
        <ul className="actions">
          {clientWork.filter(item => item.id !== work.id).map(item => <li key={item.id}>
            <Link className="button outline" href={workPath(item.id)}>{item.name}</Link>
          </li>)}
        </ul>
      </div>
    </section>
  </>;
}
