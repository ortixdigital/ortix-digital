import type { ServiceGuide } from "../service-guides";

export const designGuides = {
  "website-development": {
    description: "Get website development in Bangalore for service businesses. Build a mobile-friendly site with clear service pages and forms that make enquiries easy.",
    sections: [
      { title: "When to improve your website or rebuild it", copy: "Start with the task customers struggle to complete. A confusing enquiry form may need a focused update. A site that cannot support separate service pages or works poorly on phones may need more substantial changes. We check existing pages and URLs before deciding what belongs in the new scope." },
      { title: "Website Design & Development Services We Provide", copy: "Launch a business website or online store, redesign an existing site, or build a landing page for a campaign.", topics: [
        ["Business website design and development", "Design and build a mobile-friendly website with the pages customers need to understand your services and get in touch."],
        ["E-commerce website development", "Build a mobile-friendly online store with product listings, a shopping cart, checkout and payment integration. Agree shipping options and test the purchase flow before launch."],
        ["Website redesign and migration", "Update layouts, navigation and content while preserving useful pages and URLs. Plan redirects for moved pages and test enquiry delivery on the live site."],
        ["Campaign landing pages", "Create a focused page for a Google Ads or Meta Ads campaign, with a clear offer and a direct route to call, message or enquire."],
        ["Contact forms and WhatsApp integration", "Build enquiry forms with clear labels and useful error messages. Add WhatsApp where it fits and test how enquiries reach your team."],
        ["On-page SEO foundations", "Set up descriptive metadata, headings, internal links and a sitemap so visitors and search engines can find the pages that matter."],
      ] },
      { title: "How we check launch readiness", copy: "Test the steps real visitors need to complete, such as finding a service on a phone and submitting an enquiry. Review production settings and redirects before switching domains or replacing the live site.", topics: [
        ["Performance and maintenance", "Check image sizes and layout movement before launch. Agree how updates will be requested, tested and published so the site remains useful when offers or contact details change."],
      ] },
      { title: "Illustrative website plan for a Bengaluru business", copy: "A repair provider might start with a homepage, detail pages for priority repairs and a form asking about the equipment and service area. Before launch, the team checks campaign links and confirms it can retrieve a test enquiry." },
    ],
    faq: [
      ["How much does website design and development cost in Bangalore?", "The cost depends on the number of pages, the content you have ready, and the features you need. A brochure website, online store and site migration each require a different scope."],
      ["How long does it take to build a business website?", "The timeline depends on page count, integrations, content readiness and approval time. We agree on the stages for design, development, testing and launch before work begins."],
      ["Can you redesign an existing website without losing its URLs?", "We review the current pages and keep useful URLs where possible. When a page needs to move, we plan a redirect and update the internal links that pointed to it."],
      ["What is included in e-commerce website development?", "An online store can include product listings, a cart, checkout, payment integration and shipping options. We agree on the store requirements and test the purchase flow before launch."],
      ["What does an SEO-friendly website include?", "We build pages search engines can crawl, use descriptive titles and headings, and set up internal links and a sitemap. Ongoing SEO can then focus on the searches and topics that matter to your customers."],
      ["Do I need to provide content and images for website development?", "Share the brand assets, photos and service information you already have. We agree on what to reuse, what needs writing or sourcing, and who approves the content."],
    ],
    related: ["seo", "branding-design", "google-ads"],
  },
  "branding-design": {
    description: "Explore branding and design services in Bangalore. Build a visual identity with brand guidelines and reusable artwork for websites, social media and ads.",
    sections: [
      { title: "When branding and design support can help", copy: "People should recognise the same business when they move from an ad to a website or look up your social profile. A design project can help when those experiences feel disconnected, when a new offer needs a clearer visual direction, or when staff spend too much time starting routine graphics from scratch. We begin with how customers encounter the business today and which assets already do their job." },
      { title: "Branding & Design Services We Provide", copy: "Build a new visual identity or update the assets your team already uses across your website, social media and ads.", topics: [
        ["Logo design and refinement", "Design a logo for a new brand or refine an existing one. Check that it stays readable in website headers, small profiles and different backgrounds."],
        ["Visual identity design", "Define colours, typography and layout principles so customers recognise your business across digital channels."],
        ["Brand guidelines", "Document how to use your logo, colours, type and imagery, with examples your team can follow."],
        ["Social media design templates", "Create editable post, story and carousel layouts for the content your team publishes regularly."],
        ["Digital ad creative", "Prepare artwork for campaign placements and design variations for testing different messages or visuals."],
        ["Website graphics and banners", "Design website visuals sized for desktop and mobile, with clear text hierarchy and room for a call to action."],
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
      ["How much do branding and design services cost in Bangalore?", "Pricing depends on whether you need a new identity, a refresh or a defined set of design assets. We agree on the deliverables, review rounds and file formats before quoting."],
      ["Can you design ad creative and social media templates for an existing brand?", "Yes. Share your brand guidelines and planned placements. We can make artwork for the agreed formats and provide reusable templates where they fit your workflow."],
    ],
    related: ["website-development", "social-media-marketing", "meta-ads"],
  },
} satisfies Record<string, ServiceGuide>;
