import { ChartNoAxesCombined, Code2, Gauge, PanelsTopLeft, Search } from "lucide-react";
import type { ServiceSlug } from "@/data/service-guides";
import "./service-report.css";

const analytics = ["Google Analytics 4", "Review traffic sources and configured enquiry events."] as const;
const pageSpeed = ["PageSpeed Insights", "Review mobile and desktop performance diagnostics."] as const;

const seoAuditTools = [
  ["Semrush", "Research keywords and see which topics competitors cover."],
  ["Screaming Frog SEO Spider", "Crawl the site to find broken links, redirect chains and missing page metadata."],
  ["Ahrefs", "Review which websites link to yours and identify links your competitors have earned."],
  ["Moz", "Compare link profiles across domains for a second perspective where needed."],
] as const;

type Report = {
  title: string;
  tools: readonly (readonly [string, string])[];
  action: string;
  highlights: readonly string[];
};

const reports: Record<ServiceSlug, Report> = {
  seo: {
    title: "Organic Search Overview",
    tools: [
      ["Google Search Console", "See which Google searches show your site, which pages earn clicks and whether key pages are indexed."],
      ["Google Analytics 4", "See what visitors from organic search do, including form submissions and contact clicks when tracking is configured."],
      pageSpeed,
    ],
    highlights: ["Priority pages changed and why", "Relevant search queries, impressions and clicks", "Enquiries that can be attributed to organic search"],
    action: "Review which searches are bringing clicks to the priority service page.",
  },
  "google-ads": {
    title: "Search Campaign Overview",
    tools: [
      ["Google Ads", "Review spend, search terms and recorded conversions."],
      analytics,
      ["Google Tag Manager", "Manage and test conversion tags."],
    ],
    highlights: ["Media spend against the approved budget", "Search terms that needed exclusion", "Qualified enquiries, where sales feedback is available"],
    action: "Compare actual lead quality by search term before moving budget to the next campaign.",
  },
  "meta-ads": {
    title: "Paid Social Campaign Overview",
    tools: [
      ["Meta Ads Manager", "Compare spend, results and performance by creative."],
      ["Meta Events Manager", "Check incoming events for website conversion tracking."],
      analytics,
    ],
    highlights: ["Spend and responses by creative angle", "Contactable leads and reasons for disqualification", "Ideas to test in the next round"],
    action: "Check which creatives produced leads your team could follow up with before scaling.",
  },
  "social-media-marketing": {
    title: "Social Content Overview",
    tools: [
      ["Meta Business Suite", "Review Facebook and Instagram content performance."],
      ["Canva", "Prepare reusable creative layouts for the publishing calendar."],
      ["Google Sheets", "Track the content calendar, owners and approvals."],
    ],
    highlights: ["Posts published against the calendar", "Responses by topic and format", "Questions to answer in the next round"],
    action: "Review which topics earned useful comments and saves, then plan the next set of posts.",
  },
  "website-development": {
    title: "Website Launch Readiness",
    tools: [
      ["WordPress websites", "Edit pages and publish content through a dashboard. A good fit when your team updates the site regularly."],
      ["Custom Next.js websites", "Build custom layouts and interactive features with Next.js, React, TypeScript and Tailwind CSS."],
    ],
    highlights: ["Mobile and keyboard navigation checks", "Test enquiry delivery and ownership", "Public URLs, redirects and launch settings"],
    action: "Resolve the open issues and run the enquiry and navigation checks again before launch.",
  },
  "branding-design": {
    title: "Brand Asset Handover Checks",
    tools: [
      ["Figma", "Present design directions and collect review feedback."],
      ["Adobe Illustrator", "Prepare scalable logo and vector artwork."],
      ["Canva", "Package editable layouts for recurring social content."],
    ],
    highlights: ["Logo versions checked at common sizes", "Colours and typography documented", "Export formats and template access agreed"],
    action: "Confirm the approved artwork, file formats and who will edit the templates before handover.",
  },
  "email-marketing": {
    title: "Email Send Checks",
    tools: [
      ["Email campaign platform", "Build, preview and send campaigns using the platform agreed for your list and workflows."],
      ["Signup forms and subscriber lists", "Check how contacts join, how segments are built and where opt-outs are recorded."],
      ["Campaign reporting", "Review clicks, replies, bounces and unsubscribes after each send."],
    ],
    highlights: ["Sender details and subscriber segment checked", "Mobile layout, links and unsubscribe option tested", "Automation triggers and reporting verified"],
    action: "Approve a test email before sending to the subscriber list.",
  },
  "whatsapp-marketing": {
    title: "Campaign Readiness Checks",
    tools: [
      ["WhatsApp Business tools", "Use the agreed setup to prepare templates and send updates to opted-in customers."],
      ["Subscriber and opt-out records", "Keep track of who agreed to receive updates and who has asked to stop."],
      ["Reply and redemption tracking", "Record campaign responses and any orders or redemptions you can attribute."],
    ],
    highlights: ["Audience consent checked", "Offer and reply instructions reviewed", "Opt-out and follow-up owners identified"],
    action: "Test the message and reply flow with your team before scheduling the campaign.",
  },
  "whatsapp-automation": {
    title: "Workflow Test Checklist",
    tools: [
      ["WhatsApp Business integration", "Check which incoming messages, replies and handoffs the agreed setup supports."],
      ["Workflow rules", "Set routing rules, working hours and fallback steps for messages the workflow cannot handle."],
      ["CRM or booking integration", "Map which details should pass to your existing tools where the connection supports them."],
    ],
    highlights: ["Typical and unexpected replies tested", "Human handoff works", "Failed integrations have a fallback"],
    action: "Ask the staff who handle messages to test the workflow before launch.",
  },
  "custom-crm": {
    title: "CRM Rollout Checks",
    tools: [
      ["Workflow and field mapping", "Document the stages, owners and fields required to move a lead forward."],
      ["Integration and import testing", "Test form connections, field mapping and sample imports before moving live data."],
      ["Reporting and access controls", "Check which roles can view or change records and whether reports answer the team’s questions."],
    ],
    highlights: ["Lead assignment and follow-up tested", "Permissions checked by role", "Imported records reviewed before rollout"],
    action: "Run a pilot with the team that will use the CRM daily.",
  },
};

function SeoProgressReport({ tools, highlights }: Report) {
  return <section className="section seo-progress-report" id="seo-report" aria-labelledby="seo-report-title">
    <div className="shell">
      <div className="service-heading">
        <p className="kicker">SEO Reporting</p>
        <h2 id="seo-report-title">How we measure <em>SEO progress.</em></h2>
        <p className="copy">We record a starting point for your priority pages and compare similar periods when enough data is available. Here’s what we look at and how it informs the next decision.</p>
      </div>
      <dl className="seo-report-measures">
        <div><dt>Search visibility</dt><dd>Check whether your priority service pages appear for searches related to what you offer.</dd></div>
        <div><dt>Relevant clicks</dt><dd>Review which searches bring people to those pages. If a page appears often and gets few clicks, check whether the title and description match the search.</dd></div>
        <div><dt>Enquiries</dt><dd>Where tracking is available, review organic enquiries alongside your team’s feedback on whether the service and location are a good fit.</dd></div>
      </dl>
      <div className="seo-report-details">
        <div>
          <h3>SEO research and audits</h3>
          <dl>{seoAuditTools.map(([name, description]) => <div key={name}><dt>{name}</dt><dd>{description}</dd></div>)}</dl>
        </div>
        <div>
          <h3>Performance and reporting</h3>
          <dl>{tools.map(([name, description]) => <div key={name}><dt>{name}</dt><dd>{description}</dd></div>)}</dl>
        </div>
        <div className="seo-report-summary">
          <h3>What the monthly report covers</h3>
          <ul>{highlights.map(item => <li key={item}>{item}</li>)}</ul>
          <p className="copy">We explain what to prioritise next and flag anything that affects the comparison, such as a change in tracking or service availability.</p>
        </div>
      </div>
      <p className="seo-report-example"><strong>Example:</strong> If an office renovation page is attracting relevant clicks and few enquiries, we’d check whether it explains the types of projects accepted, the areas covered, and how to request a quote on mobile.</p>
    </div>
  </section>;
}

export function ServiceReport({ slug, serviceName }: { slug: ServiceSlug; serviceName: string }) {
  const report = reports[slug];
  if (slug === "seo") return <SeoProgressReport {...report} />;
  const { title, tools, action } = report;
  const sectionId = slug + "-report";
  const titleId = sectionId + "-title";
  const website = slug === "website-development";
  const branding = slug === "branding-design";
  const toolIcons = website ? [PanelsTopLeft, Code2] : [Search, ChartNoAxesCombined, Gauge];

  return <section className="section service-report-section" id={sectionId} aria-labelledby={titleId}>
    <div className="shell">
      <div className="service-heading">
        <h2 id={titleId}>{website ? "Website Development Tools & Launch Checks" : branding ? "Branding Tools & Handover Checks" : serviceName + " Tools & Reporting"}</h2>
        <p className="copy">{website ? "Choose a website platform based on what you need to build and who will manage it. See what we check before launch." : branding ? "See what we use to develop and review artwork, and what we check before handing the files over." : "Explore the tools relevant to this service and see what a report can cover."}</p>
      </div>

      <div className="service-report-layout">
        <ul className="service-report-tools" aria-label={serviceName + " tools"}>
          {tools.map(([name, description], index) => {
            const Icon = toolIcons[index];
            return <li key={name}>
              <span className="service-report-tool-icon"><Icon aria-hidden="true" size={21} /></span>
              <div><h3>{name}</h3><p>{description}</p></div>
            </li>;
          })}
        </ul>

        <figure className="service-dashboard">
          <figcaption className="service-dashboard-title">
            <h3>{title}</h3>
          </figcaption>
          <ul className="list-disc space-y-2 pl-5">
            {report.highlights.map(item => <li key={item}>{item}</li>)}
          </ul>
          <div className="service-dashboard-note"><strong>Next action</strong><p>{action}</p></div>
        </figure>
      </div>
    </div>
  </section>;
}
