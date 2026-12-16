import type { ServiceId } from "@/lib/siteConfig";

export type AreaChecklist = readonly [title: string, copy: string];
export type AreaService = readonly [id: ServiceId, copy: string];
export const locationsPath = "/locations/";

export const yelahanka = {
  "slug": "yelahanka",
  "name": "Yelahanka",
  "description": "ORTIX DIGITAL is a digital marketing agency based in Yelahanka New Town, Bengaluru. We help businesses strengthen their online presence through SEO, Google Ads, Meta Ads, social media marketing, website development and strategic branding."
} as const;

export const hebbalContent = {
  "title": "Digital Marketing Agency in Hebbal, Bangalore",
  "description": "Reach relevant customers with ORTIX DIGITAL's local SEO, Google Ads, Meta Ads and website solutions for businesses in Hebbal and North Bengaluru. Build a clearer path from online discovery to qualified enquiries and appointments.",
  "painHeading": "Turn local visibility into meaningful enquiries.",
  "painPoints": [
    [
      "Low visibility in nearby searches",
      "Make treatment pages, service descriptions and eligible business listings accurate and easy to discover when someone searches around Hebbal."
    ],
    [
      "Advertising leads that miss the mark",
      "Review the search terms, geographic coverage and offers that bring enquiries so campaigns focus on work your business can actually serve."
    ],
    [
      "Missed appointment opportunities",
      "Mobile visitors should see a clear way to request an appointment, quote or site visit, with confirmed service information close to the next step."
    ]
  ],
  "industries": [
    [
      "Hospitals and clinics",
      "Improve local discovery with accurate listings and informative service pages that help patients request an appointment."
    ],
    [
      "Real estate",
      "Develop project-focused campaigns and track enquiries from initial interest to suitable site visits."
    ],
    [
      "Professional services",
      "Use service-specific search advertising and clear consultation pages to reach customers with relevant needs."
    ],
    [
      "Home interiors",
      "Showcase design capabilities through visual campaigns and collect the details needed to discuss a quotation."
    ],
    [
      "Fitness centres",
      "Promote trial sessions or membership options with clear schedules and campaign-specific enquiry paths."
    ],
    [
      "Automotive services",
      "Explain workshop services and availability online, and help customers request a suitable service appointment."
    ]
  ],
  "auditSteps": [
    [
      "Review local visibility",
      "Check the pages and eligible listings customers find, along with the areas your team serves."
    ],
    [
      "Assess enquiry quality",
      "Review campaign targeting and mobile booking paths against the enquiries your team can handle."
    ],
    [
      "Prioritize meaningful outcomes",
      "Choose outcomes such as qualified appointments or site visits before expanding campaigns."
    ]
  ]
} as const;

export const serviceAreas = [
  {
    "slug": "hebbal",
    "name": "Hebbal",
    "description": hebbalContent.description,
    "heading": "From local discovery to booked appointments.",
    "checklist": [
      [
        "Review local visibility",
        "Check the pages and eligible listings customers find, along with the areas your team serves."
      ],
      [
        "Assess enquiry quality",
        "Review campaign targeting and mobile booking paths against the enquiries your team can handle."
      ],
      [
        "Prioritize meaningful outcomes",
        "Choose outcomes such as qualified appointments or site visits before expanding campaigns."
      ]
    ],
    "featured": [
      [
        "seo",
        "Make your genuine business information and relevant service pages easier to discover in local searches."
      ],
      [
        "google-ads",
        "Reach people actively looking for services you offer and refine campaigns against enquiry quality."
      ],
      [
        "meta-ads",
        "Introduce property, wellness or service offers to suitable audiences with clear next steps."
      ]
    ]
  },
  {
    "slug": "whitefield",
    "name": "Whitefield",
    "description": "Build a stronger digital presence and reach relevant customers with SEO, professional websites, performance marketing and lead-management solutions for businesses across Whitefield, from technology companies to established local services.",
    "heading": "Reach the right audience, then track the outcome.",
    "checklist": [
      [
        "Understand the customer segments",
        "Identify which audiences need different services, offers and enquiry details."
      ],
      [
        "Review solution pages and campaigns",
        "Assess how clearly the website communicates each service and how paid campaigns reach the intended audience."
      ],
      [
        "Connect marketing and sales",
        "Choose useful enquiry and quote stages to understand which campaigns create relevant opportunities."
      ]
    ],
    "featured": [
      [
        "seo",
        "Build discoverable solution and service pages around the actual information business and local customers need."
      ],
      [
        "website-development",
        "Create clear professional websites and tailored enquiry paths for different customer needs."
      ],
      [
        "custom-crm",
        "Track incoming enquiries, assign responsibilities and monitor movement toward qualified sales opportunities."
      ]
    ]
  },
  {
    "slug": "indiranagar",
    "name": "Indiranagar",
    "description": "Make your brand stand out with creative branding, social media marketing, targeted advertising and digital experiences designed to attract customers and build recognition for businesses in Indiranagar.",
    "heading": "Build a brand customers remember.",
    "checklist": [
      [
        "Review brand positioning",
        "Assess visual consistency and how clearly your business communicates its distinctive value."
      ],
      [
        "Evaluate customer discovery",
        "Review social profiles, offer pages and the journey from creative content to customer action."
      ],
      [
        "Plan measurable improvements",
        "Set priorities around appropriate outcomes such as reservations, enquiries or purchases."
      ]
    ],
    "featured": [
      [
        "social-media-marketing",
        "Maintain a consistent content strategy that supports customer discovery and encourages relevant actions."
      ],
      [
        "meta-ads",
        "Promote launches, events and suitable offers through audience-relevant Facebook and Instagram advertising."
      ],
      [
        "branding-design",
        "Create a cohesive visual identity and reusable creative assets across your digital touchpoints."
      ]
    ]
  },
  {
    "slug": "hsr-layout",
    "name": "HSR Layout",
    "description": "Launch, validate and grow your business with connected digital marketing from ORTIX DIGITAL. We support startups and growing brands in HSR Layout through strategy, paid advertising, websites, branding and SEO.",
    "heading": "Start with clarity, then optimize for growth.",
    "checklist": [
      [
        "Clarify the target market",
        "Discuss the product, audience, value proposition and most useful campaign outcome."
      ],
      [
        "Review launch readiness",
        "Assess landing pages, creative messaging and conversion tracking before increasing spend."
      ],
      [
        "Set practical growth priorities",
        "Recommend suitable marketing channels and a testing plan based on your resources and objectives."
      ]
    ],
    "featured": [
      [
        "meta-ads",
        "Test audience and creative messaging against suitable enquiries or other agreed campaign outcomes."
      ],
      [
        "website-development",
        "Build clear, responsive landing pages that explain the offer and make the next step easy."
      ],
      [
        "branding-design",
        "Establish a consistent visual identity and reusable creative direction for your launch or growth stage."
      ]
    ]
  },
  {
    "slug": "electronic-city",
    "name": "Electronic City",
    "description": "Strengthen your digital presence with SEO, Google Ads, professional business websites and relevant lead-generation solutions for technology, industrial and service businesses across Electronic City.",
    "heading": "Focus marketing on relevant technical enquiries.",
    "checklist": [
      [
        "Identify the actual capabilities",
        "Review which products, services and applications your target buyers search for."
      ],
      [
        "Review technical information and quote paths",
        "Assess whether website visitors can find verified information and understand how to request a suitable quote."
      ],
      [
        "Measure relevant commercial interest",
        "Evaluate enquiries against the products or services offered before expanding campaigns."
      ]
    ],
    "featured": [
      [
        "seo",
        "Improve the discoverability of technical products and specialist services using relevant, accurate website content."
      ],
      [
        "google-ads",
        "Target searches for products and services your business provides and review campaign enquiries against their relevance."
      ],
      [
        "website-development",
        "Present capabilities, specifications and quotation paths through a responsive, professional business website."
      ]
    ]
  },
  {
    "slug": "koramangala",
    "name": "Koramangala",
    "description": "Turn brand awareness into meaningful customer engagement with ORTIX DIGITAL's performance marketing, social media, creative design and customer acquisition solutions for businesses in Koramangala.",
    "heading": "Optimize the customer journey from discovery to repeat engagement.",
    "checklist": [
      [
        "Review acquisition and brand positioning",
        "Identify which audiences and offers are relevant to business objectives."
      ],
      [
        "Evaluate campaigns and conversion paths",
        "Assess creative, landing pages and tracked actions to understand where improvements may help."
      ],
      [
        "Plan customer follow-up",
        "Identify suitable consent-based communication and retention opportunities."
      ]
    ],
    "featured": [
      [
        "meta-ads",
        "Test acquisition audiences, creative messages and offers against relevant campaign outcomes."
      ],
      [
        "social-media-marketing",
        "Develop consistent, audience-relevant content that supports customer discovery and engagement."
      ],
      [
        "email-marketing",
        "Plan consent-based email journeys and useful follow-ups that support customer engagement and retention."
      ]
    ]
  },
  {
    "slug": "manyata-tech-park",
    "name": "Manyata Tech Park",
    "description": "Connect with corporate customers and business decision-makers through ORTIX DIGITAL's B2B marketing, professional website development, targeted advertising and enquiry management solutions for businesses near Manyata Tech Park.",
    "heading": "Plan marketing around qualified corporate opportunities.",
    "checklist": [
      [
        "Identify buyers and purchasing needs",
        "Understand your services, intended corporate audience and the details needed before proposing work."
      ],
      [
        "Review proposal pages and campaigns",
        "Assess whether customers can discover relevant services and submit useful initial requests."
      ],
      [
        "Define a trackable follow-up process",
        "Identify appropriate enquiry stages, owners and next actions to support consistent sales follow-up."
      ]
    ],
    "featured": [
      [
        "google-ads",
        "Reach business buyers searching for services you provide and refine targeting toward relevant commercial enquiries."
      ],
      [
        "website-development",
        "Create professional service and proposal pages that help decision-makers understand capabilities and request information."
      ],
      [
        "custom-crm",
        "Organize business opportunities, assign follow-ups and track quotation stages within your agreed sales workflow."
      ]
    ]
  }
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
