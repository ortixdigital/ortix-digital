import { growthPackages } from "./packages";

type FAQ = readonly [question: string, answer: string];

export const locationFaqs: Record<string, readonly FAQ[]> = {
  "yelahanka": [
    [
      "How much does digital marketing cost in Yelahanka?",
      `Our ${growthPackages[0].name} plan typically costs ${growthPackages[0].monthlyPrice} per month for either basic SEO or social media management. Your quote lists ad spend and applicable GST separately.`
    ],
    [
      "Should my business start with SEO or Google Ads?",
      "If you want to promote a specific offer, such as an upcoming course, Google Ads can help you test demand quickly. If you want customers to find your services throughout the year, start with local SEO."
    ],
    [
      "Can you improve my visibility on Google Maps?",
      "We check your Google Business Profile for missing services, incorrect hours and map pin errors. Where you appear also depends on what someone searches for and how close they are to your business."
    ],
    [
      "Can I focus ads on neighbourhoods around Yelahanka?",
      "Yes. Tell us where you deliver or accept bookings. We’ll use the location options available on Google Ads or Meta Ads and check whether enquiries come from areas you serve."
    ],
    [
      "How long does SEO take to show results?",
      "You may see changes within a few months. We look at which searches bring people to your site and whether those visits lead to enquiries. Timing varies with competition and the work your site needs."
    ],
    [
      "Can I visit the ORTIX DIGITAL office in Yelahanka?",
      "Yes. Contact us before visiting our Yelahanka New Town office so we can agree on a time to discuss your business."
    ],
    [
      "What should I share for a free marketing audit?",
      "Tell us what you sell, which areas you serve and what a useful enquiry looks like. A website link is optional. If you want us to review active ads, include recent campaign data."
    ]
  ],
  "hebbal": [
    [
      "Can local SEO improve my clinic or service business visibility in Hebbal?",
      "Accurate business listings, relevant service pages and local SEO can support local discovery. Results depend on competition, relevance and proximity."
    ],
    [
      "Can I target customers around Hebbal and Kempapura?",
      "Yes. We can tailor campaign locations to your confirmed coverage and assess enquiries against the areas your team serves."
    ],
    [
      "Can Google Ads generate appointment enquiries?",
      "Search campaigns can reach people looking for relevant services. Clear landing pages and appointment options help turn that interest into useful enquiries."
    ],
    [
      "How much does digital marketing cost in Hebbal?",
      "Cost depends on the required channels, campaign scope and website improvements. The audit helps identify a suitable starting point."
    ],
    [
      "How should I measure marketing for a property site visit?",
      "Track eligible enquiries, confirmed visit requests and completed visits separately, where your team can record them."
    ],
    [
      "Can I meet ORTIX DIGITAL to discuss marketing in Hebbal?",
      "We serve Hebbal from our Yelahanka New Town office. Contact us to arrange a consultation or discuss your requirements remotely."
    ]
  ],
  "whitefield": [
    [
      "Do you provide B2B marketing in Whitefield?",
      "Yes. We can combine SEO, search advertising, professional websites and lead tracking around agreed business-to-business marketing objectives."
    ],
    [
      "Should corporate and residential customers use separate landing pages?",
      "Separate pages are useful when the services, purchasing process or information needed to request a quote differs."
    ],
    [
      "Can you integrate lead tracking with a CRM?",
      "Custom CRM solutions help capture enquiries, assign owners and manage follow-up stages according to the agreed workflow."
    ],
    [
      "How do I measure success for a B2B campaign?",
      "Track relevant enquiries, qualified opportunities and proposals where possible, rather than relying only on clicks."
    ],
    [
      "Can SEO help a technology business explain its solutions?",
      "Useful solution pages, relevant search content and sound technical SEO can help customers understand and discover what you offer."
    ],
    [
      "How can I start a marketing project for my Whitefield business?",
      "Share your website, target audience and priority services. We can arrange a consultation through our Yelahanka office or remotely."
    ]
  ],
  "indiranagar": [
    [
      "Can social media marketing help restaurants in Indiranagar?",
      "Yes. Relevant content, current offers and direct reservation paths can help interested customers find the information needed to visit or book."
    ],
    [
      "Can you help redesign my brand identity?",
      "We offer branding and creative design for consistent visual communication across your agreed marketing materials."
    ],
    [
      "How do I measure a local promotion?",
      "Where measurable, review registrations, reservations, offer redemptions and purchases in addition to engagement."
    ],
    [
      "Can Meta Ads promote a new collection or event?",
      "Yes. Campaigns can introduce a clear offer to suitable audiences and direct them to its current information or registration page."
    ],
    [
      "Do I still need local SEO if my brand uses Instagram?",
      "Local SEO and accurate business information help customers who move from social discovery to searching for your address, hours or services."
    ],
    [
      "What is the first step for a new Indiranagar campaign?",
      "Share your brand, customer audience, current channels and the outcome you want. We can prioritize changes through an audit."
    ]
  ],
  "hsr-layout": [
    [
      "Do you work with early-stage startups in HSR Layout?",
      "Our branding, website and marketing services support businesses establishing their initial digital presence and launch strategy."
    ],
    [
      "Should a startup prioritize SEO or paid ads?",
      "Paid campaigns can test a defined offer, while SEO supports longer-term visibility. The right mix depends on resources, audience and goals."
    ],
    [
      "Can you build a website for a new product launch?",
      "Yes. We provide website development and branding services tailored to the agreed product and launch requirements."
    ],
    [
      "How should a startup measure early advertising?",
      "Choose an outcome that matches your stage, such as relevant enquiries, registrations or completed purchases, and evaluate creative tests consistently."
    ],
    [
      "Can you improve the landing page before launching Meta Ads?",
      "Yes. We can review the message, design and enquiry path, then recommend website improvements within the agreed scope."
    ],
    [
      "Do you have an office in HSR Layout?",
      "ORTIX DIGITAL is based in Yelahanka New Town and serves HSR Layout. Contact us to arrange a suitable consultation."
    ]
  ],
  "electronic-city": [
    [
      "Can SEO help manufacturing companies in Electronic City?",
      "Yes. Relevant product, capability and specification content can improve how buyers discover suitable offerings."
    ],
    [
      "Can Google Ads reach industrial buyers?",
      "Search campaigns can target relevant product and service searches, supported by accurate technical landing pages."
    ],
    [
      "Do we need separate pages for Electronic City Phase 1 and Phase 2?",
      "Only create separate pages if meaningful service, location or availability differences justify them."
    ],
    [
      "Can you build a website for an engineering or electronics business?",
      "Yes. We provide website development tailored to confirmed products, capabilities and enquiry requirements."
    ],
    [
      "How should industrial leads be measured?",
      "Assess enquiry relevance, suitability for a quote and subsequent proposal or order stages where your team can track them."
    ],
    [
      "How do I request an audit for my Electronic City business?",
      "Share your website, main capabilities, intended buyers and current marketing activities. We can identify suitable priorities."
    ]
  ],
  "koramangala": [
    [
      "Can you manage advertising for D2C brands?",
      "We offer Google Ads and Meta Ads management with strategies aligned to the products, audiences and agreed conversion objectives."
    ],
    [
      "How can email marketing support customer retention?",
      "Relevant messages to people who have opted in can support product discovery, repeat engagement and follow-up."
    ],
    [
      "Can businesses with several outlets run separate campaigns?",
      "Yes, if offers, availability or services differ between genuine branches. Link each campaign to accurate branch information."
    ],
    [
      "How can I reduce wasted advertising spend?",
      "Review targeting, creative and landing page performance against meaningful outcomes before changing budgets."
    ],
    [
      "Do you offer creative branding in Koramangala?",
      "Yes. Our branding and design services support consistent visual communication across your agreed channels."
    ],
    [
      "Can I arrange a marketing consultation for my Koramangala business?",
      "Contact our Yelahanka New Town office to arrange a consultation or discuss your requirements remotely."
    ]
  ],
  "manyata-tech-park": [
    [
      "Can digital marketing help reach businesses near Manyata Tech Park?",
      "Relevant search campaigns and specialist service pages can help corporate buyers discover services that meet their needs."
    ],
    [
      "What should a B2B enquiry form include?",
      "Start with company details, contact information and the required service. Ask for additional requirements when needed for a proposal."
    ],
    [
      "Can a CRM help manage corporate enquiries?",
      "A custom CRM can organize opportunities, assign responsibilities and track follow-ups and quotation stages."
    ],
    [
      "How do I measure a B2B campaign?",
      "Review relevant enquiries, qualified opportunities and proposals where those outcomes can be measured, rather than clicks alone."
    ],
    [
      "Does ORTIX DIGITAL have an office inside Manyata Tech Park?",
      "No. Our office is in Yelahanka New Town, and we provide services to businesses near Manyata Tech Park. Contact us to arrange a consultation."
    ],
    [
      "Can you help improve a corporate services website?",
      "Yes. We provide website development and SEO services focused on communicating capabilities and making proposal enquiries clear."
    ]
  ]
};
