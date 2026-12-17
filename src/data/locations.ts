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
  "description": "We help businesses across Hebbal and North Bengaluru attract local customers and turn online searches into calls, appointments and site visits.",
  "outcomes": [
    ["Healthcare", "Appointment bookings"],
    ["Real estate", "Property site visits"],
    ["Interior design", "Consultation requests"],
    ["Professional services", "Qualified enquiries"]
  ],
  "painHeading": "Are your enquiries turning into",
  "painPoints": [
    [
      "Calls from outside your area",
      "If you serve Hebbal and Kempapura, name both areas in your ads and check where callers are based."
    ],
    [
      "Messages without a booking",
      "Offer two available times and explain how to confirm. Track how many conversations lead to appointments."
    ],
    [
      "Site visits that fall through",
      "Send a map pin and meeting point with each confirmation. Compare completed visits with requests by campaign."
    ]
  ],
  "industries": [
    [
      "Hospitals and clinics",
      "Show the doctor’s schedule for the Hebbal clinic beside the appointment link so patients can choose a suitable time.",
      "Can I book a consultation in Hebbal this Saturday?",
      "Compare appointment requests with confirmed bookings and attended visits."
    ],
    [
      "Real estate",
      "Show the floor plan, price range and project location before asking buyers to pick a time for a site visit.",
      "Can we see the two-bedroom flat near Hebbal this weekend?",
      "Count completed site visits by campaign, then check how many lead to a second viewing."
    ],
    [
      "Professional services",
      "Give each service its own page. Explain what the first consultation covers and let visitors describe their business before the call.",
      "Can you handle monthly accounts for our small business?",
      "Compare introductory calls with proposals requested and contracts signed."
    ],
    [
      "Home interiors",
      "Show comparable projects and ask for the floor plan, budget range and handover date before preparing an estimate.",
      "Can you quote for a kitchen in our new flat in Kempapura?",
      "Track how many quote requests lead to a measurement visit and an approved estimate."
    ],
    [
      "Fitness centres",
      "Publish the class timetable and trial fee together. Let visitors choose a session before sharing their contact details.",
      "Can I try the 6 am class before joining?",
      "Compare trial bookings with attendance and paid memberships."
    ],
    [
      "Automotive services",
      "Ask for the vehicle model, service needed and preferred time so the workshop can confirm a slot in one reply.",
      "Can you service my hatchback in Hebbal tomorrow morning?",
      "Compare workshop bookings with vehicles received and jobs completed."
    ]
  ],
  "auditSteps": [
    [
      "Who finds you?",
      "We check how your listing and service pages describe the areas you cover. If you share ad data, we also review the searches behind your clicks."
    ],
    [
      "Can they get in touch?",
      "We try the mobile journey from a search result to a call, WhatsApp message or booking form and flag any confusing steps."
    ],
    [
      "What happens after the enquiry?",
      "With your team’s input, we check how you record follow-ups, confirmed bookings and completed visits."
    ]
  ]
} as const;

export const serviceAreas = [
  {
    "slug": "hebbal",
    "name": "Hebbal",
    "description": hebbalContent.description,
    "heading": "From local discovery to booked appointments.",
    "checklist": hebbalContent.auditSteps,
    "featured": [
      [
        "seo",
        "We align your Google Business Profile and service pages with the services you offer in Hebbal and the neighbourhoods you cover.",
        "Get found in local searches"
      ],
      [
        "google-ads",
        "We target searches for specific services and use your feedback on calls and bookings to narrow down which keywords deserve your budget.",
        "Reach people ready to book"
      ],
      [
        "meta-ads",
        "We show a project walkthrough or class preview on Instagram and Facebook, then ask interested customers to choose a visit or trial time.",
        "Turn interest into visits"
      ]
    ]
  },
  {
    "slug": "whitefield",
    "name": "Whitefield",
    "description": "We help Whitefield businesses reach buyers through search, explain complex services on their websites and follow each enquiry through to a quote or booking.",
    "heading": "What happens after a buyer clicks?",
    "checklist": [
      ["Search and landing pages", "We check whether buyers can tell from the page they land on that you handle their type of project."],
      ["Quote requests", "We try your form on mobile and flag missing project details or questions that make it difficult to get started."],
      ["Sales follow-up", "With your input, we trace how a request gets assigned, when someone replies and how you record the outcome."]
    ],
    "featured": [
      ["seo", "We build pages around the problems buyers search for, from office fit-outs in Whitefield to software integration for distributed teams.", "Reach buyers researching suppliers"],
      ["website-development", "We organise specifications, relevant work and pricing factors so a buyer can compare options and share your offer internally.", "Help buyers shortlist you"],
      ["custom-crm", "We connect enquiries to their source, assign someone to respond and record each step from demo to signed proposal.", "Give every quote an owner"]
    ]
  },
  {
    "slug": "indiranagar",
    "name": "Indiranagar",
    "description": "We help cafés, boutiques and studios in Indiranagar turn social posts and local searches into table reservations, store visits and appointments.",
    "heading": "Can customers book from your latest post?",
    "checklist": [
      ["First impression", "We compare your social profiles, website and Google listing for mismatched photos, hours or offers."],
      ["Booking on a phone", "We follow a recent post to the menu, product or appointment page and flag confusing steps."],
      ["Results you can check", "We suggest a way to connect each promotion to confirmed bookings, visits or purchases."]
    ],
    "featured": [
      ["social-media-marketing", "We plan posts around your menu, new arrivals or class schedule and give each one a clear next step.", "Give people a reason to visit"],
      ["meta-ads", "We test different Instagram and Facebook ads for a specific launch, then compare the enquiries and bookings each one brings.", "Fill a class or promote a launch"],
      ["branding-design", "We carry your colours, typography and photography across storefront signs, menus and social posts so visitors recognise you on arrival.", "Make your brand easy to recognise"]
    ]
  },
  {
    "slug": "hsr-layout",
    "name": "HSR Layout",
    "description": "We help HSR Layout founders explain a new product, test their first campaigns and see which sign-ups turn into paying customers.",
    "heading": "Is your launch ready for paid traffic?",
    "checklist": [
      ["The offer", "We compare your ad with the first screen of your landing page. Can a new visitor tell who the product is for and what they get?"],
      ["The sign-up", "We try the mobile form, check the confirmation step and flag anything that could stop a customer from getting started."],
      ["The result", "With your team, we check whether you can connect a campaign to a trial, attended demo or first purchase."]
    ],
    "featured": [
      ["branding-design", "We turn the problem your product solves into a clear message and a visual identity for your website, pitch deck and launch ads.", "Explain the offer"],
      ["website-development", "We build a mobile landing page around one action, such as joining a waitlist, booking a demo or placing a first order.", "Give visitors a next step"],
      ["meta-ads", "We test two ways of presenting the same offer on Instagram and Facebook, then compare which brings in customers who follow through.", "Test your message"]
    ]
  },
  {
    "slug": "electronic-city",
    "name": "Electronic City",
    "description": "We help manufacturers, electronics suppliers and IT teams in Electronic City reach buyers who need a specific capability, a technical call or a quote.",
    "heading": "Can a buyer request a quote?",
    "checklist": [
      ["Find the right capability", "We follow a buyer’s search to your site and check whether the result leads to a relevant product or service page."],
      ["Check the evidence", "We flag missing specifications, outdated downloads and claims your technical team needs to confirm."],
      ["Request a quote", "We review the mobile form and the steps your team takes to assign a request, clarify requirements and send a quote."]
    ],
    "featured": [
      ["seo", "We organise pages around the processes, part numbers and applications your customers search for. Your engineers review the technical details.", "Help buyers find a specific capability"],
      ["google-ads", "We test product and service searches against the enquiries your team can quote, then exclude irrelevant terms such as job searches.", "Reach buyers looking for suppliers"],
      ["website-development", "We connect specifications, drawings approved for publication and product comparisons to a short request form that identifies the item.", "Make a quote easier to request"]
    ]
  },
  {
    "slug": "koramangala",
    "name": "Koramangala",
    "description": "We help Koramangala cafés, online stores and consumer brands attract first-time buyers through social content and Meta Ads, then give them a reason to return.",
    "heading": "What happens after checkout?",
    "checklist": [
      ["The first offer", "We compare your ad with the page it opens. Can a shopper find the product, price and delivery or pickup options right away?"],
      ["The purchase", "We review the mobile checkout and flag surprises such as late delivery fees, unclear stock information or a broken payment link."],
      ["The next order", "We check what customers who opt in receive after buying and suggest one follow-up worth testing against repeat purchases."]
    ],
    "featured": [
      ["meta-ads", "We test a product demonstration against a first-order offer and compare the cost of finding a new paying customer with each ad.", "Attract first-time buyers"],
      ["social-media-marketing", "We plan posts around the questions shoppers ask before buying, from portion sizes and ingredients to fit and store availability.", "Make the choice easier"],
      ["email-marketing", "We build opt-in emails around how customers use your product, with care tips, restock alerts or a timely reminder to reorder.", "Earn the next order"]
    ]
  },
  {
    "slug": "manyata-tech-park",
    "name": "Manyata Tech Park",
    "description": "We help suppliers near Manyata Tech Park reach corporate buyers through Google Ads, service pages and a clear way to request a proposal.",
    "heading": "Can a buyer build a brief from your website?",
    "checklist": [
      ["Search intent", "We compare the searches you want to attract with the pages buyers land on. Can an employer find your staffing services without opening a careers page?"],
      ["Proposal requests", "We check whether buyers can describe their needs on a phone and see what happens after submitting a request."],
      ["Sales follow-up", "We review how your team records the source, assigns a contact and follows a proposal through to a decision."]
    ],
    "featured": [
      ["google-ads", "We separate searches for corporate suppliers from job searches and individual purchases, then review the requests that reach your team.", "Reach people looking for a supplier"],
      ["website-development", "We build pages that explain coverage, deliverables and pricing factors so a buyer can share the right information with colleagues.", "Help a team compare offers"],
      ["custom-crm", "We connect enquiries to company records, assign the next call and show which proposals are waiting on a decision.", "Keep track of open proposals"]
    ]
  }
] as const satisfies readonly {
  slug: string;
  name: string;
  description: string;
  heading: string;
  checklist: readonly AreaChecklist[];
  featured: readonly (readonly [...AreaService, goal?: string])[];
}[];

export const locations = [yelahanka, ...serviceAreas];

export function locationPath(slug: string) {
  return locationsPath + slug + "/";
}
