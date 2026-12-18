import { CrmVisual } from "./crm-visual";
import { CampaignCard } from "./campaign-card";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { WorkVisual, workServiceName } from "@/components/home/client-work";
import { featuredWork, workPath, type Work } from "@/data/client-work";

export function RecruitmentVisual() {
  return <figure className="folio-devices">
    <Image src="/brand/portfolio/teammates-desktop.webp" width={1425} height={850} sizes="(max-width: 800px) 78vw, 49vw" alt="Teammates homepage with Find Jobs and Hire Talent links" preload />
    <Image src="/brand/portfolio/teammates-mobile.webp" width={375} height={850} sizes="(max-width: 800px) 18vw, 12vw" alt="Teammates mobile recruitment homepage" />
  </figure>;
}

export function AspinVisual({ preload = false }: { preload?: boolean }) {
  return <figure className="folio-devices aspin-devices">
    <Image src="/brand/portfolio/aspin-desktop.webp" width={1425} height={695} sizes="(max-width: 800px) 78vw, 44vw" alt="Aspin Abacus homepage showing online classes and the free demo link" preload={preload} />
    <Image src="/brand/portfolio/aspin-mobile.webp" width={375} height={810} sizes="(max-width: 800px) 18vw, 12vw" alt="Mobile view of the Aspin Abacus course introduction" />
  </figure>;
}

export function HavensVisual({ preload = false }: { preload?: boolean }) {
  return <figure className="folio-devices havens-devices">
    <Image src="/brand/portfolio/hidden-havens-desktop.webp" width={1425} height={850} sizes="(max-width: 800px) 78vw, 44vw" alt="Hidden Havens homepage introducing property services in Bangalore" preload={preload} />
    <Image src="/brand/portfolio/hidden-havens-mobile.webp" width={375} height={850} sizes="(max-width: 800px) 18vw, 12vw" alt="Mobile homepage with call and WhatsApp options along the bottom" />
  </figure>;
}

function ProjectVisual({ work }: { work: Work }) {
  if (work.id === "custom-crm") return <CrmVisual />;
  if (work.id === "tata-varnam" && process.env.NODE_ENV === "development") return <CampaignCard />;
  if (work.id === featuredWork.id) return <RecruitmentVisual />;
  if (work.id === "aspin-abacus") return <AspinVisual />;
  if (work.id === "hidden-havens") return <HavensVisual />;
  return <div className="folio-art">
    <WorkVisual work={work} sizes="(max-width: 800px) 100vw, 48vw" />
    <span>Project illustration</span>
  </div>;
}

export function ProjectCard({ work }: { work: Work }) {
  const featured = work.id === featuredWork.id;
  return <article className={featured ? "folio-card folio-feature" : "folio-card"} id={work.id}>
    <ProjectVisual work={work} />
    <div className="folio-caption">
      {featured && <p className="kicker">Featured case study</p>}
      <h3><Link href={workPath(work.id)}>{work.name}<ArrowUpRight aria-hidden /></Link></h3>
      <p>{featured ? "One recruitment website with separate paths for people looking for work and businesses looking to hire." : work.credits ?? work.summary}</p>
      <ul>{work.scope.map(({ service }) => <li key={service}>{workServiceName(service)}</li>)}</ul>
      {featured && <span className="folio-read">Read case study &rarr;</span>}
    </div>
  </article>;
}
