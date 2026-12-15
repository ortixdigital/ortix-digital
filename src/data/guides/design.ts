import type { ServiceGuide } from "../service-guides";

export const designGuides = {
  "website-development": {
    description: "Get website development in Bangalore for service businesses. Build a mobile-friendly site with clear service pages and forms that make enquiries easy.",
    sections: [
      { title: "When to improve your website or rebuild it", copy: "Start with what customers struggle to do. We review your existing pages and URLs to see what can be improved and what needs a bigger change." },
      { title: "Website Design & Development Services We Provide", copy: "Choose the build that fits what customers need to do, whether that’s comparing your services, buying a product or enquiring about an offer.", topics: [
        ["Business website design and development", "Give customers a clear place to compare services, check where you work and get in touch on any device."],
        ["E-commerce website development", "Build a store with product pages, a cart and checkout. We agree on payments and shipping, then test the purchase flow before launch."],
        ["Website redesign and migration", "Update the pages and navigation that need work. Keep useful URLs where possible and plan redirects when pages move."],
        ["Campaign landing pages", "Give Google Ads or Meta Ads visitors a page that matches the offer and makes it easy to call, message or enquire."],
        ["Contact forms and WhatsApp integration", "Build forms with clear labels and useful errors. Add WhatsApp where it fits, then check how enquiries reach your team."],
        ["On-page SEO foundations", "Set up the pages so search engines can discover them and visitors can move between related services easily."],
      ] },
      { title: "How we check launch readiness", copy: "We test the actions visitors need to complete and verify the live site again after launch.", topics: [
        ["Mobile and keyboard use", "Check layouts, navigation and key actions on smaller screens and with a keyboard."],
        ["Enquiries and checkout", "Send a test enquiry or place a test order, depending on what the site offers."],
        ["Search and redirects", "Check canonical URLs, sitemap entries and redirects for any moved pages."],
      ] },
      { title: "Example: Check a service enquiry from start to finish", copy: "For a Bengaluru repair business, we could open a repair page on a phone, submit the form and confirm the enquiry reaches the team with the equipment type and service area intact." },
    ],
    faq: [
      ["How much does website design and development cost in Bangalore?", "The quote depends on page count, content and features such as checkout or a booking form. We agree the scope before work starts."],
      ["How long does it take to build a business website?", "Timing depends on the pages, integrations and how quickly content and designs can be approved. We agree the milestones before starting."],
      ["Can you keep our existing URLs during a redesign?", "Yes, where practical. If a page needs a new URL, we plan a redirect and update links that pointed to the old page."],
      ["What is included in e-commerce website development?", "A store can include product pages, a cart, checkout, payments and shipping. We agree the features and test a purchase before launch."],
      ["What does an SEO-friendly website include?", "Pages search engines can crawl, descriptive titles and headings, useful internal links and a sitemap."],
      ["Do I need to provide website copy and images?", "Share the brand assets, photos and service details you have. We agree what to reuse, what needs creating and who approves it."],
    ],
    related: ["seo", "branding-design", "google-ads"],
  },
  "branding-design": {
    description: "Explore branding and design services in Bangalore. Build a visual identity with brand guidelines and reusable artwork for websites, social media and ads.",
    sections: [
      { title: "When branding and design support can help", copy: "Start with what customers already recognise and where the design falls short. That tells us which elements to keep and what to change." },
      { title: "Branding & Design Services We Provide", copy: "Build a visual identity or refresh the assets you already use. We agree where the design needs to work and which files and templates your team will need after handover.", topics: [
        ["Logo design and refinement", "Create or refine a logo and check how it reads in a website header, a small profile image and on light and dark backgrounds."],
        ["Visual identity design", "Choose colours, type and layout rules that carry across your website, social profiles and campaigns."],
        ["Brand guidelines", "Show when to use each logo version, how colours and type work together and how to apply the identity to everyday designs."],
        ["Social media design templates", "Build reusable layouts for posts, stories or carousels your team creates regularly."],
        ["Digital ad creative", "Design artwork around the campaign offer and prepare variations for the placements and tests in scope."],
        ["Website graphics and banners", "Design page visuals that keep the message and call to action clear across screen sizes."],
      ] },
      { title: "How we review and hand over a design direction", copy: "We check the design where customers will see it and prepare the files your team needs to keep using it.", topics: [
        ["Readability", "Check the logo, type and colours at small sizes and on the backgrounds you use."],
        ["Reusable layouts", "Replace sample copy or imagery to confirm templates work with everyday content."],
        ["Files and usage", "Confirm which exports, editable files and guidelines are included in the handover."],
      ] },
      { title: "Example: Keep a familiar logo", copy: "A Bengaluru business could keep its recognisable logo and use a shared colour palette and type styles across its website and social posts. A reusable template helps staff apply those choices to the next update." },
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
