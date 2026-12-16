import { growthPackages } from "../packages";
import type { ServiceId } from "@/lib/siteConfig";
import type { PostContent } from "./types";

const starter = growthPackages[0];

export const localSearchPosts = [
  {
    slug: "seo-cost-in-bangalore",
    title: "SEO Cost in Bangalore",
    description: "See Ortix Digital’s starting SEO plan for Bangalore businesses, what changes the price, and how to compare agency quotes for audits, content and ongoing work.",
    sections: [
      {
        heading: "How much does SEO cost in Bangalore?",
        copy: `Ortix Digital lists its ${starter.name} plan at ${starter.monthlyPrice} per month. The plan starts with one channel, with basic SEO or social media management as the options. This is Ortix Digital’s published package range. Ask for a proposal that confirms which SEO work is included for your website.\n\nThe scope depends on which services and pages you want to improve, what work your site already needs and who can implement changes. A business with one location and a few service pages has a different brief from a business managing several branches or planning a website migration.`,
      },
      {
        heading: "What should an SEO quote include?",
        copy: "Ask for a starting review, a list of pages to work on and a way to see what was completed. The technical review can cover whether priority pages are indexable, how they are linked and where redirects take visitors. Page work can include titles, headings, clearer service information and links to related pages. Confirm who makes the edits and who checks them after they go live.\n\nIf you have an eligible Google Business Profile, ask whether checking the profile is part of the local SEO scope. Identify who updates the hours, contact details and services when they change. For reporting, agree on the priority landing pages, relevant searches and enquiry actions you will review together.",
      },
      {
        heading: "Why can two agencies quote different fees?",
        copy: "One quote may cover recommendations while another includes writing, developer time and implementation. Compare the work you will receive and the work your team still needs to do. Ask each agency to identify the first pages it would improve, how much content is included and what would require a separate estimate.\n\nThe condition of the website matters. A Bengaluru business with a few service pages and a working enquiry form may need focused updates. A larger site with duplicate pages, a planned migration or a broken booking journey needs more investigation. Tell the agency about planned changes, approvals and technical constraints before it quotes.",
      },
      {
        heading: "When does a one-off audit make sense?",
        copy: "An audit is useful when you need to understand a specific problem, such as priority pages missing from search or a traffic change after a redesign. Ask for a prioritised list of findings, evidence for each issue and the person responsible for each fix. Agree on how you will tell whether the fix worked.\n\nOngoing SEO makes more sense when you regularly add services, need support implementing recommendations or want to review how improved pages perform. Ask what the first month covers and how later work is planned. A monthly review should record completed tasks, what changed in search visibility or enquiries, and the next decision.",
      },
      {
        heading: "What should you confirm before accepting a proposal?",
        copy: "Ask whether the fee includes content production, development and reporting. Confirm access to your website and Search Console, the time needed for approvals and what happens to unfinished work if the arrangement ends. Ask for an example of an action log so you can see how recommendations and completed tasks are recorded.\n\nAgree on a first objective you can observe, such as making key pages discoverable and giving phone visitors an easier way to enquire. Review search visibility alongside enquiry quality and customer feedback. If a provider offers a fixed ranking promise, ask them to explain the actual deliverables and reporting instead.",
      },
    ],
    reference: { href: "/pricing/", label: "Compare Ortix Digital’s monthly growth plans" },
    relatedServices: ["seo", "website-development"],
  },
  {
    slug: "seo-vs-google-ads-for-local-businesses",
    title: "SEO vs Google Ads for Local Businesses",
    description: "Compare SEO and Google Ads for local businesses. See when each channel fits, how to budget for a paid search test and how to judge the enquiries you receive.",
    sections: [
      {
        heading: "What is the difference between SEO and Google Ads?",
        copy: "SEO improves how people can find your business in unpaid search results through work on your website and, where applicable, your local business presence. Google Search ads let you enter auctions for paid placements on relevant searches. Buying ads does not improve organic rankings. Both channels can send customers to the same service page and can be measured against the same enquiry goals.\n\nFor a Bengaluru business, the choice often depends on urgency, the state of the website and the budget. SEO suits a business building useful pages for recurring customer searches. A paid search test fits a business that has a clear offer, can handle enquiries now and has a budget to learn which searches lead to suitable work.",
      },
      {
        heading: "When should a local business start with SEO?",
        copy: "Prioritise SEO when buyers regularly search for your services and your website needs clearer pages to answer their questions. Start with services your team can deliver consistently. Explain what each service covers, which areas you serve and how a customer can get a quote. Use Search Console to check whether Google can index those pages and which queries already bring visitors.\n\nFor example, a repair business serving Yelahanka could improve its main repair pages, explain actual coverage and check that its eligible business profile matches the website. This illustrates where to focus before adding new pages. Search visibility can take time to reflect changes, and rankings cannot be guaranteed.",
      },
      {
        heading: "When does a Google Ads test make sense?",
        copy: "Consider paid search if a specific service has a useful landing page, the business can answer enquiries promptly and you know which areas you can serve. Set a budget you can afford to spend on the test. Separate platform spend from management, landing-page and tracking fees so you understand the full cost.\n\nFor example, an installation business with appointments available in parts of Bangalore could test a focused group of service searches and review which terms lead to requests it can serve. Test the landing page and conversion tracking before launch. After launch, check whether the search terms and enquiry locations fit your business before raising spend.",
      },
      {
        heading: "How should you compare enquiry quality?",
        copy: "Agree on what counts as a qualified enquiry. A useful starting definition could include a service you offer, a location you serve and enough information for the team to follow up. Track calls, forms and messages where you can. Check which enquiries become quotes or bookings and avoid counting the same person twice when they contact you in two ways.\n\nFor paid search, compare spend with the number and quality of enquiries. For SEO, review visibility and visits on the pages you improved alongside the enquiries they help generate. Record other changes, such as capacity, pricing or an offer update, when you compare periods. Clicks alone do not tell you whether you can win the work.",
      },
      {
        heading: "Can you use SEO and Google Ads together?",
        copy: "Yes. Start with a service page that explains the offer and is easy to use on a phone. Use SEO to make it useful to people comparing services and easy for search engines to discover. Use paid search to test a specific offer or search theme. Feedback from enquiries can help you make the page clearer and identify questions to answer in future content.\n\nIf you must choose one this month, fix the website first when visitors cannot understand the offer or send an enquiry. Choose a paid search test when the page works and you need to test demand soon. Choose SEO when you can invest steadily in pages that answer searches your customers make throughout the year.",
      },
    ],
    reference: { href: "https://developers.google.com/search/docs/fundamentals/do-i-need-seo", label: "Google Search Central’s guidance on SEO and paid search" },
    relatedServices: ["seo", "google-ads", "website-development"],
  },
] satisfies (PostContent & {
  reference: { href: string; label: string };
  relatedServices: readonly ServiceId[];
})[];
