type GuideExtras = {
  topic: string;
  accent: string;
  checklist: string;
  tasks: string[];
  questions: [string, string][];
  cta: [string, string, string];
  serviceHeading: [string, string];
};

export const guideExtras: Record<string, GuideExtras> = {
  "google-ads-budget-first-test": {
    topic: "Google Ads",
    accent: "First Google Ads Test",
    checklist: "Campaign budget checklist",
    tasks: [
      "Choose one service, one area and one enquiry you want to measure.",
      "Separate the ad spend limit from setup, management and page costs.",
      "Send a test enquiry and confirm it appears in your records.",
      "Set a review date and agree when to pause or extend the test.",
    ],
    questions: [
      ["Should my test budget include management fees?", "Include them in your total project cost. Keep a separate figure for the amount available to spend on clicks."],
      ["What if I get clicks but no calls?", "Check the searches behind the clicks. Then try calling from the landing page on a phone and confirm the team receives the call before increasing spend."],
    ],
    cta: ["Planning your", "first campaign?", "Bring your service area, spending limit and target enquiry. We can help you define a test that answers one clear question."],
    serviceHeading: ["What will support", "your campaign?"],
  },
  "meta-instant-forms-vs-landing-pages": {
    topic: "Meta Ads",
    accent: "Which to Use?",
    checklist: "Lead capture checklist",
    tasks: [
      "Use the same offer and audience for both routes.",
      "Ask only for the details needed to respond.",
      "Submit a test lead through each route and check who receives it.",
      "Compare spend per qualified enquiry and bookings by source.",
    ],
    questions: [
      ["When is an instant form enough?", "A short form works well for a straightforward callback request when the ad explains the offer and the team can respond with the details collected."],
      ["How do I compare leads from both routes?", "Record the source, whether you reached the person, whether the request fit your service and whether it led to a booking. Give both groups the same follow-up window."],
    ],
    cta: ["Where should your", "ad send people?", "Share your offer and the questions your team asks on the first call. We can help you choose and test the right enquiry route."],
    serviceHeading: ["Who handles", "the next enquiry?"],
  },
  "social-media-content-calendar": {
    topic: "Social media",
    accent: "Content Calendar",
    checklist: "Content planning checklist",
    tasks: [
      "Choose a customer question for each post.",
      "Assign a channel, format and next action.",
      "Name the writer and reviewer and set an approval date.",
      "Schedule a review of replies, saves and relevant enquiries.",
    ],
    questions: [
      ["How far ahead should I plan?", "Start with the next week if approvals are unpredictable. Plan recurring topics further ahead and leave room for timely customer questions."],
      ["Can I reuse one idea across channels?", "Yes. A customer question might become a short demonstration on social media and a detailed email for subscribers. Adapt the format and next step to each audience."],
    ],
    cta: ["Need a publishing schedule", "your team can keep?", "Bring your current channels and approval process. We can help you plan a month of useful posts around real customer questions."],
    serviceHeading: ["Where else can you", "reach your audience?"],
  },
  "website-brief-for-service-business": {
    topic: "Website planning",
    accent: "Service Business",
    checklist: "Website brief checklist",
    tasks: [
      "List the services, locations and actions the site must support.",
      "Assign an owner for copy, images and brand assets.",
      "Map each form submission to the person who will respond.",
      "Agree on launch tests, redirects, access and ongoing maintenance.",
    ],
    questions: [
      ["Can I request a quote before the copy is ready?", "Yes. Supply a page list and a sample service description. Ask the developer to specify who writes, reviews and uploads the remaining copy."],
      ["How do I compare two website proposals?", "Check both against the same list of pages, integrations, launch tests and support tasks. Ask each supplier to identify exclusions and recurring charges."],
    ],
    cta: ["Ready to review", "your website brief?", "Share your page list and enquiry process. We can help identify missing requirements before development begins."],
    serviceHeading: ["What does your", "website need?"],
  },
  "seo-cost-in-bangalore": {
    topic: "SEO pricing",
    accent: "in Bangalore",
    checklist: "SEO proposal checklist",
    tasks: [
      "List the services and areas the proposal covers.",
      "Separate initial audit fees from recurring work.",
      "Confirm who will implement technical fixes and approve content.",
      "Agree on reporting, account access and the first review date.",
    ],
    questions: [
      ["Does an audit fee include implementation?", "Check the written scope. Ask which changes the provider will make, which need a developer and whether the fee covers checking the fixes afterwards."],
      ["What should I ask for in a monthly report?", "Ask for the pages changed, the reason for each change, the search and enquiry data available, and the work proposed for the next month."],
    ],
    cta: ["Comparing", "SEO proposals?", "Bring your website and priority services. We can help you identify the tasks, responsibilities and costs to compare."],
    serviceHeading: ["What should your", "SEO budget cover?"],
  },
  "seo-vs-google-ads-for-local-businesses": {
    topic: "Local search",
    accent: "Local Businesses",
    checklist: "Search channel checklist",
    tasks: [
      "Choose a service and a location to compare.",
      "Test the enquiry route on a phone.",
      "Set a timeline and separate advertising costs from website work.",
      "Track qualified enquiries and bookings by channel without counting duplicates.",
    ],
    questions: [
      ["Can both channels use the same service page?", "Yes, when the page answers the search question, matches the ad offer and gives visitors a clear way to enquire. Record the traffic source for each enquiry."],
      ["What if the same customer calls and submits a form?", "Record both interactions against one enquiry. Keep the original source and any later contact details so your team can review the full journey."],
    ],
    cta: ["Deciding where to", "invest first?", "Share your target area, service page and timeline. We can help you weigh a paid search test against ongoing SEO work."],
    serviceHeading: ["Which channel fits", "your next goal?"],
  },
};
