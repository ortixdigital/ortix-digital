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
      { title: "What our SEO services include", copy: "The scope below describes the work we can plan together. The audit sets the order of work, and the proposal records who implements each change, which pages are included, and how we will check the result.", topics: [
        ["Technical SEO audit", "We check whether search engines can discover and index priority pages. That includes internal links, redirects, canonical tags, sitemap entries and the mobile experience. You get a list of affected URLs, what we found, and what to fix first. When a change goes live, we revisit the affected URLs and record what we could verify."],
        ["Keyword map", "We map priority searches to the page best placed to answer them. The working document identifies the topic, what the searcher is trying to do and the intended URL. It also shows gaps where an existing page falls short. This gives your team a way to spot overlap before writing a new service page or guide."],
        ["On-page updates", `We review page titles, headings, internal links and the information a visitor needs to act. For a service page, that may include scope, areas served, and what to provide when asking for a quote. We record what changed and when it was published. ${seoScope.pages}`],
        ["Local SEO", "We review how the website describes your coverage and how visitors confirm contact details or appointment arrangements. Where a Google Business Profile is applicable, we check that its information and website link help customers take the next step. We recommend a separate area page when there is enough useful local information to justify it."],
        ["Service-page content planning", "Identify what customers still need to know before they enquire. Plan updates or new pages around those questions and link them from relevant sections of the site."],
        ["Monthly reporting", `A monthly review covers work completed, the priority pages and searches we are watching, and enquiries where tracking is available. We record any limitations, such as a recent tracking change, and identify the next task with a reason for doing it. ${seoScope.reporting}`],
      ] },
      { title: "How we measure organic search progress", copy: "We record a baseline for priority pages and compare similar periods when there is enough data to interpret. Each measure answers a different question about discovery or enquiries." },
      { title: "Illustrative SEO plan for a Bengaluru service business", copy: "Imagine a company that offers office renovation, yet all its organic visits go to a homepage covering several unrelated services. We would review the searches for office renovation and create or improve a page that explains project types, service areas and what to include in an enquiry. The homepage and any related guides would link to it. After publishing, we would verify that the page is discoverable and review whether relevant queries and enquiries begin to appear. This example illustrates how site structure, copy and tracking work together." },
    ] as const,
    faq: [
      ["How much does SEO cost in Bangalore?", `The published Starter Growth range begins at ${starterGrowthStartingPrice} per month and can include basic SEO as an option. Your SEO quote depends on the condition of the site, the pages in scope and who will implement changes. Ask for the work and any separate costs to be listed in writing.`],
      ["How should I choose between SEO and Google Ads?", "SEO works on organic discovery through your website and relevant local information. Google Ads uses a media budget to reach people searching now. If the same enquiry page supports both channels, improve it first and decide which channel fits your timeline."],
      ["How long does SEO take?", "The order of milestones matters. First we can check whether a fix went live and whether search engines can discover the affected page. Meaningful trends in visibility and enquiries take longer to read. Competition, existing site issues and publishing delays all influence that timeline."],
      ["Can you guarantee a ranking?", "We do not guarantee a ranking, a date by which it will happen or a number of enquiries. We can agree on what we will audit, change and verify. Search results can shift as competitors, search systems and customer behaviour change."],
      ["How often will we receive an SEO report?", `For an ongoing monthly engagement, the review covers changes made, observed search activity and the next priorities. ${seoScope.reporting} If the tracking or comparison window is limited, the review will explain what can be assessed.`],
      ["What do you need from us?", "Share your website, priority services, coverage areas and examples of enquiries that are a good fit. Name a contact who can approve edits. If we need Search Console, analytics or site access, we agree on the permissions and timing with your account owner."],
      ["Do I need a new website to improve SEO?", "Many sites can be improved in place. We first check whether you can edit priority pages, adjust navigation, manage redirects and fix recurring template issues. A rebuild is worth discussing if those constraints repeatedly block work or the site cannot support the information customers need."],
      ["How is local SEO different from general SEO?", "Local SEO focuses on discovery when distance, coverage or an in-person visit matters. It gives customers useful answers about where you work, what you offer in the area and how to contact you. General SEO can also serve searches where location has little effect on the answer."],
    ],
    related: ["website-development", "google-ads"],
  },
  "google-ads": {
    description: "Get Google Ads management in Bangalore for Search campaigns. Plan keywords, check search terms and track enquiries before deciding where to spend more.",
    sections: [
      { title: "When Google Search Ads make sense", copy: "Use Search campaigns when people already look for what you sell and you can respond to enquiries. Start with an offer you can fulfil and a landing page that clearly explains the service, coverage and next step. If the website keeps losing form submissions or missed calls go unanswered, address those gaps before paying for more traffic." },
      { title: "What Google Ads management includes", copy: "The first plan identifies the service, location, budget, landing page and conversion action the campaign will use. That gives you a clear brief to approve before spend begins.", topics: [
        ["Search campaign setup", "We group keywords by the service and buying intent, then match ad copy to a suitable page. We review location targeting, account access and what your business actually offers before launch."],
        ["Search terms and negative keywords", "We review the searches that led to ad impressions where the account provides that data. Job searches or services you do not provide may need exclusions. Relevant searches may reveal that a campaign needs different copy or a more specific page."],
        ["Conversion tracking", "We test agreed actions such as a completed enquiry and distinguish them from weaker signals such as tapping a phone number. If your sales team can flag qualified leads, we use that feedback to assess what the platform recorded."],
        ["Search ad copy", "Write ads around the service, location and offer customers will see on the landing page."],
        ["Landing-page review", "Check that the page answers the search, works on mobile and gives visitors a clear way to enquire."],
        ["Budget and lead review", "Compare spend against the agreed cap and use qualified enquiry feedback to decide what to adjust."],
      ] },
      { title: "How we review budget and lead quality", copy: "Agree the media cap before launch. The fee for management and what you pay Google are separate. An initial review should explain whether the campaign can gather enough relevant traffic to make a useful decision.", topics: [
        ["What to look for in PPC reporting", "Review spend against the cap, which searches used it, and whether enquiries match the service you advertised. A report should say what changed and what evidence supports the next decision."],
      ] },
      { title: "Illustrative campaign for a local service provider", copy: "A commercial renovation firm might exclude home repair searches and advertise to people looking for office refurbishments. If the resulting enquiries still omit the property type, we would first check whether the ad and landing page explain which projects the firm takes on." },
    ],
    faq: [
      ["How much should I spend on Google Ads?", "Start with a budget that fits the demand and the value of a qualified enquiry. Testing one priority service makes it easier to interpret results than spreading a small budget across several offers."],
      ["Can you work with an existing Google Ads account?", "Yes. We review campaign history, access and conversion settings before deciding what to keep. Useful historical data can help identify which search themes and landing pages deserve another look."],
      ["How quickly can I expect enquiries?", "The timing depends on demand, ad review, budget, and how well the landing page fits the search. We can check early whether ads deliver and tracking works, then assess enquiries as they come in."],
      ["Do I also need SEO?", "It depends on your goals. Ads can support an immediate test of a specific offer. SEO makes service pages easier to discover organically. The two can share useful research without using the same success measures."],
      ["What does Google Ads management cost in Bangalore?", "Management fees depend on campaign scope, account setup and tracking needs. The media budget you pay Google is separate."],
      ["Can Google Ads target specific areas of Bangalore?", "We can set location targeting for the areas your team serves, then review whether the enquiries actually come from those areas."],
    ],
    related: ["seo", "website-development", "meta-ads"],
  },
} satisfies Record<string, ServiceGuide>;
