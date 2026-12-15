import type { ServiceGuide } from "../service-guides";
import { starterGrowthStartingPrice } from "../packages";

const pagesPerMonth = "TODO_REPLACE: number of SEO pages included per month by plan";
const reportCadence = "TODO_REPLACE: confirmed SEO report delivery cadence";

export const seoScope = {
  pages: pagesPerMonth.startsWith("TODO_REPLACE:")
    ? "The proposal lists the pages in scope and how many we can update each month."
    : `Pages included per month: ${pagesPerMonth}.`,
  reporting: reportCadence.startsWith("TODO_REPLACE:")
    ? "We confirm when the report is delivered and who reviews it in your proposal."
    : `Report delivery cadence: ${reportCadence}.`,
};

export const searchGuides = {
  seo: {
    description: "Get SEO services in Bangalore for technical audits, keyword mapping, on-page updates and local SEO. See what Ortix Digital checks and what to fix first.",
    sections: [
      { title: "When SEO makes sense", copy: "SEO can help when customers search for the services you offer, but the pages they need are hard to find or give them too little information. An established business might have a strong homepage and still lack a useful page on the service people search for most. A new site may need a clearer structure before regular content publishing makes sense. We start by identifying what limits visibility for your priority services and what needs to change on the site." },
      { title: "What our SEO services include", copy: "See what we check and what you can expect to receive. Your proposal sets out which deliverables are in scope, who implements the changes, and how we’ll verify the work.", topics: [
        ["Technical SEO audit", "We trace how search engines discover and index your priority pages. We check internal links, redirects, canonical tags and sitemap entries, then look for mobile issues that make those pages harder to use. Findings identify the affected URLs, why each issue matters and what to check after a fix goes live."],
        ["Keyword map", "We group searches by what the customer is trying to do, such as comparing providers or requesting a quote. Then we match each group to the most useful page. If two pages target the same need, or a priority service has no suitable page, the map shows where to consolidate coverage or fill the gap."],
        ["On-page updates", `We review titles, headings, internal links and the details customers need before they enquire. For a service page, that might mean clarifying the scope, areas served and what to share for a quote. We record the agreed edits and their publication status. ${seoScope.pages}`],
        ["Local SEO", "We check how your site explains where you work and how customers can contact or visit you. Where a Google Business Profile is applicable, we review how its business details and website link match the site. We recommend location pages where there’s useful information specific to that area."],
        ["Service-page content planning", "We identify the questions a customer needs answered before they can choose a service, such as what’s included, what affects the quote and what happens after they get in touch. The plan sets out what to add or revise, which details need your approval and where related pages can link to it."],
        ["Monthly reporting", `For ongoing SEO, the monthly review puts work completed alongside the search queries and pages we’re monitoring. If enquiry tracking is available, it adds that context too. We flag anything that affects interpretation, such as a tracking change, and explain what to prioritise next. ${seoScope.reporting}`],
      ] },
      { title: "How we measure organic search progress", copy: "We record a baseline for priority pages and compare similar periods when there is enough data to interpret. Each measure answers a different question about discovery or enquiries." },
      { title: "Illustrative SEO plan for a Bengaluru service business", copy: "Imagine a company that offers office renovation, yet all its organic visits go to a homepage covering several unrelated services. We would review the searches for office renovation and create or improve a page that explains project types, service areas and what to include in an enquiry. The homepage and any related guides would link to it. After publishing, we would verify that the page is discoverable and review whether relevant queries and enquiries begin to appear. This example illustrates how site structure, copy and tracking work together." },
    ] as const,
    faq: [
      ["How much does SEO cost in Bangalore?", `The published Starter Growth range begins at ${starterGrowthStartingPrice} per month and can include basic SEO as an option. Your SEO quote depends on the condition of the site, the pages in scope and who will implement changes. Ask for the work and any separate costs to be listed in writing.`],
      ["How should I choose between SEO and Google Ads?", "SEO works on organic discovery through your website and relevant local information. Google Ads uses a media budget to reach people searching now. If the same enquiry page supports both channels, improve it first and decide which channel fits your timeline."],
      ["How long does SEO take?", "There’s no fixed timeline. We can verify a technical fix after it goes live, while trends in search visibility and enquiries need more time and enough data to assess. Your starting point, competition and how quickly changes go live all affect the timeline."],
      ["Can you guarantee a ranking?", "We do not guarantee a ranking, a date by which it will happen or a number of enquiries. We can agree on what we will audit, change and verify. Search results can shift as competitors, search systems and customer behaviour change."],
      ["How often will we receive an SEO report?", `For an ongoing monthly engagement, the review covers changes made, observed search activity and the next priorities. ${seoScope.reporting} If the tracking or comparison window is limited, the review will explain what can be assessed.`],
      ["What do you need from us?", "Share your website, priority services, coverage areas and examples of enquiries that are a good fit. Name a contact who can approve edits. If we need Search Console, analytics or site access, we agree on the permissions and timing with your account owner."],
      ["Do I need a new website to improve SEO?", "Usually, you can keep your existing website. We first check whether we can update priority pages, improve navigation, manage redirects and fix issues across templates. We’ll discuss a rebuild if the platform repeatedly blocks those changes."],
      ["How is local SEO different from general SEO?", "Local SEO focuses on discovery when distance, coverage or an in-person visit matters. It gives customers useful answers about where you work, what you offer in the area and how to contact you. General SEO can also serve searches where location has little effect on the answer."],
    ],
    related: ["website-development", "google-ads"],
  },
  "google-ads": {
    description: "Get Google Ads management in Bangalore for Search campaigns. Plan keywords, check search terms and track enquiries before deciding where to spend more.",
    sections: [
      { title: "When Google Search Ads make sense", copy: "Start with one service your team can deliver. Before you commit ad spend, check whether people search for it, whether the page explains the offer and whether your team can follow up." },
      { title: "What Google Ads management includes", copy: "Before you approve ad spend, we agree which service to advertise, where the ads should run, which page people will land on and what counts as an enquiry. If you already run ads, we review the existing account before recommending what to keep or change.", topics: [
        ["Search campaign setup", "We organise ad groups around what customers are searching for and set location targeting around the areas your team can serve. We confirm account access, the priority offer and the media budget before launch."],
        ["Search terms and negative keywords", "We choose keywords for the services you sell and review the actual searches Google reports after launch. For example, a business selling installation services may exclude searches for jobs or training courses."],
        ["Conversion tracking", "We test agreed actions such as completed forms and report contact clicks separately where the setup allows. If your team can identify qualified enquiries, we use that feedback to check how well the campaign is reaching the right people."],
        ["Search ad copy", "We write headlines and descriptions that state the service, match what the landing page offers and give customers a clear next step."],
        ["Landing-page review", "We check whether the offer and service area are easy to understand on a phone. We also check that the form or contact route works before sending paid traffic to it."],
        ["Budget and lead review", "We compare spend against the agreed budget and review which searches generated tracked enquiries. Your team’s feedback helps us decide where to adjust targeting, bids or spend."],
      ] },
      { title: "How we review budget and lead quality", copy: "Start with one priority service and a budget you’re comfortable testing. We review where the spend went and what your team learned about the enquiries before recommending any increase.", topics: [
        ["Spend and search terms", "Compare actual spend with the agreed budget and review the available search terms for irrelevant traffic."],
        ["Tracked enquiries", "Review completed forms and other configured enquiry events. Report contact clicks separately where the tracking setup supports it."],
        ["Qualified enquiries", "Use your team’s feedback to see which enquiries fit the advertised service and area."],
        ["Next adjustment", "Explain what we would change in keywords, ad copy, targeting or spend, and which evidence supports the change."],
      ] },
      { title: "Example: Office renovation in Bengaluru", copy: "An office renovation company could test a Search campaign for commercial fit-outs in the areas it serves. The landing page could show the types of fit-outs it accepts and ask for the property type and location. If the search terms report shows home repair queries, the team can review which ones to exclude." },
    ],
    faq: [
      ["How much should I spend on Google Ads?", "Start with a budget for one priority service. We consider search demand in your target areas and the value of a qualified enquiry before suggesting a starting budget."],
      ["Can you work with an existing Google Ads account?", "Yes. We review campaign history, account access and conversion settings before recommending what to keep or change."],
      ["When can we assess Google Ads results?", "We can check delivery and tracking soon after launch. Assessing lead quality takes enough relevant enquiries for your team to review. The timing depends on demand, budget and how well the landing page matches the offer."],
      ["What counts as a qualified enquiry from Google Ads?", "We agree the criteria with your team before launch. For example, a qualified enquiry could be someone within your service area who wants the work you advertised. We use your team’s feedback to assess fit and record contact clicks separately where tracking allows."],
      ["What does Google Ads management cost in Bangalore?", "Management fees depend on campaign scope, account setup and tracking needs. The media budget you pay Google is separate."],
      ["Can Google Ads target specific areas of Bangalore?", "We can set location targeting for the areas your team serves, then review whether the enquiries actually come from those areas."],
    ],
    related: ["seo", "website-development", "meta-ads"],
  },
} satisfies Record<string, ServiceGuide>;
