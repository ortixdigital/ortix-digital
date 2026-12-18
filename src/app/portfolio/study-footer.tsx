import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { clientWork, type Work } from "@/data/client-work";
import { ProjectCard } from "./project-card";

export function StudyFooter({ work, heading }: { work: Work; heading: ReactNode }) {
  return <>
    <section className="folio-contact">
      <h2>{heading}</h2>
      <Link className="button" href="/contact/" data-cta="consultation">Discuss your project <ArrowUpRight size={18} aria-hidden /></Link>
    </section>
    <section className="folio-more">
      <h2 id="related-work">More <em>case studies</em></h2>
      <div className="folio-grid">{clientWork.filter(item => item.id !== work.id).map(item => <ProjectCard key={item.id} work={item} />)}</div>
    </section>
  </>;
}
