import { servicePath } from "@/data/route-slugs";
import Link from "next/link";
import { ChartNoAxesCombined, Crosshair, FileText, MousePointer2, Search, Target } from "lucide-react";
import { serviceGuides } from "@/data/service-guides";

const guide = serviceGuides["google-ads"];
const [fit, included, budget, example] = guide.sections;
const deliverables = [
  { Icon: Target, output: "A campaign plan matched to your services, locations and budget." },
  { Icon: Search, output: "A keyword plan and a record of irrelevant searches to exclude." },
  { Icon: Crosshair, output: "A list of conversion actions and what we verified before launch." },
  { Icon: FileText, output: "Search ad copy matched to each priority service and landing page." },
  { Icon: MousePointer2, output: "A prioritised list of landing-page fixes." },
  { Icon: ChartNoAxesCombined, output: "A review of spend, tracked enquiries and the next change to test." },
];

const steps = [
  { title: "Agree on the campaign brief", copy: "Choose the service, target areas and ad budget. Agree what counts as a useful enquiry before we build the campaign." },
  { title: "Build the campaign and test tracking", copy: "Prepare the keywords and ads, check the landing page on mobile, and test the agreed conversion actions before launch." },
  { title: "Launch and review search terms", copy: "Check where spend is going and review the search terms Google reports. Exclude irrelevant queries where appropriate." },
  { title: "Improve based on lead quality", copy: "Compare tracked enquiries with feedback from your team, then explain which changes to targeting, ad copy or spend are worth testing." },
];

export function GoogleAdsSections() {
  return <>
    <section className="section service-deliverables" id="google-ads-deliverables" aria-labelledby="google-ads-deliverables-title">
      <div className="shell">
        <div className="service-heading">
          <p className="kicker">Google Search Campaigns</p>
          <h2 id="google-ads-deliverables-title">What’s included in <em>Google Ads management?</em></h2>
          <p className="copy">{included.copy}</p>
        </div>
        <ul className="service-deliverables-list" role="list">{included.topics?.map(([title, copy], index) => {
          const { Icon, output } = deliverables[index];
          return <li className="service-deliverable" key={title}>
            <div className="service-deliverable-heading">
              <span className="service-deliverable-icon"><Icon size={22} stroke="var(--burgundy)" aria-hidden="true" /></span>
              <h3>{title}</h3>
            </div>
            <p className="copy">{copy}</p>
            <div className="service-deliverable-output"><p>What you get</p><p>{output}</p></div>
          </li>;
        })}</ul>
      </div>
    </section>
    <section className="section service-readiness" id="google-ads-readiness" aria-labelledby="google-ads-readiness-title">
      <div className="shell">
        <div className="service-heading">
          <h2 id="google-ads-readiness-title">When do <em>Google Search Ads</em> make sense?</h2>
          <p className="copy">{fit.copy}</p>
        </div>
        <div className="service-readiness-grid">
          <div className="service-readiness-panel">
            <h3>Ready to run Search ads</h3>
            <ul role="list">
              <li>Customers already search for the service you want to advertise.</li>
              <li>You have a clear offer and know which areas your team can serve.</li>
              <li>Someone can respond to enquiries and flag the ones that fit.</li>
            </ul>
          </div>
          <div className="service-readiness-panel">
            <h3>Fix these first</h3>
            <ul role="list">
              <li>If the offer is hard to understand on mobile, clarify it on the landing page.</li>
              <li>If enquiries go missing, test the form and phone links before launch.</li>
              <li>If you can’t assess lead quality, agree what a good enquiry looks like and who will record it.</li>
            </ul>
          </div>
        </div>
        <div className="service-example service-readiness-example"><Target size={26} aria-hidden="true" /><div><h3>{example.title}</h3><p className="copy">{example.copy}</p></div></div>
        <p className="copy mt-4">If your priority is to improve organic visibility over time, explore our <Link className="underline" href={servicePath("seo")}>SEO services in Bangalore</Link>.</p>
      </div>
    </section>
    <section className="section service-process-timeline" id="google-ads-process" aria-labelledby="google-ads-process-title">
      <div className="shell">
        <p className="kicker">How We Work</p>
        <h2 className="section-title" id="google-ads-process-title">How we run your <em>Google Search campaign</em></h2>
        <ol className="service-process-timeline-list" role="list">
          {steps.map(({ title, copy }, index) => <li key={title}>
            <span className="service-process-timeline-number" aria-hidden="true">0{index + 1}</span>
            <div><h3>{title}</h3><p className="copy">{copy}</p></div>
          </li>)}
        </ol>
      </div>
    </section>
    <section className="section seo-pricing google-ads-budget" id="google-ads-budget" aria-labelledby="google-ads-budget-title">
      <div className="shell">
        <div className="service-heading">
          <h2 id="google-ads-budget-title">What you spend and <em>how we judge lead quality</em></h2>
          <p className="copy">{budget.copy}</p>
        </div>
        <div className="seo-pricing-grid">
          <div className="seo-pricing-price">
            <h3>Two costs to agree before launch</h3>
            <dl>
              <dt>Google ad spend</dt>
              <dd>The budget you pay Google to run the campaigns. We agree the starting amount before launch.</dd>
              <dt>Management fee</dt>
              <dd>Ortix Digital’s fee for the agreed campaign setup, tracking and ongoing management. It depends on the scope.</dd>
            </dl>
          </div>
          <div className="seo-pricing-scope">
            <h3>What we review with you</h3>
            <dl>{budget.topics?.map(([title, copy]) => <div key={title}><dt>{title}</dt><dd>{copy}</dd></div>)}</dl>
          </div>
        </div>
      </div>
    </section>
  </>;
}
