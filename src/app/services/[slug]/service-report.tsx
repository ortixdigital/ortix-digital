import { ChartNoAxesCombined, Gauge, Search } from "lucide-react";
import type { CoreServiceSlug } from "@/data/services";
import "./service-report.css";

const analytics = ["Google Analytics 4", "Review traffic sources and configured enquiry events."] as const;
const pageSpeed = ["PageSpeed Insights", "Review mobile and desktop performance diagnostics."] as const;

type Report = {
  title: string;
  tools: readonly (readonly [string, string])[];
  action: string;
} & ({
  highlights: readonly string[];
} | {
  sample: {
    period: string;
    metrics: readonly (readonly [string, string])[];
    chart: { title: string; values: readonly (readonly [string, number])[] };
  };
});

const reports: Record<CoreServiceSlug, Report> = {
  seo: {
    title: "Organic Search Overview",
    tools: [
      ["Google Search Console", "Review search impressions, clicks and queries."],
      ["Google Analytics 4", "Review organic visits and configured enquiry events."],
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
    sample: {
      period: "Four-week reporting period",
      metrics: [["Posts published", "12"], ["Accounts reached", "8,400"], ["Post interactions", "360"]],
      chart: { title: "Interactions by content format", values: [["Reels", 150], ["Carousels", 110], ["Posts", 64], ["Stories", 36]] },
    },
    action: "Review which topics earned useful comments and saves, then plan the next set of posts.",
  },
  "website-development": {
    title: "Website Launch Readiness",
    tools: [
      pageSpeed,
      ["Lighthouse", "Review accessibility and page-performance diagnostics."],
      ["Playwright", "Test navigation and enquiry flows in a browser."],
    ],
    highlights: ["Mobile and keyboard navigation checks", "Test enquiry delivery and ownership", "Public URLs, redirects and launch settings"],
    action: "Resolve the open issues and run the enquiry and navigation checks again before launch.",
  },
  "branding-design": {
    title: "Brand Kit Delivery Overview",
    tools: [
      ["Figma", "Present design directions and collect review feedback."],
      ["Adobe Illustrator", "Prepare scalable logo and vector artwork."],
      ["Canva", "Package editable layouts for recurring social content."],
    ],
    sample: {
      period: "Brand asset handover",
      metrics: [["Assets in scope", "12"], ["Approved assets", "10"], ["In review", "2"]],
      chart: { title: "Approved assets by type", values: [["Logo files", 3], ["Brand guide", 1], ["Templates", 4], ["Ad assets", 2]] },
    },
    action: "Confirm the two items in review and list the formats needed for final handover.",
  },
};

export function ServiceReport({ slug, serviceName }: { slug: CoreServiceSlug; serviceName: string }) {
  const report = reports[slug];
  const { title, tools, action } = report;
  const sectionId = slug + "-report";
  const titleId = sectionId + "-title";
  const sample = "sample" in report ? report.sample : undefined;
  const maxValue = sample ? Math.max(...sample.chart.values.map(([, value]) => value)) : 1;
  const toolIcons = [Search, ChartNoAxesCombined, Gauge];

  return <section className="section service-report-section" id={sectionId} aria-labelledby={titleId}>
    <div className="shell">
      <div className="service-heading">
        <h2 id={titleId}>{serviceName} Tools &amp; Reporting</h2>
        <p className="copy">Explore the tools relevant to this service and see what a report can cover.</p>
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
            <div><h3>{title}</h3>{sample && <p>{sample.period}</p>}</div>
            {sample && <span>Illustrative sample data</span>}
          </figcaption>
          {sample && <>
            <dl className="service-dashboard-metrics">
              {sample.metrics.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
            <div className="service-dashboard-chart">
              <h4>{sample.chart.title}</h4>
              <ol className="service-dashboard-bars">
                {sample.chart.values.map(([label, value]) => <li key={label}>
                  <span>{value}</span>
                  <span className="service-dashboard-bar" style={{ height: `${value / maxValue * 5}rem` }} aria-hidden="true" />
                  <span>{label}</span>
                </li>)}
              </ol>
            </div>
          </>}
          {"highlights" in report && <ul className="list-disc space-y-2 pl-5">
            {report.highlights.map(item => <li key={item}>{item}</li>)}
          </ul>}
          <div className="service-dashboard-note"><strong>Next action</strong><p>{action}</p></div>
        </figure>
      </div>
    </div>
  </section>;
}
