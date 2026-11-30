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
      ["Agree who makes the creative", "Confirm which assets you can supply and who signs off on new variations. List any production costs separately from the media budget."],
      ["Record why leads are unsuitable", "A simple note such as wrong area, wrong service or no answer gives us something specific to investigate before changing the campaign."],
    ],
  },
  "social-media-marketing": {
    title: "What to prepare before planning social content",
    copy: "Collect the questions your customers ask, the services you want to promote and examples of photos or updates you can share. Identify who can check technical facts and who signs off the content. A workable calendar depends on those decisions. Share any events or seasonal changes that will affect the plan, such as when a service opens for bookings or when the business has limited availability.",
    topics: [
      ["What to look for in a social media scope", "Distinguish planning, writing, design, video production, publishing and replying to messages. Decide what the business can handle and what it needs help with. A calendar should make approval deadlines and asset requirements clear. If certain posts rely on filming or customer permission, plan realistic alternatives so that useful content can still go out when material is delayed. Confirm how performance will be reviewed and what a review will help you decide."],
      ["How to build a useful content backlog", "Ask sales and service staff to note questions that come up in real conversations. Each question can become an explainer, a comparison or a prompt for a longer guide on the website. Revisit the list after publishing to see which answers create better conversations and which topics need more detail. This approach makes the calendar more relevant and gives the business reasons to publish beyond keeping a channel active."],
      ["What to check before publishing", "Read the post as someone who has never heard of the business. The opening lines or first frame should make the subject clear, and any related link should help a reader take the promised next step. Check captions, crop boundaries, service details and permissions for photos before approval. Decide how your team will respond if comments or messages raise a question the post did not cover. When an update changes availability, include a clear timeframe so people do not act on old information later. A quick check like this makes each post easier to use and reduces preventable edits after it goes live."],
      ["Plan how your website and profiles support one another", "A post about a service can link to a page with fuller explanations for people ready to enquire. The service page can answer questions the social post raises, such as what is included or which areas are covered. Follow the link on a phone before publishing. If people repeatedly ask the same question after reading both, use that feedback to clarify the most relevant page."],
    ],
  },
  "website-development": {
    title: "What to bring to the first website review",
    copy: "Share the current site, priority services and any pages that ads or partners link to. Identify who can approve content and manage domain and hosting access.",
    topics: [
      ["Agree what you will receive", "The proposal should identify the pages, integrations, content responsibilities and launch checks. Confirm who makes updates after the project ends."],
      ["Test the handover", "Ask a site owner to edit a page and retrieve a test enquiry. Record who has access to the live site and its supporting accounts."],
    ],
  },
  "branding-design": {
    title: "What to prepare for a branding project",
    copy: "Gather the assets you use today and a few examples of where they are difficult to apply. Identify which channels matter first and who needs to reuse the work afterwards. Tell us whether there are existing elements your customers recognise and what must be preserved. A clear brief can save time that would otherwise be spent exploring design changes the business does not need.",
    topics: [
      ["What to agree before design starts", "Confirm what is included in the identity, how concepts will be reviewed and who makes the final decision. Discuss where assets will appear and which file formats your team needs. If the same system must work for a site, paid ads and everyday social posts, bring examples of the content those formats carry. Planning real applications early helps prevent a direction that works only at a large size or with unusually short text."],
      ["How to review design work in context", "Ask to see the identity in a realistic layout where the customer needs to read or do something. A website banner needs a readable heading and next step. An ad still has to communicate the offer in a small placement. A template should work when staff replace the image or change the copy. These checks make design feedback more concrete and help confirm that the finished assets will be useful in routine work."],
      ["How to roll out updated branding", "Start with the places customers see most often. For a service business those may include the homepage, key ads, social profiles and materials used when responding to enquiries. Identify old assets that should be replaced and any campaigns that need to keep their current files until a planned end date. Make the approved assets easy for staff to find. An organised rollout prevents customers from seeing several different versions of the identity at once and gives the team time to confirm that links, file sizes and layouts still work in each channel."],
      ["When to update the guidelines", "If the business adds a new channel or begins to produce a format the original design never covered, review what the team had to improvise. Add a practical example to the guidelines once the new format is agreed. That is usually more useful than creating extra rules in advance for materials the business may never need."],
    ],
  },
};
