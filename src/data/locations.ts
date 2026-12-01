import type { ServiceId } from "@/lib/siteConfig";

export type AreaChecklist = readonly [title: string, copy: string];
export type AreaService = readonly [id: ServiceId, copy: string];
export const locationsPath = "/locations/";

export const yelahanka = {
  slug: "yelahanka",
  name: "Yelahanka",
  description: "Explore local marketing for Yelahanka New Town businesses, with guidance on search visibility, paid ads and helping nearby customers reach you online.",
};

export const serviceAreas = [
  {
    slug: "hebbal", name: "Hebbal",
    description: "Make it easier for customers in Hebbal to check where you offer site visits and appointments. Get practical guidance on service coverage and local ad targeting.",
    heading: "Turn service-area searches into bookable visits",
    checklist: [
      ["Show where you take appointments","State which parts of Hebbal you visit and which services customers can book. If availability varies, explain how you confirm a visit window."],
      ["Ask for the pin code early","Collect the customer’s pin code, service needed and preferred time before confirming a quote. Give callers the same questions as website visitors."],
      ["Review bookings by area","Compare booked visits with out-of-area enquiries. Use that feedback when deciding whether to narrow or expand Search campaign coverage."],
    ],
    featured: [
      ["google-ads","Reach people searching for a service your team can deliver in Hebbal."],
      ["website-development","Make service boundaries and appointment requests easy to find on your website."],
    ],
  },
  {
    slug: "whitefield", name: "Whitefield",
    description: "Help customers in Whitefield request the right service. Learn how to separate workplace and residential enquiries and explain what each type of project needs.",
    heading: "Separate commercial and residential enquiries",
    checklist: [
      ["Separate workplace and home requests","Explain what you can do at each type of property. If approval or a site survey is needed, tell customers before they request a quote."],
      ["Ask different questions for each job","For workplace jobs, ask who can approve access and what times work. For home visits, ask for the property type and preferred appointment window."],
      ["Check where qualified enquiries start","If different offers use different landing pages, record which page brought each enquiry and compare how often they lead to suitable jobs."],
    ],
    featured: [
      ["website-development","Design distinct enquiry paths for commercial requests and residential projects."],
      ["custom-crm","Give each type of enquiry an owner and track which requests are ready for a quote."],
    ],
  },
  {
    slug: "indiranagar", name: "Indiranagar",
    description: "Help people in Indiranagar find your business, check opening hours and book a visit. Review local listings, directions and booking paths on a customer’s phone.",
    heading: "Make visits and bookings straightforward",
    checklist: [
      ["Check what customers see in Maps","Compare your public hours, phone number and directions with your website. If you take bookings, show where visitors can reserve a time."],
      ["Explain what happens on arrival","Tell visitors whether they can walk in or need an appointment. Add access instructions only when you can confirm they’re accurate."],
      ["Try booking from a phone","Start with a search for your business, then test the call, booking and directions links. Check that customers can tell whether their booking was confirmed."],
    ],
    featured: [
      ["seo","Make business information and booking options easier to find in local search."],
      ["website-development","Give mobile visitors a clear route from your service information to a booking."],
    ],
  },
  {
    slug: "hsr-layout", name: "HSR Layout",
    description: "Make it easier for customers in HSR Layout to check whether you cover their sector. Learn how to ask for useful location details before confirming an enquiry.",
    heading: "Capture the location information your team needs",
    checklist: [
      ["Explain coverage by sector","If visits depend on the sector or pin code, put the coverage information near the service and quote request. Say how you confirm borderline requests."],
      ["Ask for location in the first enquiry","Request the sector or pin code and the service needed. Use those details to decide whether to offer a callback or ask for more information."],
      ["Track enquiries outside your coverage","Record in-area and out-of-area leads separately. If you run ads, review where qualified requests are coming from before changing the targeting."],
    ],
    featured: [
      ["meta-ads","Test offers with a lead form that captures the customer’s sector or pin code."],
      ["whatsapp-automation","Collect basic location details and hand eligible requests to the right team member."],
    ],
  },
  {
    slug: "electronic-city", name: "Electronic City",
    description: "Learn how to match search campaigns and landing pages to the parts of Electronic City that you serve. Give buyers clear guidance on coverage and availability.",
    heading: "Explain availability by phase when it matters",
    checklist: [
      ["Describe availability by phase","If your team covers one phase differently from another, explain the difference near the service description. Include any known limits on appointment times."],
      ["Match the ad to the page","Make sure the landing page explains the same coverage as the ad. Ask which phase the customer is in when that affects the quote or visit."],
      ["Compare confirmed jobs to targeting","Review which phases generated eligible enquiries and booked jobs. Use that comparison to decide what coverage to test next."],
    ],
    featured: [
      ["google-ads","Match Search campaign coverage and ad copy to the phases you can serve."],
      ["website-development","Show phase-specific availability near the quote or booking form."],
    ],
  },
  {
    slug: "koramangala", name: "Koramangala",
    description: "Make it easier for Koramangala customers to find the right branch, booking option or pickup point. Learn how to match local enquiries to the right location.",
    heading: "Route enquiries to the right place",
    checklist: [
      ["Give each branch clear information","If you operate more than one branch, identify which ones handle appointments, pickups or walk-ins. Keep the branch hours and phone numbers visible."],
      ["Connect each offer to the right branch","Link an ad or listing to the location that can honour the offer. Check that the phone and directions buttons point there too."],
      ["Test branch selection on a phone","Follow the booking or pickup journey as a customer. Check that the confirmation names the right location and tells the customer what to do next."],
    ],
    featured: [
      ["seo","Keep branch information consistent across service pages and eligible business listings."],
      ["whatsapp-automation","Route incoming booking or pickup questions to the team responsible for each location."],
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
    ],
  },
] satisfies readonly {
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
