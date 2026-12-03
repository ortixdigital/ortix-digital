type FAQ = readonly [question: string, answer: string];

export const locationFaqs: Record<string, readonly FAQ[]> = {
  yelahanka: [
    ["What should I check if Google Maps sends customers to the wrong entrance?", "Verify the map pin, published address and any entrance instructions together. Add confirmed directions to your contact page where they can be updated easily."],
    ["Can I meet Ortix Digital in Yelahanka?", "Contact us first to arrange a meeting. Use the Ortix Digital listing linked below to open the map."],
    ["What should a Yelahanka business bring to an audit?", "Share the website, your Google Business Profile if you have one, and the local services or appointment types you want customers to find."],
  ],
  hebbal: [
    ["What should I share for the free audit?", "Send your website or Google Business Profile link and describe the calls, bookings or site visits you want to generate."],
    ["Should I start with SEO or Google Ads?", "Start with SEO if customers already search for your services and your website or Google Business Profile needs work. Consider Google Ads if you have an offer, a test budget and someone available to respond to enquiries."],
    ["Can I target customers around Hebbal and Manyata?", "Yes. Share the areas and PIN codes your team can cover so we can review location targeting against the enquiries you receive."],
    ["How long does local SEO take in Hebbal?", "Improvements can take several months. Timing depends on your website, Google Business Profile, local competition and how quickly updates go live."],
    ["How much does digital marketing cost in Hebbal?", "Cost depends on the channels and scope. The audit helps identify a starting point before you commit to a plan."],
    ["Can I advertise only where my team takes appointments in Hebbal?", "Yes. Start by sharing the areas you can cover and how you confirm an appointment. That gives us a basis for reviewing ad targeting and enquiry quality."],
    ["What information helps qualify a request for a site visit?", "Start with the service needed, the customer’s pin code and a preferred appointment window. Confirm coverage and availability before booking."],
  ],
  whitefield: [
    ["Can office and residential campaigns use different budgets?", "Yes. Track them separately when the average project, decision process or value of a qualified enquiry differs."],
    ["Should workplace and residential customers use the same form?", "A single form can work if the questions overlap. Give each audience its own path when the information or approvals needed for a quote differ."],
    ["What should I track when separating enquiries?", "Record whether each enquiry was residential or commercial, where it came from and whether it moved to a quote."],
  ],
  indiranagar: [
    ["What should I update when my opening hours change?", "Update your Google Business Profile and website together, then review any booking links or offers that refer to the old hours."],
    ["Can you review how customers find and book my Indiranagar business?", "Share your website and eligible business listing. We can check the journey from a local search through to directions, a call or a booking."],
    ["What should someone see before making a reservation?", "Show the time or availability, how to confirm the reservation and any instructions they will need before they arrive."],
  ],
  "hsr-layout": [
    ["Can WhatsApp ask for a PIN code before handing off an enquiry?", "Yes. Ask for the location and type of work first, then route the conversation to a person who can confirm coverage and availability."],
    ["Can a lead form collect the customer’s sector in HSR Layout?", "Yes. Include a sector or pin-code field when coverage affects whether your team can take the enquiry."],
    ["What if a request falls outside my usual coverage?", "Tell customers how you confirm coverage for borderline requests. Record out-of-area enquiries so they can be reviewed before changing the offer or ad targeting."],
  ],
  "electronic-city": [
    ["What if service hours differ between the phases?", "Show the correct hours or appointment windows on the relevant landing page and make sure the booking team can confirm them."],
    ["Should my landing page mention Electronic City Phase 1 and Phase 2?", "Mention each phase when it helps customers understand availability or how to get a quote. Explain any differences your team can confirm."],
    ["How do I decide whether to expand ad coverage?", "Compare qualified enquiries and booked work by phase before expanding coverage or spend."],
  ],
  koramangala: [
    ["Should each outlet use a separate promotion link?", "Use a branch-specific link when the offer, stock or appointment availability depends on the location."],
    ["How can customers find the right Koramangala branch?", "List the services, hours and contact options for each branch. Point ads and listings to the branch that can handle the request."],
    ["What should a pickup or booking confirmation include?", "Include the branch name, the next step and a working way to get directions or contact that branch."],
  ],
  "manyata-tech-park": [
    ["Can we capture procurement details without making the first form too long?", "Start with the company, service and contact person. Collect purchase requirements and access instructions when the requester is ready to arrange a quote or visit."],
    ["What information should a workplace buyer include in an enquiry?", "Ask for the company, building, required service and point of contact. Request access details when they affect any visit or quote."],
    ["How should I handle a request that needs a site visit?", "Explain who should approve the visit and what access details you need. Keep those notes with the enquiry so the team can use them when scheduling."],
  ],
};
