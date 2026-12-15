import { servicePath } from "@/data/route-slugs";
import { locationPath, locations } from "@/data/locations";
import Link from "next/link";
import { ChartNoAxesCombined, ClipboardCheck, FileSearch, MapPin, SlidersHorizontal, Target } from "lucide-react";
import { searchGuides } from "@/data/guides/search";
import { growthPackages, starterGrowthStartingPrice } from "@/data/packages";

const [, included] = searchGuides.seo.sections;

const deliverables = {
  "Technical SEO audit": { Icon: ClipboardCheck, output: "A list of affected URLs and fixes in priority order." },
  "Keyword map": { Icon: FileSearch, output: "A map of priority search topics to target pages." },
  "On-page updates": { Icon: SlidersHorizontal, output: "A record of agreed page edits and what’s been published." },
  "Local SEO": { Icon: MapPin, output: "A local search checklist with updates for your site and profile where applicable." },
  "Service-page content planning": { Icon: Target, output: "A content brief for pages that need clearer answers." },
  "Monthly reporting": { Icon: ChartNoAxesCombined, output: "A progress summary and a recommendation for what to do next." },
} satisfies Record<(typeof included.topics)[number][0], { Icon: typeof ClipboardCheck; output: string }>;

const process = [
  { title: "Review the site", copy: "We look at your priority services, website, and available search data." },
  { title: "Agree on what to fix first", copy: "We explain the findings and agree which changes to make, who owns them, and what needs approval." },
  { title: "Implement and verify", copy: "We make the agreed updates or coordinate with your team, then check the affected pages after publishing." },
  { title: "Review and decide what’s next", copy: "We review search visibility and enquiry data where available, then explain what to prioritise next." },
];

export function SeoSections() {
  return <>
    <section className="section service-deliverables" id="seo-deliverables" aria-labelledby="seo-deliverables-title">
      <div className="shell">
        <div className="service-heading">
          <p className="kicker">SEO Deliverables</p>
          <h2 id="seo-deliverables-title">What’s included in <em>our SEO services?</em></h2>
          <p className="copy">{included.copy}</p>
        </div>
        <ul className="service-deliverables-list" role="list">
          {included.topics.map(([title, copy]) => {
            const { Icon, output } = deliverables[title];
            return <li className="service-deliverable" key={title}>
              <div className="service-deliverable-heading">
                <span className="service-deliverable-icon"><Icon size={22} stroke="var(--burgundy)" aria-hidden="true" /></span>
                <h3>{title}</h3>
              </div>
              <p className="copy">{copy}</p>
              <div className="service-deliverable-output">
                <p>What you get</p>
                <p>{output}</p>
              </div>
            </li>;
          })}
        </ul>
      </div>
    </section>
    <section className="section seo-pricing" aria-labelledby="seo-plans">
      <div className="shell">
        <p className="kicker">SEO Pricing in Bangalore</p>
        <h2 className="section-title" id="seo-plans">What does SEO cost <em>for your business?</em></h2>
        <div className="seo-pricing-grid">
          <div className="seo-pricing-price">
            <h3>{growthPackages[0].name}</h3>
            <p className="seo-pricing-amount">From <strong>{starterGrowthStartingPrice}</strong> per month</p>
            <p className="copy">You can choose basic SEO as your channel for this plan. Your quote depends on your website, which pages need work, and who will implement the changes.</p>
            <Link className="button" href="/pricing/">Compare Monthly Plans</Link>
          </div>
          <div className="seo-pricing-scope">
            <h3>What affects your quote?</h3>
            <dl>
              <div><dt>Website condition</dt><dd>A few page edits and a site migration require different amounts of work.</dd></div>
              <div><dt>Pages in scope</dt><dd>The proposal lists which service pages need updates or new content.</dd></div>
              <div><dt>Implementation</dt><dd>The quote spells out who handles copy, technical fixes and any development.</dd></div>
            </dl>
            <p className="copy seo-pricing-note">Applicable taxes and work outside the agreed scope are listed separately.</p>
          </div>
        </div>
      </div>
    </section>
    <section className="section service-readiness" id="seo-fit" aria-labelledby="seo-fit-title">
      <div className="shell">
        <p className="kicker">Is SEO a Good Fit?</p>
        <h2 className="section-title" id="seo-fit-title">When SEO makes sense. <em>When to start elsewhere.</em></h2>
        <div className="service-readiness-grid">
          <div className="service-readiness-panel">
            <h3>SEO is a good fit when…</h3>
            <ul role="list">
              <li>Customers already search for services you offer.</li>
              <li>Important service pages rarely appear for relevant searches.</li>
              <li>Your team can approve website updates and share feedback on enquiry quality.</li>
            </ul>
          </div>
          <div className="service-readiness-panel">
            <h3>Consider another starting point when…</h3>
            <ul role="list">
              <li><strong>You need to test an offer quickly.</strong> Start with <Link href={servicePath("google-ads")}>Google Ads management</Link> if your landing page and test budget are ready.</li>
              <li><strong>Your website makes it hard to enquire.</strong> Start with <Link href={servicePath("website-development")}>website improvements</Link> so people can understand the offer and contact you.</li>
              <li><strong>Calls and messages regularly go unanswered.</strong> Review who handles enquiries and consider <Link href={servicePath("whatsapp-automation")}>WhatsApp automation</Link> for initial replies and routing.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
    <section className="section seo-coverage" aria-labelledby="seo-coverage">
      <div className="shell service-split">
        <div>
          <h2 id="seo-coverage">SEO support across <em>Bengaluru and Karnataka</em></h2>
          <p className="copy">We help businesses across Bengaluru and Karnataka explain where customers can visit, where their teams travel, and which services they offer remotely. We use those details to make service areas clear on your website and, where applicable, keep your Google Business Profile consistent with the site.</p>
        </div>
        <div className="seo-coverage-panel">
          <h3>Explore Bengaluru neighbourhoods</h3>
          <ul className="seo-coverage-links" role="list">
            {locations.map(({ slug, name }) => <li key={slug}><Link href={locationPath(slug)} prefetch={false}>{name}</Link></li>)}
          </ul>
          <Link className="text-link" href="/locations/">Explore the areas we serve</Link>
        </div>
      </div>
    </section>
    <section className="section service-process-timeline" id="seo-process" aria-labelledby="seo-process-title">
      <div className="shell">
        <p className="kicker">How We Work</p>
        <h2 className="section-title" id="seo-process-title">Our SEO process, <em>from audit to review.</em></h2>
        <ol className="service-process-timeline-list" role="list">
          {process.map(({ title, copy }, index) => <li key={title}>
            <span className="service-process-timeline-number" aria-hidden="true">0{index + 1}</span>
            <div><h3>{title}</h3><p className="copy">{copy}</p></div>
          </li>)}
        </ol>
      </div>
    </section>
  </>;
}
