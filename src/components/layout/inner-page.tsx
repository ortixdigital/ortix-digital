import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, type Crumb } from "@/lib/schema";

export function Breadcrumbs({ current, parents = [] }: { current: Crumb; parents?: Crumb[] }) {
  const previous = [{ label: "Home", href: "/" }, ...parents];
  return <>
    <nav aria-label="Breadcrumb"><ol className="breadcrumb">{previous.map(({ label, href }) => <li key={href}><Link href={href}>{label}</Link><span className="ml-2" aria-hidden="true">/</span></li>)}<li aria-current="page">{current.label}</li></ol></nav>
    <JsonLd data={breadcrumbSchema(previous, current)} />
  </>;
}

export function InnerHero({ title, description, current, parents = [], visual, eyebrow, children }: { title: ReactNode; description: ReactNode; current: Crumb; parents?: Crumb[]; visual?: ReactNode; eyebrow?: string; children?: ReactNode }) {
  return <section className="section inner-hero dark"><div className="shell">
    <Breadcrumbs current={current} parents={parents} />
    <div className={visual ? "inner-hero-split" : undefined}>
      <div>{eyebrow && <p className={eyebrow.includes("Ortix Digital") ? "kicker brand-label" : "kicker"}>{eyebrow}</p>}<h1>{title}</h1><p className="copy">{description}</p>{children}</div>
      {visual}
    </div>
  </div></section>;
}
