import type { ServiceId } from "@/lib/siteConfig";

export type Work = {
  id: string;
  name: string;
  summary: string;
  imageAlt: string;
  overview: string;
  metaDescription: string;
  metaTitle: string;
  focus: string;
  approach: string;
  website?: { href: string; label: string };
  credits?: string;
  scope: readonly { service: ServiceId | "paid-ads"; description: string }[];
};

export const featuredWork: Work = {
  id: "teammates-hr-solutions",
  name: "Teammates HR Solutions",
  summary: "Website development, paid advertising and social media management for an HR solutions business.",
  imageAlt: "Illustration of a recruitment website on a laptop and phone",
  overview: "This project brought together three parts of Teammates HR Solutions’ online presence. The website gives the HR business a place to present its services, while paid campaigns and social media give people other ways to discover the company.",
  metaDescription: "See how Ortix Digital supported Teammates HR Solutions through website development, paid advertising and social media management for its HR business.",
  metaTitle: "Teammates HR Solutions Project Case Study | Ortix Digital",
  focus: "The work had two parts: building a website for the business and supporting the channels where new audiences could discover it.",
  approach: "The website was the main destination for information about Teammates HR Solutions. Paid campaigns handled promotion, and social media management covered the business’s presence on its social channels.",
  website: { href: "https://teammateshrsolutions.com/", label: "Visit the Teammates HR Solutions Website" },
  scope: [
    { service: "website-development", description: "Developed the public website for the HR solutions business." },
    { service: "paid-ads", description: "Ran paid campaigns to promote Teammates HR Solutions." },
    { service: "social-media-marketing", description: "Took on social media management alongside the website and advertising work." },
  ],
};

// TODO_REPLACE: confirm the ad platforms for Teammates HR Solutions and Tata Varnam.
// Confirm publication approval for the TeamMates recruitment workspace before launch.
export const clientWork: readonly Work[] = [
  featuredWork,
  {
    id: "aspin-abacus",
    name: "Aspin Abacus",
    website: { href: "https://aspinabacus.com/", label: "Visit Aspin Abacus" },
    summary: "A website and social media presence for families exploring online classes, from Abacus to Phonics.",
    imageAlt: "Illustration of a learning website beside a wooden abacus",
    overview: "For Aspin Abacus, the website and social media serve different parts of the same journey. Families can discover the abacus education business through social posts and go to its website to learn more.",
    metaDescription: "Explore Ortix Digital’s website and social media work for Aspin Abacus, including how the two channels help families discover its education offering.",
    metaTitle: "Aspin Abacus Website & Social Case Study | Ortix Digital",
    focus: "Aspin Abacus needed space to present its education offering and a presence where families could discover it.",
    approach: "Ortix Digital took on both the website and the social media work. The website gave the business a dedicated place to explain its offering, while social media provided another way for families to encounter the brand.",
    scope: [
      { service: "website-development", description: "Built Aspin Abacus’s website as a public home for its education offering." },
      { service: "social-media-marketing", description: "Managed the business’s social media presence as a separate part of the project." },
    ],
  },
  {
    id: "hidden-havens",
    name: "Hidden Havens",
    website: { href: "https://hiddenhavens.in/", label: "Visit Hidden Havens" },
    summary: "A Bangalore property services website that helps visitors choose between construction, interiors and ongoing property management.",
    imageAlt: "Illustration of a website on a laptop with linen and greenery",
    overview: "Hidden Havens worked with Ortix Digital on a standalone website project. The work centred on giving the brand a dedicated online destination that visitors could return to directly.",
    metaDescription: "Explore the Hidden Havens website by Ortix Digital, with dedicated pages for Bangalore property services and mobile enquiries by phone or WhatsApp.",
    metaTitle: "Hidden Havens Website Design Case Study | Ortix Digital",
    focus: "This engagement had a single deliverable: a public-facing website for Hidden Havens.",
    approach: "Ortix Digital handled the website build as a standalone project. The scope here covers the website itself.",
    scope: [
      { service: "website-development", description: "Developed the public-facing Hidden Havens website." },
    ],
  },
  {
    id: "tata-varnam",
    name: "Tata Varnam",
    credits: "Campaign for a real estate channel partner",
    summary: "Paid advertising for a real estate channel partner promoting Tata Varnam.",
    imageAlt: "Illustration of real estate ad layouts beside an architectural study",
    overview: "This assignment was for a real estate channel partner promoting Tata Varnam. Ortix Digital’s scope covered the partner’s paid promotion of the property project.",
    metaDescription: "Review the scope of Ortix Digital’s paid advertising work for a real estate channel partner promoting the Tata Varnam property project in Bangalore.",
    metaTitle: "Tata Varnam Paid Ads Campaign Case Study | Ortix Digital",
    focus: "The promotional work was tied to one property project and carried out for the channel partner.",
    approach: "Ortix Digital ran paid advertising for the partner’s Tata Varnam promotion. The case study covers that campaign engagement.",
    scope: [
      { service: "paid-ads", description: "Ran the channel partner’s paid advertising campaign for Tata Varnam." },
    ],
  },
  {
    id: "custom-crm",
    name: "TeamMates Recruitment CRM",
    summary: "A custom recruitment workspace for tracking vacancies, interviews, follow-ups and placements at TeamMates HR Solutions.",
    imageAlt: "Illustration of a CRM dashboard with workflow cards",
    overview: "We built an internal recruitment workspace for TeamMates HR Solutions. Recruiters can see open jobs, candidate activity and upcoming interviews from one dashboard.",
    metaDescription: "Explore the custom recruitment CRM Ortix Digital built for TeamMates HR Solutions to manage vacancies, candidate follow-ups, interviews and placements.",
    metaTitle: "TeamMates Recruitment CRM Case Study | Ortix Digital",
    focus: "A recruiter starting the day needs to know which interviews are coming up and where feedback is overdue.",
    approach: "The dashboard separates personal and team follow-ups and shows the next seven days of interview activity.",
    scope: [
      { service: "custom-crm", description: "Developed a custom CRM application." },
    ],
  },
];

export function workPath(id: string) {
  return `/portfolio/${id}/`;
}
