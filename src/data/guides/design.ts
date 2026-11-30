import type { ServiceGuide } from "../service-guides";

export const designGuides = {
  "website-development": {
    description: "Website development in Bangalore for service businesses. Plan a responsive site with clear navigation, search-ready pages and tested enquiry forms and links.",
    sections: [
      { title: "When to improve your website or rebuild it", copy: "Start with the task customers struggle to complete. A confusing enquiry form may need a focused update. A site that cannot support separate service pages or works poorly on phones may need more substantial changes. We check existing pages and URLs before deciding what belongs in the new scope." },
      { title: "What website development includes", copy: "Agree the main pages, content owner and enquiry route before design. The scope identifies which layouts we will build and what the team will be able to maintain after handover.", topics: [
        ["Page design and responsive development", "We map the visitor journey, design the agreed layouts and check that navigation, images and enquiry controls work across screen sizes. Reusable sections make routine updates easier."],
        ["Search-ready structure and migration", "We review existing URLs and internal links, plan metadata and set canonical, robots and sitemap behaviour for the public domain. If a page needs to move, we map it to the closest relevant destination."],
        ["Forms, accessibility and delivery tests", "We write clear labels and useful error messages, test keyboard navigation and check that test enquiries reach their intended destination. The handover explains who owns domain, hosting and content access."],
      ] },
      { title: "How we check launch readiness", copy: "Test the steps real visitors need to complete, such as finding a service on a phone and submitting an enquiry. Review production settings and redirects before switching domains or replacing the live site.", topics: [
        ["Performance and maintenance", "Check image sizes and layout movement before launch. Agree how updates will be requested, tested and published so the site remains useful when offers or contact details change."],
      ] },
      { title: "Illustrative website plan for a Bengaluru business", copy: "A repair provider might start with a homepage, detail pages for priority repairs and a form asking about the equipment and service area. Before launch, the team checks campaign links and confirms it can retrieve a test enquiry." },
    ],
    faq: [
      ["Can you redesign our current site?", "Yes. We review navigation, content and existing URLs. Keep useful pages and plan redirects only for pages that genuinely need to move."],
      ["How long does a website project take?", "It depends on page count, integrations, available content and approval time. The proposal sets out the work in stages so your team knows what it needs to review."],
      ["Do we need to supply all copy and images?", "Bring the service information and brand assets you already have. We agree what can be reused, what needs writing or sourcing, and who signs off on it."],
      ["What does an SEO-ready site include?", "It can include crawlable pages, descriptive metadata, internal links and a sitemap. Ongoing SEO work can then address search intent, competition and what customers need from each page."],
    ],
    related: ["seo", "branding-design", "google-ads"],
  },
  "branding-design": {
    description: "Branding and design services in Bangalore. Develop a visual identity and get clear guidelines and reusable artwork for your website, social media and campaigns.",
    sections: [
      { title: "When branding and design support can help", copy: "People should recognise the same business when they move from an ad to a website or look up your social profile. A design project can help when those experiences feel disconnected, when a new offer needs a clearer visual direction, or when staff spend too much time starting routine graphics from scratch. We begin with how customers encounter the business today and which assets already do their job." },
      { title: "What branding and design services include", copy: "The scope follows the channels and materials the business needs. A new identity may need more foundational work. An established business may benefit from making its current elements easier to use consistently.", topics: [
        ["Brand Identity Design", "We review your offer, audience, existing assets and where the identity will appear. A visual direction can include a logo system, typography, colour palette or layout principles, depending on the brief. We show how those choices work in context. An identity should remain readable in a mobile header, social thumbnail and ad, not only on a large presentation board. When an existing logo is recognised, keeping it can be a useful starting point."],
        ["Brand Guidelines for Digital Channels", "Practical guidelines show which assets to use and when. They might explain how a mark appears against a dark background, how to pair headings and body copy, and where a prominent colour belongs. A social announcement and a detailed web page need different layouts. Useful guidelines show what keeps the identity recognisable while leaving room to adapt the design to the material and audience."],
        ["Ad Creative and Reusable Design Templates", "We discuss which formats your team creates repeatedly. A template can help with service announcements, educational carousels or ad variations. It needs room for realistic copy, images and platform crops. Editable files and export formats should suit the people using them. When assets support a campaign test, variants can share a visual structure while changing the message or image the campaign is evaluating."],
      ] },
      { title: "How we review and hand over a design direction", copy: "We review a direction in examples close to the work it will support. That could mean placing a mobile web header, a social post and a sample ad side by side. We check whether the intended message is clear, whether contrast and type hold up at different sizes, and whether the business has the resources to use the system.", topics: [
        ["Design decisions and practical approval", "Feedback is easiest to act on when it refers to the brief. We ask what the design needs to communicate, which details support that goal and where the layout becomes difficult to use. Once the approach is agreed, we document the choices and provide the required files. The handover should explain which version to use, who needs editing access and which decisions have already been made."],
      ] },
      { title: "Illustrative brand design scope for a Bengaluru business", copy: "Imagine a local business with a recognisable logo but different colours and type styles on every channel. A focused project could preserve the mark, define the colour combinations that read well, and make reusable layouts for priority services. Before approval, we could test the directions on a real service page and a sample social post. The business would finish with a practical way to make the next campaign look related to the previous one." },
    ],
    faq: [
      ["Can we keep our existing logo?", "Yes. We can review how it performs at common sizes and on different backgrounds. If the mark already works well, the project can focus on typography, colour and layouts that help your team use it consistently."],
      ["What comes in the design handoff?", "That depends on the agreed scope. It can include exports, usage guidance, example layouts and editable templates. Agree on the required formats and who will work with the files before finalising the deliverables."],
      ["How is brand design different from social media marketing?", "Brand design establishes a recognisable visual system and reusable assets. Social media marketing defines what to publish, for whom and on which channels. A content plan can use the design assets while following its own audience and publishing goals."],
      ["What should I bring to the first discussion?", "Share existing logos, your website, the channels where the work will appear and the materials your team makes regularly. Examples of challenges with current assets can help identify which improvements will have the most practical value."],
    ],
    related: ["website-development", "social-media-marketing", "meta-ads"],
  },
} satisfies Record<string, ServiceGuide>;
