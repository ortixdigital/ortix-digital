import { servicePath } from "@/data/route-slugs";
﻿export const locationsPath = "/locations/";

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
    advice: "For businesses that travel to customers, explain your coverage and visit windows on the service page. Ask for a pin code and preferred appointment window before confirming a quote. Compare in-area and out-of-area enquiries before widening your ad coverage.",
    service: { href: servicePath("google-ads"), label: "Explore Google Ads management" },
  },
  {
    slug: "whitefield", name: "Whitefield",
    description: "Help customers in Whitefield request the right service. Learn how to separate workplace and residential enquiries and explain what each type of project needs.",
    heading: "Separate commercial and residential enquiries",
    advice: "If you serve both types of customer, explain which projects you handle, who can approve a visit and what information is needed for a quote. Give campaigns dedicated destinations when the offer or buying process differs, and review enquiry quality for each audience.",
    service: { href: servicePath("website-development"), label: "Explore website development" },
  },
  {
    slug: "indiranagar", name: "Indiranagar",
    description: "Help people in Indiranagar find your business, check opening hours and book a visit. Review local listings, directions and booking paths on a customer’s phone.",
    heading: "Make visits and bookings straightforward",
    advice: "For businesses that welcome walk-ins, compare the public hours and directions on your website and eligible listings. Show whether an appointment or reservation is required. Test the journey from a phone search to a call, booking or directions.",
    service: { href: servicePath("seo"), label: "Explore SEO services" },
  },
  {
    slug: "hsr-layout", name: "HSR Layout",
    description: "Make it easier for customers in HSR Layout to check whether you cover their sector. Learn how to ask for useful location details before confirming an enquiry.",
    heading: "Capture the location information your team needs",
    advice: "If availability differs by sector or pin code, ask for it early in the enquiry. Record which requests are within your coverage area before changing campaign targeting. Explain local availability on the page so customers can check it before contacting you.",
    service: { href: servicePath("meta-ads"), label: "Explore Meta Ads management" },
  },
  {
    slug: "electronic-city", name: "Electronic City",
    description: "Learn how to match search campaigns and landing pages to the parts of Electronic City that you serve. Give buyers clear guidance on coverage and availability.",
    heading: "Explain availability by phase when it matters",
    advice: "If your availability differs between Phase 1 and Phase 2, show the difference beside the relevant service and ask customers which phase they are in. Compare accepted jobs with the areas targeted by ads before expanding a campaign.",
    service: { href: servicePath("google-ads"), label: "Explore Google Ads management" },
  },
  {
    slug: "koramangala", name: "Koramangala",
    description: "Make it easier for Koramangala customers to find the right branch, booking option or pickup point. Learn how to match local enquiries to the right location.",
    heading: "Route enquiries to the right place",
    advice: "If different locations handle visits, appointments or pickup, explain what each one offers and give it the right contact action. Test direction links on a phone, and use campaign destinations that match the branch featured in the ad.",
    service: { href: servicePath("seo"), label: "Explore SEO services" },
  },
  {
    slug: "manyata-tech-park", name: "Manyata Tech Park",
    description: "Explain service coverage near Manyata Tech Park. Help workplace customers include company, building and access details when they request a visit or quote.",
    heading: "Ask for the information needed for a campus visit",
    advice: "For on-site work with tenants, ask for the requesting company, building and access requirements before scheduling. Make it clear who should submit a request and what to include, and give company buyers a direct route to a project enquiry.",
    service: { href: servicePath("website-development"), label: "Explore website development" },
  },
];

export const locations = [yelahanka, ...serviceAreas];

export function locationPath(slug: string) {
  return locationsPath + slug + "/";
}
