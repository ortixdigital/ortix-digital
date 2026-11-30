const coreServices = [
  {
    slug: "seo",
    title: "SEO Services",
    headline: "SEO Services in Bangalore",
    description: "Help customers find your business in organic search with technical SEO, keyword research, and content improvements.",
  },
  {
    slug: "google-ads",
    title: "Google Ads",
    headline: "Google Ads Management in Bengaluru",
    description: "Reach people looking for your services with Google Search campaigns, conversion tracking, and ongoing campaign management.",
  },
  {
    slug: "meta-ads",
    title: "Meta Ads",
    headline: "Meta Ads Management in Bangalore",
    description: "Plan, test, and manage Facebook and Instagram ad campaigns based on your audience, offer, and enquiry goals.",
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    headline: "Social Media Marketing in Bengaluru",
    description: "Build a consistent presence with social media strategy, content planning, and creative direction for the channels your customers use.",
  },
  {
    slug: "website-development",
    title: "Website Development",
    headline: "Website Development in Bangalore",
    description: "Create a responsive, search-friendly website that explains your services clearly and makes it easy for visitors to enquire.",
  },
  {
    slug: "branding-design",
    title: "Branding & Design",
    headline: "Branding and Design Services in Bengaluru",
    description: "Develop a visual identity and reusable design assets for your website, social channels, and advertising campaigns.",
  },
] as const;

export type CoreServiceSlug = (typeof coreServices)[number]["slug"];

export const services = [
  ...coreServices,
  {
    slug: "email-marketing",
    title: "Email Marketing",
    headline: "Email Marketing Services in Bengaluru",
    description: "Plan newsletters and email journeys for subscribers, from welcome sequences to repeat-purchase campaigns.",
  },
  {
    slug: "whatsapp-marketing",
    title: "WhatsApp Marketing",
    headline: "WhatsApp Marketing Services in Bengaluru",
    description: "Plan offers, launches and customer updates for people who have opted in to hear from you on WhatsApp.",
  },
  {
    slug: "whatsapp-automation",
    title: "WhatsApp Automation",
    headline: "WhatsApp Automation Services in Bengaluru",
    description: "Automate common replies, qualify enquiries and route conversations to the right person on your team.",
  },
  {
    slug: "custom-crm",
    title: "Custom CRM Development",
    headline: "Custom CRM Development in Bengaluru",
    description: "Build a CRM around your sales process so your team can capture leads, assign owners and manage follow-ups.",
  },
] as const;

const developmentServices = new Set(["website-development", "branding-design", "whatsapp-automation", "custom-crm"]);
const searchAndAdvertising = new Set(["seo", "google-ads", "meta-ads"]);
const marketingEntries = services.filter(({ slug }) => !developmentServices.has(slug));
const developmentGroup = {
  title: "Design & Development",
  entries: services.filter(({ slug }) => developmentServices.has(slug)),
};

export const serviceGroups = [
  { title: "Marketing", entries: marketingEntries },
  developmentGroup,
];

export const serviceMenuGroups = [
  { title: "Search & Advertising", entries: marketingEntries.filter(({ slug }) => searchAndAdvertising.has(slug)) },
  { title: "Content & Messaging", entries: marketingEntries.filter(({ slug }) => !searchAndAdvertising.has(slug)) },
  developmentGroup,
];
