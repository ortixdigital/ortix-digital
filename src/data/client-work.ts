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
  metaDescription: "See how Ortix Digital worked with Teammates HR Solutions across website development, paid advertising and social media management for its HR business.",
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
// TODO_REPLACE: confirm the CRM client and the features approved for publication.
export const clientWork: readonly Work[] = [
  featuredWork,
  {
    id: "aspin-abacus",
    name: "Aspin Abacus",
    summary: "Website development and social media management for an abacus education business.",
    imageAlt: "Illustration of a learning website beside a wooden abacus",
    overview: "For Aspin Abacus, the website and social media serve different parts of the same journey. Families can discover the abacus education business through social posts and go to its website to learn more.",
    metaDescription: "Explore Ortix Digital’s website development and social media management work for Aspin Abacus, an abacus education business serving families and learners.",
    metaTitle: "Aspin Abacus Website and Social Case Study | Ortix Digital",
    focus: "Aspin Abacus needed space to present its education offering and a presence where families could discover it.",
    approach: "Ortix took on both the website and the social media work. The website gave the business a dedicated place to explain its offering, while social media provided another way for families to encounter the brand.",
    scope: [
      { service: "website-development", description: "Built Aspin Abacus’s website as a public home for its education offering." },
      { service: "social-media-marketing", description: "Managed the business’s social media presence as a separate part of the project." },
    ],
  },
  {
    id: "hidden-havens",
    name: "Hidden Havens",
    summary: "Website development for Hidden Havens.",
    imageAlt: "Illustration of a website on a laptop with linen and greenery",
    overview: "Hidden Havens worked with Ortix Digital on a standalone website project. The work centred on giving the brand a dedicated online destination that visitors could return to directly.",
    metaDescription: "View the Hidden Havens website development project by Ortix Digital. See the focus of the standalone website build and what the agency delivered.",
    metaTitle: "Hidden Havens Website Development Case Study | Ortix Digital",
    focus: "This engagement had a single deliverable: a public-facing website for Hidden Havens.",
    approach: "Ortix handled the website build as a standalone project. The scope here covers the website itself.",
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
    overview: "This assignment was for a real estate channel partner promoting Tata Varnam. Ortix’s scope covered the partner’s paid promotion of the property project.",
    metaDescription: "Explore Ortix Digital’s Tata Varnam paid advertising case study. See the campaign scope for the real estate channel partner promoting the project.",
    metaTitle: "Tata Varnam Paid Advertising Case Study | Ortix Digital",
    focus: "The promotional work was tied to one property project and carried out for the channel partner.",
    approach: "Ortix ran paid advertising for the partner’s Tata Varnam promotion. The case study covers that campaign engagement.",
    scope: [
      { service: "paid-ads", description: "Ran the channel partner’s paid advertising campaign for Tata Varnam." },
    ],
  },
  {
    id: "custom-crm",
    name: "Custom CRM",
    summary: "Custom customer relationship management software developed by Ortix Digital.",
    imageAlt: "Illustration of a CRM dashboard with workflow cards",
    overview: "This was an internal software build. Ortix Digital developed a custom application for customer relationship management, where the focus was the software itself.",
    metaDescription: "Explore a custom CRM development project by Ortix Digital. The case study covers delivery of an internal application for customer relationship management.",
    metaTitle: "Custom CRM Software Development Case Study | Ortix Digital",
    focus: "The deliverable was an internal application for customer relationship management.",
    approach: "Ortix’s scope was custom software development. The finished deliverable was a CRM application built for the project.",
    scope: [
      { service: "custom-crm", description: "Developed a custom CRM application." },
    ],
  },
];

export function workPath(id: string) {
  return `/portfolio/${id}/`;
}
