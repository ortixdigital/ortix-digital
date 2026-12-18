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
      "Can I visit the Ortix Digital office in Yelahanka?",
      "Yes. Contact us before visiting our Yelahanka New Town office so we can agree on a time to discuss your business."
    ],
    [
      "What should I share for a free marketing audit?",
      "Tell us what you sell, which areas you serve and what a useful enquiry looks like. A website link is optional. If you want us to review active ads, include recent campaign data."
    ]
  ],
  "hebbal": [
    [
      "How much does digital marketing cost in Hebbal?",
      `Our ${growthPackages[0].name} plan covers basic SEO or social media management for ${growthPackages[0].monthlyPrice} per month. For SEO and one paid advertising platform, our ${growthPackages[1].name} plan ranges from ${growthPackages[1].monthlyPrice} per month. Ad spend and applicable GST are separate.`
    ],
    [
      "How can patients find my Hebbal clinic on Google Maps?",
      "We check that your Google Business Profile shows the correct map pin, hours and services. We also make sure the appointment link takes patients to the right clinic if you have several branches."
    ],
    [
      "Can I target customers around Hebbal and Kempapura?",
      "Yes. We set location targeting around the areas you serve, then compare the neighbourhoods people mention in enquiries with your delivery or service area. This helps us spot where to adjust your ads."
    ],
    [
      "Should I use Google Ads or Meta Ads for bookings?",
      "Google Ads can reach people already looking for a service, such as a car repair in Hebbal. Meta Ads can introduce an offer visually, such as a fitness trial. Compare the cost per confirmed booking when deciding where to invest."
    ],
    [
      "How do I know which property ads lead to site visits?",
      "Record the campaign source when a buyer enquires, then mark each visit as requested, confirmed or completed. Divide each campaign’s spend by its completed visits to compare the cost per visit."
    ],
    [
      "Does Ortix Digital have an office in Hebbal?",
      "We serve Hebbal from our office in Yelahanka New Town. You can arrange a visit in advance or discuss your campaign with us remotely."
    ]
  ],
  "whitefield": [
    ["How much does digital marketing cost in Whitefield?", `Our ${growthPackages[0].name} plan costs ${growthPackages[0].monthlyPrice} per month for basic SEO or social media management. We quote website and CRM projects separately after reviewing the scope. Ad spend and applicable GST are separate.`],
    ["Can a Whitefield software company reach buyers outside Bengaluru?", "Yes. We can organise campaigns by market and build pages around the industries, use cases and integrations your buyers search for."],
    ["Should we have separate pages for corporate and individual customers?", "Use separate pages when buyers need different information. An office interiors quote may need floor area, seating capacity and a handover date. A homeowner may want a room-by-room estimate."],
    ["Can we keep our existing CRM?", "We first check how your forms, sales stages and reporting work today. Integration depends on the tools and access available. We’ll outline any custom development before you commit."],
    ["How do we know which campaigns lead to proposals?", "Record the campaign source with each enquiry and keep it attached to the deal. Compare the number and value of proposals by source, then check which ones become signed projects."],
    ["Do you have a Whitefield office?", "Our office is in Yelahanka New Town. We work with Whitefield businesses remotely and can arrange an office visit in Yelahanka by appointment."]
  ],
  "indiranagar": [
    ["What does social media marketing cost in Indiranagar?", `Our ${growthPackages[0].name} plan costs ${growthPackages[0].monthlyPrice} per month for social media management or basic SEO. We quote production outside the agreed scope, ad spend and applicable GST separately.`],
    ["Should my café focus on Instagram or Google Maps?", "Use Instagram to show what’s on the menu and Maps to help people nearby check your hours, find the entrance and call. Keep the same reservation link on both profiles."],
    ["Can you promote a new store opening on 100 Feet Road?", "Yes. Share the opening date, storefront photos and a map pin. We can plan a preview, launch ads and a follow-up for people who have opted in."],
    ["How can we tell whether an ad brings people into our store?", "Use a campaign-specific booking link or a code staff can record at checkout. Track redemptions and completed visits separately from clicks for directions."],
    ["Can we use our own product photos and videos?", "Yes. Share the material you have permission to use. We’ll review what fits the campaign and identify any missing shots before planning new production."],
    ["Is your office in Indiranagar?", "Our office is in Yelahanka New Town. We work with Indiranagar businesses remotely and can arrange a meeting at our office by appointment."]
  ],
  "hsr-layout": [
    ["How much should an HSR Layout startup budget for marketing?", `Our ${growthPackages[0].name} plan ranges from ${growthPackages[0].monthlyPrice} per month for basic SEO or social media management. Launch creative, landing pages and paid campaigns depend on scope. Ad spend and applicable GST are separate.`],
    ["Can we start before our product is live?", "Yes. A page describing the problem, a product preview and a waitlist can help you find people for interviews. Ask what they would use first before committing to a full launch."],
    ["Should we run Google Ads or Meta Ads first?", "If buyers already search for your service, test Google Ads against those searches. If people need to see how a new product works, try a short demonstration on Instagram or Facebook."],
    ["Can you reach customers outside HSR Layout?", "Yes. A local studio may focus on nearby neighbourhoods, while a software company can test different cities or markets. We choose locations based on where you can serve customers."],
    ["How do we measure customer acquisition cost?", "Divide the sales and marketing costs for a period by the new paying customers acquired in that period. For longer sales cycles, also follow each group of leads until deals close."],
    ["Can we meet in HSR Layout?", "We serve HSR Layout remotely from our Yelahanka New Town office. Contact us to schedule a call or arrange a visit to our office."]
  ],
  "electronic-city": [
    ["What does industrial marketing cost in Electronic City?", `Our ${growthPackages[0].name} plan ranges from ${growthPackages[0].monthlyPrice} per month for basic SEO or social media management. For a technical catalogue, we quote separately based on the product range and content required. Ad spend and applicable GST are separate.`],
    ["Can you help us reach buyers outside Electronic City?", "Yes. We can organise campaigns around the regions you supply and the applications your buyers search for. Local installation work and nationwide product orders can have separate campaigns."],
    ["Do our engineers need to write the website copy?", "We can work from approved catalogues, product sheets and conversations with your team. A technical reviewer on your side confirms specifications and performance claims before publication."],
    ["What if our projects are confidential?", "We can describe approved capabilities without naming customers or publishing drawings. Use a general enquiry form for first contact and agree on a secure way to exchange files separately."],
    ["Should we start with SEO or Google Ads?", "If your product pages lack specifications or a quote option, start there. Once buyers can assess your offer, Google Ads can test selected search terms while SEO improves how the catalogue is organised and found."],
    ["Can we arrange a technical consultation?", "Yes. We serve Electronic City from Yelahanka New Town. Arrange a remote call with your sales and technical leads or schedule a visit to our office."]
  ],
  "koramangala": [
    ["What does digital marketing cost in Koramangala?", `Our ${growthPackages[0].name} plan ranges from ${growthPackages[0].monthlyPrice} per month for social media management or basic SEO. We quote paid campaigns, email programmes and additional production according to scope. Ad spend and applicable GST are separate.`],
    ["Can you promote just one Koramangala outlet?", "Yes. We can use the outlet’s own offer, directions and booking link. We then compare bookings or redemptions at that branch with the campaign spend."],
    ["Should we offer a discount to get repeat orders?", "Start with the reason customers might return. A refill reminder or early access to a new collection may be enough. Compare the margin from repeat orders before extending a discount."],
    ["How do we measure repeat purchases?", "Group customers by the date of their first order. Count how many of those people bought again within a fixed period, then divide by the original group size. Count each returning person once."],
    ["Can we use email and WhatsApp together?", "Yes. Use each channel only for customers who opted in to it. We can plan separate messages for each channel and avoid sending the same promotion twice."],
    ["Where can we meet the Ortix Digital team?", "We work with Koramangala businesses remotely from Yelahanka New Town. Contact us to arrange a call or an appointment at our office."]
  ],
  "manyata-tech-park": [
    ["How much does B2B marketing near Manyata Tech Park cost?", `Our ${growthPackages[0].name} plan ranges from ${growthPackages[0].monthlyPrice} per month for basic SEO or social media management. We quote proposal pages and CRM development separately. Ad spend and applicable GST are separate.`],
    ["Can you reach buyers who work outside the park?", "Yes. We can plan campaigns around the services a buyer needs and the areas your team covers. An office manager near Manyata and a procurement team in another city may research the same contract."],
    ["How can we reduce job applications on our sales form?", "Give careers and supplier enquiries separate links. We can also review the search terms behind your ads and exclude recruitment queries when the campaign is for buyers."],
    ["What should we ask for in a proposal request?", "Start with the company, contact details, service required and expected timing. Ask for a quantity or site count if it affects pricing. Arrange a separate discussion for confidential details."],
    ["How do we measure campaigns when contracts take months to close?", "Keep the original campaign source with the company record. Review qualified requests, proposals sent and contracts won separately so recent leads have time to progress."],
    ["Is Ortix Digital based inside Manyata Tech Park?", "No. We serve businesses near Manyata Tech Park from our Yelahanka New Town office. We can meet remotely or arrange an office visit in Yelahanka."]
  ]
};
