const coreServices = [
  {
    id: "seo", slug: "seo-services-bangalore", name: "SEO Services",
    headline: "SEO Services in Bangalore",
    shortDescription: "Improve your visibility in search.",
    description: "Help customers find your business in organic search with technical SEO, keyword research, and content improvements.",
  },
  {
    id: "google-ads", slug: "google-ads-management-bangalore", name: "Google Ads",
    headline: "Google Ads Management in Bangalore",
    shortDescription: "Reach people actively searching.",
    description: "Reach people looking for your services with Google Search campaigns, conversion tracking, and ongoing campaign management.",
  },
  {
    id: "meta-ads", slug: "meta-ads-management-bangalore", name: "Meta Ads",
    headline: "Meta Ads Management in Bangalore",
    shortDescription: "Run campaigns on Facebook and Instagram.",
    description: "Plan, test, and manage Facebook and Instagram ad campaigns based on your audience, offer, and enquiry goals.",
  },
  {
    id: "social-media-marketing", slug: "social-media-marketing-bangalore", name: "Social Media Marketing",
    headline: "Social Media Marketing in Bangalore",
    shortDescription: "Plan and publish consistent content.",
    description: "Build a consistent presence with social media strategy, content planning, and creative direction for the channels your customers use.",
  },
  {
    id: "website-development", slug: "website-development-bangalore", name: "Website Development",
    headline: "Website Development in Bangalore",
    shortDescription: "Build a site that makes it easy to enquire.",
    description: "Create a responsive, search-friendly website that explains your services clearly and makes it easy for visitors to enquire.",
  },
  {
    id: "branding-design", slug: "branding-design-services-bangalore", name: "Branding & Design",
    headline: "Branding and Design Services in Bangalore",
    shortDescription: "Create a consistent visual identity.",
    description: "Develop a visual identity and reusable design assets for your website, social channels, and advertising campaigns.",
  },
] as const;

export const siteConfig = {
  siteName: "ORTIX DIGITAL",
  displayName: "Ortix Digital",
  url: "https://www.ortixdigital.com",
  logoPath: "/brand/ortix-digital-logo.png",
  displayLogoPath: "/brand/ortix-digital-logo-216.webp",
  legalName: "Ortix Digital",
  phone: "+917892182255",
  whatsAppPhone: "+917892182255",
  email: "info@ortixdigital.com",
  promo: {
    text: "Christmas & New Year Offer. 20% off.",
    ctaLabel: "Claim Offer",
    ctaHref: "/#contact",
    startsAt: "TODO_REPLACE: confirm offer start date and timezone",
    endsAt: "TODO_REPLACE: confirm offer end date and timezone",
    termsHref: "/offer-terms/",
  },
  address: {
    streetAddress: "#2065, 3rd Stage, 16th B Cross\nMother Dairy Cross, Yelahanka New Town",
    neighborhood: "Yelahanka",
    locality: "Bengaluru",
    region: "Karnataka",
    postalCode: "560064",
    country: "India",
  },
  openingHours: { days: "Mo-Su", opens: "09:00", closes: "19:00" },
  mapListingName: "Teammates HR Solutions",
  social: {
    instagram: "https://www.instagram.com/ortixdigital/",
    facebook: "https://www.facebook.com/ortixdigital",
    googleBusinessProfile: "https://www.google.com/maps/place/Ortix+Digital/@13.0974886,77.5753097,17z/data=!3m1!4b1!4m6!3m5!1s0x3bae197a5d9d3e7d:0x595185c614187983!8m2!3d13.0974886!4d77.5778846!16s%2Fg%2F11p3305vjw",
    linkedin: "",
  },
  services: [
    ...coreServices,
    {
      id: "email-marketing", slug: "email-marketing-bangalore", name: "Email Marketing",
      headline: "Email Marketing Services in Bangalore",
      shortDescription: "Send newsletters and follow-ups.",
      description: "Plan newsletters and email journeys for subscribers, from welcome sequences to repeat-purchase campaigns.",
    },
    {
      id: "whatsapp-marketing", slug: "whatsapp-marketing-bangalore", name: "WhatsApp Marketing",
      headline: "WhatsApp Marketing Services in Bangalore",
      shortDescription: "Share offers with opted-in customers.",
      description: "Plan offers, launches and customer updates for people who have opted in to hear from you on WhatsApp.",
    },
    {
      id: "whatsapp-automation", slug: "whatsapp-automation-bangalore", name: "WhatsApp Automation",
      headline: "WhatsApp Automation Services in Bangalore",
      shortDescription: "Automate replies and route enquiries.",
      description: "Automate common replies, qualify enquiries and route conversations to the right person on your team.",
    },
    {
      id: "custom-crm", slug: "custom-crm-development-bangalore", name: "Custom CRM Development",
      headline: "Custom CRM Development in Bangalore",
      shortDescription: "Track leads and follow-ups in one place.",
      description: "Build a CRM around your sales process so your team can capture leads, assign owners and manage follow-ups.",
    },
  ],
} as const;

export type ServiceId = (typeof siteConfig.services)[number]["id"];
export type CoreServiceSlug = (typeof coreServices)[number]["id"];

export const serviceNames = new Intl.ListFormat("en-IN", { style: "long", type: "conjunction" })
  .format(siteConfig.services.map(({ name }) => name));

const developmentServices = new Set<ServiceId>(["website-development", "branding-design", "whatsapp-automation", "custom-crm"]);
const searchAndAdvertising = new Set<ServiceId>(["seo", "google-ads", "meta-ads"]);
const marketingEntries = siteConfig.services.filter(({ id }) => !developmentServices.has(id));
const developmentGroup = {
  title: "Design & Development",
  entries: siteConfig.services.filter(({ id }) => developmentServices.has(id)),
};

export const serviceGroups = [
  { title: "Marketing", entries: marketingEntries },
  developmentGroup,
];

export const serviceMenuGroups = [
  { title: "Search & Advertising", entries: marketingEntries.filter(({ id }) => searchAndAdvertising.has(id)) },
  { title: "Content & Messaging", entries: marketingEntries.filter(({ id }) => !searchAndAdvertising.has(id)) },
  developmentGroup,
];
