import Link from "next/link";
import { ChartNoAxesCombined, ClipboardList, FileCode, LayoutTemplate, MapPin, MousePointer2, Palette, PencilLine, ScanSearch, ShoppingCart, Target } from "lucide-react";
import { serviceGuides } from "@/data/service-guides";
import { preparation } from "@/data/guides/preparation";

const content = {
  "meta-ads": {
    icons: [Target, LayoutTemplate, MousePointer2, ClipboardList, ScanSearch, ChartNoAxesCombined],
    outputs: [
      "A brief covering the offer, audience, service area and campaign goal.",
      "A creative test plan showing the angles, formats and assets to approve.",
      "An agreed enquiry route and a test of how the lead reaches your team.",
      "Facebook and Instagram campaigns configured for the agreed objective and budget.",
      "A record of the website events checked and any tracking gaps to resolve.",
      "A review of spend, contactable enquiries and the next change to test.",
    ],
    processTitle: "How We Run a Meta Ads Campaign",
    steps: [
      ["Choose the offer", "Agree what to promote and where to send enquiries."],
      ["Prepare the ads", "Create ad variations that test different reasons to respond."],
      ["Test and launch", "Check that a test enquiry reaches the right person before launch."],
      ["Review lead quality", "Use your team’s feedback to choose what to test next."],
    ],
  },
  "social-media-marketing": {
    icons: [ScanSearch, ClipboardList, PencilLine, MousePointer2, LayoutTemplate, ChartNoAxesCombined],
    processTitle: "How We Plan and Publish Social Content",
    steps: [
      ["Review your channels", "Check where customers already interact with you and what they still need to know about your services."],
      ["Build the calendar", "Choose topics, formats and a publishing schedule your team can sustain."],
      ["Create and approve", "Develop the agreed content and review accuracy, permissions and links before publishing."],
      ["Review the response", "Look at useful comments, saves and visits to decide what the next calendar should cover."],
    ],
  },
  "website-development": {
    icons: [FileCode, ShoppingCart, PencilLine, LayoutTemplate, MousePointer2, ScanSearch],
    processTitle: "How We Build and Launch a Website",
    steps: [
      ["Map the site", "Agree on the services, pages and visitor actions the new site needs to support."],
      ["Design the pages", "Review the structure and visual direction on desktop and mobile before development."],
      ["Build and test", "Develop the agreed pages and check navigation, enquiry handling and search settings."],
      ["Launch and hand over", "Verify the live URLs and form delivery, and agree who will own updates after launch."],
    ],
    resource: { href: "/blog/website-design-brief-for-service-businesses/", label: "Read the website project brief guide" },
  },
  "branding-design": {
    icons: [Palette, LayoutTemplate, ClipboardList, PencilLine, Target, ScanSearch],
    processTitle: "How We Develop a Visual Identity",
    steps: [
      ["Understand the brief", "Review current assets, who needs to recognise your business, and where the design will be used."],
      ["Explore a direction", "Develop visual options and show how each works with your real content and formats."],
      ["Refine in context", "Test the agreed direction on relevant pages, ads or social posts before finalising."],
      ["Prepare the handoff", "Provide the agreed files, templates and guidance so your team can use the design consistently."],
    ],
  },
} as const;

export type GuidedService = keyof typeof content;

export function GuidedServiceSections({ slug }: { slug: GuidedService }) {
  const guide = serviceGuides[slug];
  const [fit, included, review, example] = guide.sections;
  const prep = preparation[slug];
  const design = content[slug];
  const { icons, processTitle, steps } = design;
  const deliverablesId = `${slug}-deliverables`;
  const isMetaAds = slug === "meta-ads";

  return <>
    {"outputs" in design ? <section className="section service-deliverables" id={deliverablesId} aria-labelledby={`${deliverablesId}-title`}>
      <div className="shell">
        <div className="service-heading">
          <p className="kicker">Facebook &amp; Instagram Campaigns</p>
          <h2 id={`${deliverablesId}-title`}>What’s included in <em>Meta Ads management?</em></h2>
          <p className="copy">{included.copy}</p>
        </div>
        <ul className="service-deliverables-list" role="list">
          {included.topics?.map(([heading, copy], index) => {
            const Icon = icons[index];
            return <li className="service-deliverable" key={heading}>
              <div className="service-deliverable-heading">
                <span className="service-deliverable-icon"><Icon size={22} stroke="var(--burgundy)" aria-hidden="true" /></span>
                <h3>{heading}</h3>
              </div>
              <p className="copy">{copy}</p>
              <div className="service-deliverable-output"><p>What you get</p><p>{design.outputs[index]}</p></div>
            </li>;
          })}
        </ul>
      </div>
    </section> : <section className="section paper" id={deliverablesId}>
      <div className="shell">
        <div className="service-heading"><h2>{included.title}</h2><p className="copy">{included.copy}</p></div>
        <div className="service-card-grid">
          {included.topics?.map(([heading, copy], index) => {
            const Icon = icons[index];
            return <article className="service-detail-card" key={heading}>
              <Icon size={30} aria-hidden="true" /><h3>{heading}</h3><p className="copy">{copy}</p>
            </article>;
          })}
        </div>
      </div>
    </section>}
    {isMetaAds ? <section className="section service-readiness" id="meta-ads-readiness" aria-labelledby="meta-ads-readiness-title">
      <div className="shell">
        <div className="service-heading">
          <h2 id="meta-ads-readiness-title">When do <em>Facebook and Instagram ads</em> make sense?</h2>
          <p className="copy">{fit.copy}</p>
        </div>
        <div className="service-readiness-grid">
          <div className="service-readiness-panel">
            <h3>Ready to run Meta Ads</h3>
            <ul role="list">
              <li>You have one offer people can understand while scrolling a feed.</li>
              <li>Approved photos or footage can show what customers will get.</li>
              <li>Your team can respond through the chosen form or chat and recognise a suitable enquiry.</li>
            </ul>
          </div>
          <div className="service-readiness-panel">
            <h3>Fix these before launch</h3>
            <ul role="list">
              <li>If the ad could describe any business in your category, give people a specific reason to enquire.</li>
              <li>If usable creative is missing, agree which images or clips to produce and who approves them.</li>
              <li>If the inbox goes unchecked or leads miss key details, assign an owner and test the first qualifying question.</li>
            </ul>
          </div>
        </div>
        <div className="service-example service-readiness-example">
          <Target size={26} aria-hidden="true" />
          <div>
            <h3>Example: A weekend pottery workshop in Bengaluru</h3>
            <p className="copy">A studio could show what beginners make in a session, then collect their preferred date through a short instant form. WhatsApp could work if staff are available to answer questions and confirm availability.</p>
          </div>
        </div>
      </div>
    </section> : <section className="section"><div className="shell service-split">
      <div><h2>{fit.title}</h2><p className="copy mt-5">{fit.copy}</p></div>
      <div className="service-fit-panel">
        <ClipboardList size={26} aria-hidden="true" />
        <h3 className="mt-4">{prep.title}</h3>
        <p className="copy mt-3">{prep.copy}</p>
      </div>
    </div></section>}
    {isMetaAds ? <section className="section service-process-timeline" id="meta-ads-process" aria-labelledby="meta-ads-process-title">
      <div className="shell">
        <p className="kicker">How We Work</p>
        <h2 className="section-title" id="meta-ads-process-title">How we run your <em>Meta Ads campaign</em></h2>
        <ol className="service-process-timeline-list" role="list">
          {steps.map(([heading, copy], index) => <li key={heading}>
            <span className="service-process-timeline-number" aria-hidden="true">0{index + 1}</span>
            <div><h3>{heading}</h3><p className="copy">{copy}</p></div>
          </li>)}
        </ol>
      </div>
    </section> : <section className="section dark service-process"><div className="shell">
      <div className="service-heading"><h2>{processTitle}</h2></div>
      <ol className="service-process-grid">{steps.map(([heading, copy], index) => <li key={heading}>
        <span className="service-step-number" aria-hidden="true">0{index + 1}</span><h3>{heading}</h3><p className="copy">{copy}</p>
      </li>)}</ol>
    </div></section>}
    {isMetaAds ? <section className="section seo-pricing meta-ads-lead-quality" id="meta-ads-lead-quality" aria-labelledby="meta-ads-lead-quality-title">
      <div className="shell">
        <div className="service-heading">
          <h2 id="meta-ads-lead-quality-title">How we assess <em>Meta Ads enquiries</em></h2>
          <p className="copy">{review.copy}</p>
        </div>
        <div className="seo-pricing-grid">
          <div className="seo-pricing-price">
            <h3>What we review</h3>
            <dl>{review.topics?.map(([heading, copy]) => <div key={heading}><dt>{heading}</dt><dd>{copy}</dd></div>)}</dl>
          </div>
          <div className="seo-pricing-scope">
            <h3>{example.title}</h3>
            <p className="copy mt-4">{example.copy}</p>
          </div>
        </div>
      </div>
    </section> : <section className="section paper"><div className="shell">
      <div className="service-heading"><h2>{review.title}</h2><p className="copy">{review.copy}</p></div>
      <div className="service-split">
        {review.topics?.map(([heading, copy]) => <article className="service-detail-card" key={heading}>
          <ChartNoAxesCombined size={27} aria-hidden="true" /><h3>{heading}</h3><p className="copy">{copy}</p>
        </article>)}
        <article className="service-detail-card"><MapPin size={27} aria-hidden="true" /><h3>{example.title}</h3><p className="copy">{example.copy}</p></article>
      </div>
    </div></section>}
    {isMetaAds ? <section className="section service-readiness meta-ads-preflight" id="meta-ads-preflight" aria-labelledby="meta-ads-preflight-title">
      <div className="shell service-split">
        <h2 id="meta-ads-preflight-title">Before your <em>Meta Ads launch</em></h2>
        <dl>
          {prep.topics?.map(([heading, copy]) => <div key={heading}>
            <dt>{heading}</dt><dd className="copy">{copy}</dd>
          </div>)}
        </dl>
      </div>
    </section> : <section className="section"><div className="shell">
      <div className="service-heading"><h2>What to Review Before Work Begins</h2></div>
      <div className="related-services-grid">{prep.topics?.map(([heading, copy]) => <article className="service-detail-card" key={heading}>
        <h3>{heading}</h3><p className="copy">{copy}</p>
      </article>)}</div>
      {"resource" in design && <Link className="text-link mt-4" href={design.resource.href}>{design.resource.label}</Link>}
    </div></section>}
  </>;
}
