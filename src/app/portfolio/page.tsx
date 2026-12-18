import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/inner-page";
import { pageMetadata } from "@/lib/seo";
import { ProjectIndex } from "./project-index";
import "./portfolio.css";

const path = "/portfolio/";
const description = "Explore Ortix Digital's website development, paid advertising, social media and CRM projects, including recruitment work for Teammates HR Solutions.";
export const metadata = pageMetadata("Digital Marketing & Website Portfolio | Ortix Digital", description, path, false, {
  src: "/brand/portfolio/teammates-desktop.webp",
  width: 1425,
  height: 850,
  alt: "Teammates HR Solutions recruitment homepage",
});

export default function PortfolioPage() {
  return <div className="folio">
    <div className="shell">
      <Breadcrumbs current={{ label: "Portfolio", href: path }} />
      <header className="folio-intro">
        <div>
          <p className="kicker brand-label">Ortix Digital &nbsp; / &nbsp; Case studies</p>
          <h1>See what we built.<br /><em>And why we built it.</em></h1>
        </div>
        <p>Explore the websites, campaigns and software we created. Choose a service to see the brief and what our team delivered.</p>
      </header>
      <ProjectIndex />
      <section className="folio-contact" id="discuss-your-project">
        <h2>What are you <em>planning?</em></h2>
        <Link className="button" data-cta="consultation" href="/contact/">Discuss your project <ArrowUpRight size={18} aria-hidden /></Link>
      </section>
    </div>
  </div>;
}
