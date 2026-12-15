import type { ServiceGuide } from "../service-guides";

export const socialGuides = {
  "meta-ads": {
    description: "Get Meta Ads management in Bangalore. Test Facebook and Instagram ads, choose between lead forms and landing pages, and review which leads are useful.",
    sections: [
      { title: "When Facebook and Instagram ads fit", copy: "Meta Ads can help when prospects need to see what you offer before they decide to enquire. A short demonstration, an approved project image or an answer to a buying question can give them that context. Start with an offer you can explain clearly in a feed and a way for your team to respond." },
      { title: "What Meta Ads management includes", copy: "We agree what to promote, who it suits and what should happen after someone taps the ad. Before launch, your team knows which assets to approve and how enquiries will reach the person following up.", topics: [
        ["Audience and offer brief", "We define who the offer is for, the areas you serve and what someone needs to see before taking the next step."],
        ["Creative testing", "We plan distinct angles such as a project walkthrough or an explanation of what’s included. We agree which images, videos and copy need approval and which formats to test."],
        ["Instant forms, WhatsApp and landing pages", "Use an instant form when a few qualifying details are enough, WhatsApp when your team can handle conversations, or a landing page when buyers need more context. We test the chosen route before launch."],
        ["Facebook and Instagram campaign setup", "We configure the campaign objective, placements and budget around the action you want customers to take, such as submitting a form or starting a conversation."],
        ["Meta Pixel and website event checks", "When ads send people to your site, we review the tracking setup and test agreed events, such as a completed enquiry form."],
        ["Lead quality reporting", "We compare spend and recorded responses with your team’s feedback on which leads could be reached and which fit the offer. That helps decide what to test next."],
      ] },
      { title: "How we assess Meta Ads enquiries", copy: "We compare campaign spend with the enquiries your team can reach and serve.", topics: [
        ["Responses", "Form submissions or conversations started through the campaign."],
        ["Contactable leads", "People your team was able to reach."],
        ["Qualified enquiries", "People who fit the agreed service, location and other criteria."],
      ] },
      { title: "What we change next", copy: "If too many leads are outside your service area, we check where the ad is shown and whether the creative makes your location clear. That tells us whether to test the targeting, the message or a qualifying question first." },
    ],
    faq: [
      ["How are Meta Ads different from Google Search Ads?", "Meta Ads introduce your offer while people browse Facebook or Instagram. Google Search Ads reach people who are actively searching for a service."],
      ["Should I use an instant form or a landing page?", "Use an instant form when a few details are enough. Use a landing page when buyers need to see examples, check availability or understand the offer first."],
      ["Do I need new photos or videos?", "You can start with approved photos or videos that show the offer clearly. If there’s a gap, we’ll agree what to produce before launch."],
      ["How many leads can I expect from Meta Ads?", "Lead volume varies with your budget, offer and enquiry route. We use the first test to assess cost and lead quality before recommending more spend."],
      ["What affects Meta Ads management costs in Bangalore?", "The fee depends on campaign scope, creative and tracking needs. We agree it separately from the ad spend."],
      ["Can Meta Ads send enquiries to WhatsApp?", "Yes. An ad can open a WhatsApp chat with your business. Before launch, agree who will reply and how they’ll record suitable enquiries."],
    ],
    related: ["social-media-marketing", "google-ads", "website-development"],
  },
  "social-media-marketing": {
    description: "Plan social media marketing in Bangalore with Ortix Digital. Choose channels, build a content calendar and track which posts earn replies and enquiries.",
    sections: [
      { title: "Make your social channels useful to customers", copy: "Start with the channel your customers already use to learn about businesses like yours. Plan a posting schedule your team can support with useful material and timely approvals." },
      { title: "What social media marketing includes", copy: "We agree which channels to manage, what content to make and who signs off before it goes live. The plan also shows how your team can turn audience questions into future posts.", topics: [
        ["Social media strategy", "Choose channels based on how customers research your service. For example, use Instagram to show your work or LinkedIn to explain buying decisions to business customers."],
        ["Content calendar", "Plan posts around real customer questions, service updates and examples of your work. Agree what your team needs to supply and when."],
        ["Captions and creative", "Write captions and create the agreed posts or carousels. Where short video is in scope, confirm who provides the footage and who edits it."],
        ["Profile and enquiry review", "Check that your bio, links and contact options tell visitors what you offer and where to go next."],
        ["Approvals and publishing", "Agree who signs off on copy, visuals and permissions. Schedule approved posts and confirm who handles replies and messages."],
        ["Social media reporting", "Review saves, replies and enquiries where they can be tracked. Use the response to decide which topics and formats to repeat or change."],
      ] },
      { title: "What we track and how it shapes the next plan", copy: "We review each post against what it was meant to do, then use the response to plan the next calendar.", topics: [
        ["Saves and shares", "See which explainers people keep or pass along."],
        ["Replies and questions", "Find out what customers still want to know."],
        ["Visits and enquiries", "Review profile visits, website clicks and enquiries where tracking is available."],
      ] },
      { title: "Example: Turn a question into a post", copy: "If a Bengaluru maintenance business keeps getting messages about which jobs it handles, the next carousel could show common jobs and link to the right service page." },
    ],
    faq: [
      ["Which social media channels should I start with?", "Start where your customers already look for examples or advice. We help you choose channels based on your audience and the content your team can support."],
      ["How often should we post?", "Start with a schedule you can sustain. The frequency depends on the channel, the material you can share and how quickly posts can be approved."],
      ["How is organic social media different from Meta Ads?", "Organic posts help people learn about your work when they visit or discover your profile. Meta Ads use an ad budget to reach people for a campaign goal."],
      ["Can you use photos and videos we already have?", "Yes. We check which assets fit the plan and which you have permission to publish, then agree what else the first calendar needs."],
      ["How much does social media marketing cost in Bangalore?", "The fee depends on the channels, posting frequency, content formats and production support you need. We agree what’s included before work begins."],
      ["Does social media management include replying to comments and messages?", "Reply handling depends on the scope. Before publishing, we agree who responds and which questions go to your team."],
    ],
    related: ["meta-ads", "branding-design"],
  },
} satisfies Record<string, ServiceGuide>;
