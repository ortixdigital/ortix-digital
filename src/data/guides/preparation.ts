import type { ServiceGuide } from "../service-guides";
import type { CoreServiceSlug } from "../services";

export const preparation: Record<CoreServiceSlug, ServiceGuide["sections"][number]> = {
  seo: {
    title: "What to prepare before an SEO review",
    copy: "Make a short list of the offers you want to promote, the places you serve, and the pages you believe are most important. Note any recent redesign, domain change or change in enquiry volume. This context helps separate a new search opportunity from a possible technical regression. If you have a website administrator, ask who can make changes to pages, templates and redirects once priorities have been agreed.",
    topics: [
      ["What an SEO work plan should tell you", "An early plan should identify the pages it covers, the issues it will address and the people responsible for each change. It should explain whether the work includes implementation, editorial recommendations or both. If several issues compete for attention, ask which ones are blocking useful pages and which can wait. For example, improving a service page that customers need may take priority over polishing every old blog entry. A useful work plan also has a checkpoint for reviewing changes, looking at the data available and deciding what comes next."],
      ["What can affect the timeline", "Publishing speed matters as much as the length of the task list. A change to a title may be quick once approved, while an issue in a shared template may need development and testing. If a redesign is already scheduled, we can discuss which work is sensible now and which belongs in the launch plan. Record when changes actually went live so performance comparisons use the correct dates."],
      ["How to spot overlap between service pages", "Check whether two pages offer the same service to the same audience and ask the visitor to take the same action. If they do, compare which one already gets relevant visits and which has the clearer scope before making changes. If they represent genuinely different offers, make the difference visible in the copy and in the links that lead to them."],
    ],
  },
  "google-ads": {
    title: "What to prepare before a Google Ads launch",
    copy: "Bring your priority service, coverage area, landing pages and any existing campaign history. Tell us what makes an enquiry worth following up and who will handle the responses.",
    topics: [
      ["How to compare Google Ads proposals", "Read the scope for campaign setup, ongoing reviews, conversion tracking and landing-page work. Ask what you will pay the platform, what is included in the management fee, and who is responsible for making changes on the website. Look for an agreed definition of a useful enquiry and a clear explanation of what the first campaign is intended to learn. This makes it easier to compare proposals that offer different levels of support."],
      ["When a landing page needs work first", "Check that a visitor can recognise the offer from the ad and confirm whether it suits them without searching through multiple pages. Include the area served, relevant scope and a clear enquiry option. Test on a phone and send a sample enquiry to confirm it reaches the intended person. If the enquiry route fails or the offer is unclear, fixing those issues gives the campaign a better starting point and makes the data easier to interpret."],
      ["What to keep when handing over an account", "Before replacing campaigns, record which campaigns are active, which destinations they use, and how actions are currently measured. Keep access with an account owner at the business and give the team managing the campaign the permissions it needs. Retain enough history to understand where prior spend went. If you plan to change the definition of a conversion, note the date of the change. A comparison between periods can otherwise make results look stronger or weaker simply because different actions are being counted. This matters when the business is deciding which campaign to continue."],
    ],
  },
  "meta-ads": {
    title: "What to prepare before a Meta Ads launch",
    copy: "Bring the offer, approved images or footage, and the questions prospects usually ask. Decide who will respond to the messages or forms the campaign generates.",
    topics: [
      ["Creative approval", "Agree who supplies the photos or footage and who signs off on the ads."],
      ["Budget and fees", "Agree on ad spend, the management fee and any separate production costs."],
      ["Enquiry ownership", "Assign someone to follow up and record which enquiries fit the offer."],
    ],
  },
  "social-media-marketing": {
    title: "What to prepare before planning social content",
    copy: "Collect the questions your customers ask, the services you want to promote and examples of photos or updates you can share. Identify who can check technical facts and who signs off the content. A workable calendar depends on those decisions. Share any events or seasonal changes that will affect the plan, such as when a service opens for bookings or when the business has limited availability.",
    topics: [
      ["Profiles and priorities", "Send your profile links and tell us which services or upcoming dates to feature."],
      ["Photos and footage", "Share approved brand assets and examples of your work, with permission to publish them."],
      ["Review and replies", "Name who signs off on posts and who handles comments and messages."],
    ],
  },
  "website-development": {
    title: "What to bring to the first website review",
    copy: "Share the current site, priority services and any pages that ads or partners link to. Identify who can approve content and manage domain and hosting access.",
    topics: [
      ["Current site and key pages", "Share your site URL and flag pages linked from ads, search or partner sites."],
      ["Content and features", "Share brand assets, service details and any forms, payments or other integrations you need."],
      ["Access and responsibilities", "Identify who manages the domain and hosting, approves the site and handles updates after launch."],
    ],
  },
  "branding-design": {
    title: "What to prepare for a branding project",
    copy: "Gather the assets you use today and a few examples of where they are difficult to apply. Identify which channels matter first and who needs to reuse the work afterwards. Tell us whether there are existing elements your customers recognise and what must be preserved. A clear brief can save time that would otherwise be spent exploring design changes the business does not need.",
    topics: [
      ["Existing assets", "Share your current logo, guidelines and examples of what should stay or change."],
      ["Where the design will appear", "Tell us which website pages, social formats or campaign placements matter first."],
      ["Approval and editing", "Identify who signs off and who needs to edit the templates after handover."],
    ],
  },
};
