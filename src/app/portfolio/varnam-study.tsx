import { ArrowDown } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/inner-page";
import { WorkVisual } from "@/components/home/client-work";
import { type Work, workPath } from "@/data/client-work";
import { StudyFooter } from "./study-footer";
import { CampaignPreview } from "./campaign-preview";
import "./portfolio.css";
import "./campaign.css";

export function VarnamStudy({ work }: { work: Work }) {
  const preview = process.env.NODE_ENV === "development";
  return <article className="folio varnam">
    <div className="shell">
      <Breadcrumbs parents={[{ label: "Portfolio", href: "/portfolio/" }]} current={{ label: work.name, href: workPath(work.id) }} />
      <header className="folio-study" id="overview">
        <div>
          <p className="kicker">Real estate &nbsp; / &nbsp; Paid advertising</p>
          <h1>Tata <em>Varnam</em></h1>
          <p><strong>{work.credits}</strong></p>
          <p>Ortix Digital managed paid advertising for Tata Varnam in Bangalore. For a property campaign, the question after an ad click is whether the buyer is ready for a site visit.</p>
          <a className="button" href={preview ? "#campaign" : "#focus"}>{preview ? "Explore sample dashboards" : "Explore the brief"} <ArrowDown size={18} aria-hidden /></a>
        </div>
        <div className="folio-art">
          <WorkVisual work={work} sizes="(max-width: 800px) 95vw, 48vw" preload />
          <span>Project illustration</span>
        </div>
      </header>
      {preview && <CampaignPreview />}
      <section id="focus" className="folio-delivery">
          <p className="kicker">Campaign scope and measurement</p>
          <h2>From an ad click <em>to a site visit.</em></h2>
        <div>
          <section id="delivery"><span>01</span><h3>Our role</h3><p>The channel partner commissioned Ortix Digital to promote a single development. Our work covered the paid advertising for the partner&rsquo;s Tata Varnam campaign.</p></section>
          <section id="approach"><span>02</span><h3>Which enquiries fit?</h3><p>We recommend recording whether a buyer&rsquo;s budget, preferred location and purchase timeline match the property. Count repeat conversations with the same buyer once.</p></section>
          <section><span>03</span><h3>Who visited?</h3><p>Track scheduled and completed visits separately. Dividing ad spend by completed visits gives the partner a way to compare campaigns beyond cost per enquiry.</p></section>
        </div>
      </section>
      <StudyFooter work={work} heading={<>Planning a <em>property campaign?</em></>} />
    </div>
  </article>;
}
