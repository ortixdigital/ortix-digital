export const seoAuditIntro = "An SEO audit is a way to decide what to fix first. Start with the pages that help people in Bengaluru understand a service, check whether it is available to them, and make an enquiry. Record the public URL, what you checked, and the person who can make a change. Use the published website and the Search Console property that covers its public address. An audit is more useful when it distinguishes a technical problem, a content gap, and an enquiry that the business could receive but did not follow up.";

export const seoAuditSections = [
  {
    id: "priority-services",
    heading: "1. Choose priority services",
    check: "Start with services you can deliver, want to grow, and have a way to respond to. For each one, write down the customer, the area served, the action you want that customer to take, and the page that should explain the offer. Give the page a working label that the sales team recognises. This keeps the audit tied to a decision, such as whether to improve a service page before adding another location page.",
    steps: [
      "In Search Console, open Performance → Search results and select a period that reflects normal trading. In Queries, look for terms people use when they need each priority service. Use a query filter for a service phrase and open Pages to see which URLs appear. Confirm the likely destination rather than assuming the page with the most clicks is the page customers need.",
      "Open the candidate page next to the priority list. Check whether it explains scope, eligibility or coverage and how someone can get a quote. Ask the person who handles enquiries what information is repeatedly missing. If two pages address the same need, note which page should do the main job and what the second page is meant to answer.",
      "If Search Console has little data, record that constraint. Use service descriptions from sales conversations and enquiries you have permission to review. Mark the search terms as starting ideas and set a date to revisit them once the site has enough search activity to compare.",
    ],
    mistakes: "Auditing every page before identifying the offers that matter creates a long backlog without a clear priority. A high-volume query is also of limited use if people want something the business cannot supply. Avoid treating a homepage, blog tutorial and service page as interchangeable. Each has a different role in the buyer’s decision.",
    pass: "Every priority service has a named audience, a clear enquiry action and one intended page.",
    fail: "A priority offer has no useful destination, or several pages compete to explain the same offer without a clear primary page.",
  },
  {
    id: "indexing",
    heading: "2. Check indexability",
    check: "For each intended page, note its final HTTPS URL, whether it loads normally, and whether the site asks search engines to index that version. Check that the live canonical points to the intended URL. Pay particular attention to recently migrated pages and variants with different hosts or trailing slashes. A redirect from an old address should arrive at the most relevant current page.",
    steps: [
      "Paste the full public URL into Search Console’s URL Inspection bar. Expand the page indexing details. Review the reported reason, last crawl information, and any listed user-declared or Google-selected canonical. If Google selected another page, open both URLs and compare their purpose, content and links before deciding which should be canonical.",
      "After a change, use Test Live URL to see what Google can access now. Compare it with the indexed result, which reflects an earlier crawl. A passing live test does not confirm indexing or predict Google’s canonical choice. If the live result shows access or indexing restrictions, check the page’s robots directive, the site’s robots file and the final response with your developer.",
      "Check the Sitemaps report for the submitted sitemap and any processing errors. Open the sitemap itself and confirm it lists the final URL. If several priority pages show the same issue, check the Page indexing report for a shared reason. Request indexing only after you have checked that the corrected public URL works.",
    ],
    mistakes: "Submitting the sitemap repeatedly does not repair an unintended redirect, blocked resource or noindex directive. Avoid judging the live page solely by the last indexed version. Do not remove an intentional exclusion on a private, duplicate or retired page just because it appears in a report. Make the intended status part of the audit record.",
    pass: "Each priority URL serves the intended page, permits indexing, and declares the intended canonical. Any discrepancy in indexed data is recorded for follow-up.",
    fail: "A priority URL returns an error, leads to the wrong destination, has an unintended restriction, or has a canonical conflict with no explanation.",
  },
  {
    id: "on-page-seo",
    heading: "3. Review headings and links",
    check: "Check the browser title, main heading, subheadings and links for each priority page. The title and heading should identify the service clearly. The body should answer questions that help a visitor act, such as whether the business handles a particular project, where it works, and what it needs to prepare a quote. Follow the links a visitor would use to reach that page from the homepage or services list.",
    steps: [
      "In Search Console’s Search results report, filter by the exact page URL, then review Queries. Compare the phrases behind impressions and clicks with the page’s actual offer. If a commercial service page mainly appears for informational searches, examine the heading, body and links before changing it. The search data can suggest a mismatch, but you still need to read the page.",
      "Read the title and headings in order, as if you were a new customer. Check what someone learns before the first enquiry button. On a phone, follow the service link from the main navigation and a relevant blog article. Check that the link label describes its destination and that the final page is the canonical version you want people to use.",
      "Make a short editing brief. Specify which buyer question is missing, what evidence or approval is needed, and where the answer belongs. Record which related page should link to it. Improve the existing page first when it already serves the right purpose.",
    ],
    mistakes: "Repeating a city name in every heading makes a page harder to read without answering the customer’s question. Generic links also make it harder to tell where a link leads. Avoid rewriting titles across the site just because one page performs poorly. Check the page’s search intent and link path before deciding on a fix.",
    pass: "The title, headings and body clearly serve the same buyer need, and descriptive links lead to the intended page.",
    fail: "A visitor cannot tell whether the service fits, or important navigation and article links lead to the wrong page or an error.",
  },
  {
    id: "local-business",
    heading: "4. Verify local business details",
    check: "Review the business name, phone, website, public address if applicable, current hours, and areas served. Compare the contact page, relevant service or area pages, and any eligible Google Business Profile you manage. If customers need an appointment or you travel to them, the website should explain how to arrange the next step.",
    steps: [
      "Open the contact page on your phone and check what a customer can do. Test the phone link, the directions destination if you welcome visitors, and the booking or enquiry link. Compare the information with the public Google Business Profile in Search or Maps. If you manage the profile, use its editing tools to review the details and website link.",
      "In Search Console, open Search results and use the Pages tab or an exact-page filter to review a service-area URL. Check Queries for terms that mention the service or the area. Search Console can help you assess discovery of your website pages. Use the Business Profile tools and the live listing to check the profile itself, including its contact and direction information.",
      "Read the page as someone in that neighbourhood. Check whether it explains something that affects the customer, such as the sides of the city you cover, how you schedule a visit, or whether the service is delivered remotely. If the details apply everywhere, a clearer service page may be more helpful than another area page.",
    ],
    mistakes: "Avoid creating area pages that only swap the neighbourhood name. Do not list an office customers cannot visit as a public destination. A wrong pin or an old booking link can cause a real customer to go to the wrong place even when the profile attracts attention. Check where each link actually takes them.",
    pass: "Published details agree across the website and any applicable profile, and visitors can confirm coverage and reach the right contact path.",
    fail: "Customers see conflicting details, directions lead to the wrong place, or an area page gives too little information to establish eligibility.",
  },
  {
    id: "mobile-enquiries",
    heading: "5. Test enquiries on mobile",
    check: "A customer should be able to open a priority service page, understand the offer, and get in touch on a phone. Test the complete route, including validation, confirmation and who receives the request. Where the site hands off to an external app, document what the website can confirm and what requires a person or system to verify receipt.",
    steps: [
      "In Search Console’s Search results report, filter to the priority page and check the Devices tab to understand how often people find it on mobile. If Core Web Vitals has mobile data, review issues for the relevant URL group. When field data is unavailable, record that fact and use direct tests on a real device. A performance report does not tell you whether a form delivers.",
      "On a phone, follow the same path a customer would use. Try the form with a missing required field and check whether you can fix the problem without retyping everything. Submit a clearly marked test enquiry. Test the advertised phone or messaging route too. If WhatsApp opens with a prefilled message, send the test message and ask the intended recipient to confirm they received it.",
      "Review the test with whoever responds to customers. Check that the enquiry includes enough detail to make a useful reply and lands in an inbox or queue the team monitors. Record whether the business wants to measure a form submission, an app handoff or a confirmed enquiry. Each event answers a different question.",
    ],
    mistakes: "A desktop preview can miss problems with typing, overlays and app handoffs. A request button can appear to work even if the message never reaches the owner. Counting a phone tap or WhatsApp launch as a confirmed lead also makes later reports misleading. Agree on the difference when setting up tracking.",
    pass: "A visitor can complete a test enquiry on a phone and the responsible person confirms it reached the intended destination.",
    fail: "The enquiry controls are hard to use, the process stops after an error, or the business cannot confirm receipt.",
  },
  {
    id: "seo-baseline",
    heading: "6. Record a baseline",
    check: "Record what is happening before changes go live. Choose the priority pages, the period, the search type and the measures you can check again. Record any enquiry figures your team can verify separately. Add the date, the person responsible for checking the result, and any changes that might make the next period hard to compare.",
    steps: [
      "In Search Console, open Search results. Set the date range and search type, then filter to the priority page when needed. Turn on clicks and impressions, and export or record the settings and totals. Keep enough detail to reproduce the report later. If you filter queries, note the filter and remember that some queries are withheld from the report.",
      "Refer to your analytics or lead records for the same dates, where tracking and consent settings allow. Write down what counts as an enquiry and whether the team can identify organic search as a source. If you cannot connect enquiries to search reliably, leave attribution unknown. The audit can still report what is known about the page and its discovery.",
      "Assign the first fix and a review date. At the next review, compare equivalent periods and record factors like holidays, a site move, tracking changes or a service that was temporarily unavailable. Review whether the page now answers the target question before drawing a conclusion from a change in clicks.",
    ],
    mistakes: "Avoid comparing a partial week with a full week or taking credit for an enquiry that came through another channel. Search Console clicks and confirmed enquiries measure different things. Keep a note of changes to reporting definitions so an increase or drop can be assessed fairly.",
    pass: "Another person can repeat the Search Console check, understand any enquiry data, and identify the first fix and its owner.",
    fail: "The baseline lacks dates, filters or definitions, or there is no owner and review date for the next action.",
  },
] as const;

export const seoAuditFaq = [
  ["Can I audit a new site with little Search Console data?", "Yes. Check access, intended canonicals, navigation, mobile enquiry delivery and business details first. Record where there is too little search data for a comparison and revisit those measures later."],
  ["What should I fix first?", "Start with a problem that stops customers reaching or using a priority page, such as a broken enquiry form, an unintended redirect or a page that is accidentally excluded from indexing. Give each fix an owner."],
  ["Should every page appear in the index?", "Focus on the pages you want customers to find. Drafts, duplicate variants and private pages can have a valid reason to stay out. Record the intended status before treating an exclusion as a problem."],
  ["How often should we repeat the audit?", "Run the relevant checks after a site move, a redesign, major edits, or an unexpected change in enquiries. For routine reviews, agree a date that gives you enough comparable data to make a decision."],
] as const;
