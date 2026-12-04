import type { ServiceId } from "@/lib/siteConfig";

export type AreaChecklist = readonly [title: string, copy: string];
export type AreaService = readonly [id: ServiceId, copy: string];
export const locationsPath = "/locations/";

export const yelahanka = {
  slug: "yelahanka",
  name: "Yelahanka",
  description: "Explore local marketing for Yelahanka New Town businesses, with guidance on search visibility, paid ads and helping nearby customers reach you online.",
} as const;

export const hebbalContent = {
  title: "Digital Marketing Agency in Hebbal, Bangalore",
  description: "Ortix Digital helps Hebbal businesses turn local SEO, Google Ads and mobile websites into calls, appointments and site-visit enquiries. Get a free audit.",
  painPoints: [
    ["Customers can’t find you on Google Maps", "If your clinic, shop or service rarely appears when nearby customers search, start with local SEO. We’ll check your Google Business Profile and whether your website clearly explains what you offer and where you operate."],
    ["Your ads get clicks, but few enquiries turn into bookings", "If calls come from outside your service area or leads never confirm a visit, review your Google Ads targeting, search terms and enquiry form. Use confirmed appointments and site visits to judge which ads to keep running."],
    ["People visit your website but don’t call or book", "If visitors have to search for your number, opening hours or booking link, review the mobile page first. Make the next step easy to find, whether it’s a call, WhatsApp message or appointment request."],
  ],
  industries: [
    ["Clinics and dental practices", "Pair local SEO with treatment pages and a direct appointment request. Give reception the service and preferred time so staff can confirm availability."],
    ["Real estate and apartment projects", "Use Meta Ads to introduce the project and a mobile landing page to capture budget and preferred site-visit dates. Track confirmed visits in your CRM."],
    ["Cafés and local shops", "Promote offers through social media and send interested customers to up-to-date menus, hours or a pickup enquiry."],
    ["Home and appointment-based services", "Use Google Ads for jobs your team can take, then collect the PIN code, issue and preferred time through WhatsApp automation."],
    ["Fitness studios", "Publish class schedules on your website and give interested customers a simple trial booking. Use opt-in WhatsApp follow-up to confirm their slot."],
    ["Car service centres", "Create service pages that explain what’s included. Use a quote form to collect vehicle details, then track which requests become workshop bookings."],
  ],
  auditSteps: [
    ["Check local visibility and targeting", "Review the service pages customers can find on Google and whether any paid campaigns match the parts of Hebbal your team serves."],
    ["Follow a mobile enquiry", "Try a call, WhatsApp message or visit request and check whether your team gets the details it needs to respond."],
    ["Choose a booking outcome to track", "Agree on what counts as a useful lead, such as a confirmed appointment or site visit, and prioritise the changes that support it."],
  ],
} as const;

export const serviceAreas = [
  {
    slug: "hebbal", name: "Hebbal",
    description: hebbalContent.description,
    heading: "Turn service-area searches into bookable visits",
    checklist: [
      ["Show where you take appointments","State which parts of Hebbal you visit and which services customers can book. If availability varies, explain how you confirm a visit window."],
      ["Ask for the pin code early","Collect the customer’s pin code, service needed and preferred time before confirming a quote. Give callers the same questions as website visitors."],
      ["Review bookings by area","Compare booked visits with out-of-area enquiries. Use that feedback when deciding whether to narrow or expand Search campaign coverage."],
    ],
    featured: [
      ["seo","Improve the service pages customers find on Google and keep your Business Profile aligned with the areas you cover."],
      ["google-ads","Reach people searching for a service your team can deliver in Hebbal."],
      ["website-development","Make service boundaries and appointment requests easy to find on your website."],
    ],
  },
  {
    slug: "whitefield", name: "Whitefield",
    description: "Ortix Digital helps Whitefield businesses use Google Ads, landing pages and CRM follow-up to qualify commercial and residential enquiries before quoting.",
    heading: "Separate commercial and residential enquiries",
    checklist: [
      ["Separate workplace and home requests","Explain what you can do at each type of property. If approval or a site survey is needed, tell customers before they request a quote."],
      ["Ask different questions for each job","For workplace jobs, ask who can approve access and what times work. For home visits, ask for the property type and preferred appointment window."],
      ["Check where qualified enquiries start","If different offers use different landing pages, record which page brought each enquiry and compare how often they lead to suitable jobs."],
    ],
    featured: [
      ["website-development","Design distinct enquiry paths for commercial requests and residential projects."],
      ["custom-crm","Give each type of enquiry an owner and track which requests are ready for a quote."],
      ["google-ads","Separate campaign budgets and search terms for office work and home projects."],
    ],
  },
  {
    slug: "indiranagar", name: "Indiranagar",
    description: "Ortix Digital helps Indiranagar businesses use social promotions, local SEO and mobile websites to bring in reservations, appointments and visits.",
    heading: "Make visits and bookings straightforward",
    checklist: [
      ["Check what customers see in Maps","Compare your public hours, phone number and directions with your website. If you take bookings, show where visitors can reserve a time."],
      ["Explain what happens on arrival","Tell visitors whether they can walk in or need an appointment. Add access instructions only when you can confirm they’re accurate."],
      ["Try booking from a phone","Start with a search for your business, then test the call, booking and directions links. Check that customers can tell whether their booking was confirmed."],
    ],
    featured: [
      ["seo","Make business information and booking options easier to find in local search."],
      ["website-development","Give mobile visitors a clear route from your service information to a booking."],
      ["social-media-marketing","Share current menus, services and events with a direct way to reserve or enquire."],
    ],
  },
  {
    slug: "hsr-layout", name: "HSR Layout",
    description: "Ortix Digital helps HSR Layout businesses match ads to the sectors they serve and use WhatsApp to check coverage before confirming an appointment.",
    heading: "Capture the location information your team needs",
    checklist: [
      ["Explain coverage by sector","If visits depend on the sector or pin code, put the coverage information near the service and quote request. Say how you confirm borderline requests."],
      ["Ask for location in the first enquiry","Request the sector or pin code and the service needed. Use those details to decide whether to offer a callback or ask for more information."],
      ["Track enquiries outside your coverage","Record in-area and out-of-area leads separately. If you run ads, review where qualified requests are coming from before changing the targeting."],
    ],
    featured: [
      ["meta-ads","Test offers with a lead form that captures the customer’s sector or pin code."],
      ["whatsapp-automation","Collect basic location details and hand eligible requests to the right team member."],
      ["website-development","Put sector coverage and service requirements beside the quote form."],
    ],
  },
  {
    slug: "electronic-city", name: "Electronic City",
    description: "Ortix Digital helps Electronic City businesses match Google Ads to the phases they serve and show customers where they can book or request a quote.",
    heading: "Explain availability by phase when it matters",
    checklist: [
      ["Describe availability by phase","If your team covers one phase differently from another, explain the difference near the service description. Include any known limits on appointment times."],
      ["Match the ad to the page","Make sure the landing page explains the same coverage as the ad. Ask which phase the customer is in when that affects the quote or visit."],
      ["Compare confirmed jobs to targeting","Review which phases generated eligible enquiries and booked jobs. Use that comparison to decide what coverage to test next."],
    ],
    featured: [
      ["google-ads","Match Search campaign coverage and ad copy to the phases you can serve."],
      ["website-development","Show phase-specific availability near the quote or booking form."],
      ["custom-crm","Track a lead’s phase and booking outcome so campaigns can be evaluated against completed work."],
    ],
  },
  {
    slug: "koramangala", name: "Koramangala",
    description: "Ortix Digital helps Koramangala businesses use local SEO, ads and WhatsApp to send bookings, pickup orders and stock questions to the right branch.",
    heading: "Route enquiries to the right place",
    checklist: [
      ["Give each branch clear information","If you operate more than one branch, identify which ones handle appointments, pickups or walk-ins. Keep the branch hours and phone numbers visible."],
      ["Connect each offer to the right branch","Link an ad or listing to the location that can honour the offer. Check that the phone and directions buttons point there too."],
      ["Test branch selection on a phone","Follow the booking or pickup journey as a customer. Check that the confirmation names the right location and tells the customer what to do next."],
    ],
    featured: [
      ["seo","Keep branch information consistent across service pages and eligible business listings."],
      ["whatsapp-automation","Route incoming booking or pickup questions to the team responsible for each location."],
      ["meta-ads","Send offers to a page for the branch that can fulfil them."],
    ],
  },
  {
    slug: "manyata-tech-park", name: "Manyata Tech Park",
    description: "Explain service coverage near Manyata Tech Park. Help workplace customers include company, building and access details when they request a visit or quote.",
    heading: "Ask for the information needed for a campus visit",
    checklist: [
      ["Name the details needed for a visit","Ask for the company, building and service required. Explain whether the requester should include an on-site contact for arranging access."],
      ["Tell buyers what happens before quoting","Explain which requests can be priced from the information supplied and which need a site visit. Set out who should approve the work."],
      ["Keep the handoff with the enquiry","Record building access needs, preferred times and the owner of the next action so those details are available when work is scheduled."],
    ],
    featured: [
      ["website-development","Create a workplace enquiry page that collects the details needed to assess a request."],
      ["custom-crm","Keep access notes, approvals and quote follow-ups attached to the same enquiry."],
      ["google-ads","Focus on searches for the workplace services you can provide near the tech park."],
    ],
  },
] as const satisfies readonly {
  slug: string;
  name: string;
  description: string;
  heading: string;
  checklist: readonly AreaChecklist[];
  featured: readonly AreaService[];
}[];

export const locations = [yelahanka, ...serviceAreas];

export function locationPath(slug: string) {
  return locationsPath + slug + "/";
}
