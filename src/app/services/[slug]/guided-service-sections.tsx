import { ChartNoAxesCombined, ClipboardList, FileCode, LayoutTemplate, MousePointer2, Palette, PencilLine, ScanSearch, ShoppingCart, Target } from "lucide-react";
import { serviceGuides } from "@/data/service-guides";
import { preparation } from "@/data/guides/preparation";

const content = {
  "meta-ads": {
    icons: [Target, LayoutTemplate, MousePointer2, ClipboardList, ScanSearch, ChartNoAxesCombined],
    deliverablesKicker: "Facebook & Instagram Campaigns",
    deliverablesTitle: "Meta Ads management?",
    outputs: [
      "A brief covering the offer, audience, service area and campaign goal.",
      "A creative test plan showing the angles, formats and assets to approve.",
      "An agreed enquiry route and a test of how the lead reaches your team.",
      "Facebook and Instagram campaigns configured for the agreed objective and budget.",
      "A record of the website events checked and any tracking gaps to resolve.",
      "A review of spend, contactable enquiries and the next change to test.",
    ],
    processTitle: "How we run your",
    processEmphasis: "Meta Ads campaign",
    steps: [
      ["Choose the offer", "Agree what to promote and where to send enquiries."],
      ["Prepare the ads", "Create ad variations that test different reasons to respond."],
      ["Test and launch", "Check that a test enquiry reaches the right person before launch."],
      ["Review lead quality", "Use your team’s feedback to choose what to test next."],
    ],
  },
  "social-media-marketing": {
    icons: [ScanSearch, ClipboardList, PencilLine, MousePointer2, LayoutTemplate, ChartNoAxesCombined],
    deliverablesKicker: "Organic Social Media",
    deliverablesTitle: "social media marketing?",
    outputs: [
      "A channel plan with a clear purpose for each profile.",
      "A calendar with topics, formats and publishing dates.",
      "Captions and creative in the agreed formats.",
      "A list of profile and contact updates to prioritise.",
      "An approval schedule and publishing responsibilities.",
      "A summary of audience responses and what to publish next.",
    ],
    processTitle: "How we plan and publish",
    processEmphasis: "your social content",
    steps: [
      ["Review your channels", "Check what you post now and which customer questions your profiles leave unanswered."],
      ["Plan the calendar", "Agree on topics, formats and publishing dates."],
      ["Approve and publish", "Review captions and visuals together, then publish the approved posts on schedule."],
      ["Review the response", "Use replies, saves and enquiries where tracked to plan what you’ll post next."],
    ],
  },
  "website-development": {
    icons: [FileCode, ShoppingCart, PencilLine, LayoutTemplate, MousePointer2, ScanSearch],
    deliverablesKicker: "Website Design & Development",
    deliverablesTitle: "website development?",
    outputs: [
      "A mobile-friendly site with pages for your agreed services.",
      "A storefront with a tested path from product page to checkout.",
      "A redesigned site and a redirect plan for any URLs that move.",
      "A page built around one campaign offer and a clear next step.",
      "A tested enquiry route with an agreed destination for new leads.",
      "Descriptive titles and headings, internal links and a sitemap.",
    ],
    processTitle: "How we build and launch",
    processEmphasis: "your website",
    steps: [
      ["Map the site", "Agree on the pages customers need and the actions they should be able to take."],
      ["Approve the design", "Review key page layouts on desktop and mobile before development."],
      ["Build and test", "Check navigation, forms or checkout, and search settings on the new site."],
      ["Launch and hand over", "Verify live pages and redirects, then show your team how to manage updates."],
    ],
  },
  "branding-design": {
    icons: [Palette, LayoutTemplate, ClipboardList, PencilLine, Target, ScanSearch],
    deliverablesKicker: "Visual Identity & Creative",
    deliverablesTitle: "branding and design?",
    outputs: [
      "Approved logo versions and exports for the agreed uses.",
      "A colour palette, typography and layout examples.",
      "A guide your team can follow when creating new materials.",
      "Editable templates for the social formats in scope.",
      "Approved campaign artwork in the agreed placements and sizes.",
      "Website graphics exported for the desktop and mobile layouts in scope.",
    ],
    processTitle: "How we develop",
    processEmphasis: "your visual identity",
    steps: [
      ["Agree on the brief", "Clarify who the brand needs to reach, where it will appear and what should carry over."],
      ["Explore a direction", "Review design concepts using the formats your team actually needs."],
      ["Refine the design", "Check the chosen direction with real copy and images before approval."],
      ["Hand over the files", "Share the agreed exports, editable templates and usage guidance."],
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
  const isSocialMedia = slug === "social-media-marketing";
  const isWebsiteDevelopment = slug === "website-development";
  const isBranding = slug === "branding-design";
  const reviewId = isMetaAds ? "meta-ads-lead-quality" : isWebsiteDevelopment ? "website-development-launch-readiness" : isBranding ? "branding-design-handover" : "social-media-marketing-reporting";
  const prepId = `${slug}-preflight`;

  return <>
    <section className="section service-deliverables" id={deliverablesId} aria-labelledby={`${deliverablesId}-title`}>
      <div className="shell">
        <div className="service-heading">
          <p className="kicker">{design.deliverablesKicker}</p>
          <h2 id={`${deliverablesId}-title`}>What’s included in <em>{design.deliverablesTitle}</em></h2>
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
    </section>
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
    </section> : isSocialMedia ? <section className="section service-readiness" id="social-media-marketing-readiness" aria-labelledby="social-media-marketing-readiness-title">
      <div className="shell">
        <div className="service-heading">
          <h2 id="social-media-marketing-readiness-title">Where should you focus <em>your social media content?</em></h2>
          <p className="copy">{fit.copy}</p>
        </div>
        <div className="service-readiness-grid">
          <div className="service-readiness-panel">
            <h3>Choose a channel with a purpose</h3>
            <ul role="list">
              <li>Use Instagram to show work customers want to see, such as a makeover or a product demo.</li>
              <li>Use LinkedIn if business buyers would benefit from examples of how you solve their problems.</li>
            </ul>
          </div>
          <div className="service-readiness-panel">
            <h3>Give each post a job</h3>
            <ul role="list">
              <li>Bring real photos, examples of your work and questions customers ask before buying.</li>
              <li>Choose a next step for each post, such as saving a checklist or visiting a service page.</li>
            </ul>
          </div>
        </div>
      </div>
    </section> : isWebsiteDevelopment ? <section className="section service-readiness" id="website-development-readiness" aria-labelledby="website-development-readiness-title">
      <div className="shell">
        <div className="service-heading">
          <h2 id="website-development-readiness-title">Should you update <em>or rebuild your website?</em></h2>
          <p className="copy">{fit.copy}</p>
        </div>
        <div className="service-readiness-grid">
          <div className="service-readiness-panel">
            <h3>Update the existing site</h3>
            <p className="copy mt-3">A focused update makes sense when customers can find their way around and the problems are limited to a few pages, an enquiry form or outdated content.</p>
          </div>
          <div className="service-readiness-panel">
            <h3>Plan a rebuild</h3>
            <p className="copy mt-3">Consider a rebuild when the current platform blocks mobile improvements, makes updates difficult or can’t support features such as an online store.</p>
          </div>
        </div>
      </div>
    </section> : <section className="section service-readiness" id="branding-design-readiness" aria-labelledby="branding-design-readiness-title">
      <div className="shell">
        <div className="service-heading">
          <h2 id="branding-design-readiness-title">Do you need a <em>new identity or a refresh?</em></h2>
          <p className="copy">{fit.copy}</p>
        </div>
        <div className="service-readiness-grid">
          <div className="service-readiness-panel">
            <h3>Build a new visual identity</h3>
            <p className="copy mt-3">Start here if you’re launching a business or your current identity no longer fits what you sell and who you serve.</p>
          </div>
          <div className="service-readiness-panel">
            <h3>Refresh what already works</h3>
            <p className="copy mt-3">Keep recognisable elements such as your logo. Update colours, type or templates where your website, social posts and ads feel disconnected.</p>
          </div>
        </div>
      </div>
    </section>}
    <section className="section service-process-timeline" id={`${slug}-process`} aria-labelledby={`${slug}-process-title`}>
      <div className="shell">
        <p className="kicker">How We Work</p>
        <h2 className="section-title" id={`${slug}-process-title`}>{processTitle} <em>{design.processEmphasis}</em></h2>
        <ol className="service-process-timeline-list" role="list">
          {steps.map(([heading, copy], index) => <li key={heading}>
            <span className="service-process-timeline-number" aria-hidden="true">0{index + 1}</span>
            <div><h3>{heading}</h3><p className="copy">{copy}</p></div>
          </li>)}
        </ol>
      </div>
    </section>
    <section className="section seo-pricing service-review-panels" id={reviewId} aria-labelledby={`${reviewId}-title`}>
      <div className="shell">
        <div className="service-heading">
          <h2 id={`${reviewId}-title`}>{isMetaAds ? <>How we assess <em>Meta Ads enquiries</em></> : isWebsiteDevelopment ? <>What we check <em>before launch</em></> : isBranding ? <>What we check <em>before handover</em></> : <>What we track and <em>what we post next</em></>}</h2>
          <p className="copy">{review.copy}</p>
        </div>
        <div className="seo-pricing-grid">
          <div className="seo-pricing-price">
            <h3>{isWebsiteDevelopment ? "Launch checks" : "What we review"}</h3>
            <dl>{review.topics?.map(([heading, copy]) => <div key={heading}><dt>{heading}</dt><dd>{copy}</dd></div>)}</dl>
          </div>
          <div className="seo-pricing-scope">
            <h3>{example.title}</h3>
            <p className="copy mt-4">{example.copy}</p>
          </div>
        </div>
      </div>
    </section>
    <section className="section service-readiness service-preparation" id={prepId} aria-labelledby={`${prepId}-title`}>
      <div className="shell service-split">
        <h2 id={`${prepId}-title`}>{isMetaAds ? <>Before your <em>Meta Ads launch</em></> : isWebsiteDevelopment ? <>What to share before <em>we plan your website</em></> : isBranding ? <>What to share before <em>design begins</em></> : <>What to share before <em>we plan your posts</em></>}</h2>
        <dl>
          {prep.topics?.map(([heading, copy]) => <div key={heading}>
            <dt>{heading}</dt><dd className="copy">{copy}</dd>
          </div>)}
        </dl>
      </div>
    </section>
  </>;
}
