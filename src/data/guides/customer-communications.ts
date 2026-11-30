import type { ServiceGuide } from "../service-guides";

export const customerCommunicationGuides = {
  "email-marketing": {
    description: "Email marketing in Bangalore for newsletters, automated subscriber journeys and follow-up campaigns. Plan what to send, who receives it and what to measure.",
    sections: [{
      title: "What Email Marketing Includes",
      copy: "We start with the audience, the reason they signed up and the action each email should support.",
      topics: [
        ["List setup and segmentation", "Review signup forms, organise contacts by interest or customer stage, and make unsubscribe options easy to find."],
        ["Campaigns and email journeys", "Plan and write newsletters, welcome emails and follow-ups, with reusable templates for your team."],
        ["Testing and reporting", "Check links and layouts before sending. Review clicks, replies and tracked purchases or enquiries against the campaign goal."],
      ],
    }],
    faq: [
      ["Can you work with our existing email platform?", "We can review your current platform, subscriber lists and templates during scoping before proposing changes."],
      ["What if we don’t have an email list yet?", "Start with a signup form and a clear reason to subscribe, such as product updates or a useful guide. We can plan a welcome email alongside the signup process."],
      ["Can you write and design the emails?", "The scope can include copy, reusable layouts and a send calendar. We agree who reviews content and approves each send before campaigns begin."],
      ["Can you set up automated email sequences?", "We can scope welcome emails, post-purchase follow-ups and other sequences based on the events your platform can reliably track."],
      ["How do you measure email performance?", "We choose metrics based on the campaign goal, such as clicks to a product page, replies, or tracked purchases. We also review bounces and unsubscribes to understand list health."],
    ],
    related: ["whatsapp-marketing", "custom-crm", "website-development"],
  },
  "whatsapp-marketing": {
    description: "WhatsApp marketing in Bangalore for opted-in customers. Plan campaigns, write message templates, manage opt-outs and review which updates prompt replies.",
    sections: [{
      title: "What WhatsApp Marketing Includes",
      copy: "We plan campaigns around why people opted in and what they would find useful to receive.",
      topics: [
        ["Audience and campaign planning", "Review opt-in sources and segment customers by interest, purchase history or the updates they asked for."],
        ["Message and offer development", "Write messages for launches, offers and events, and prepare templates for approval where required."],
        ["Replies and campaign review", "Plan who responds, how opt-outs are handled and how the team will review replies and orders after a campaign."],
      ],
    }],
    faq: [
      ["How does this differ from WhatsApp Automation?", "Marketing covers campaigns sent to opted-in audiences. Automation covers workflows such as answering an incoming question or routing a new enquiry."],
      ["What kinds of campaigns can we send?", "Common campaigns include product launches, event invitations and offers for existing customers. The right message depends on what people signed up to receive."],
      ["Can we use the customer list we already have?", "We review how the list was collected and whether customers agreed to receive WhatsApp updates. If consent is unclear, we can plan a way to collect opt-ins before sending."],
      ["Can you help write WhatsApp message templates?", "We can draft templates around your offer, brand voice and next step, then help you prepare them for review where approval applies."],
      ["How do we know whether a campaign worked?", "Define the desired action before sending. For an offer, that could mean replies, redemptions or orders the team can connect to the campaign."],
    ],
    related: ["whatsapp-automation", "email-marketing", "meta-ads"],
  },
  "whatsapp-automation": {
    description: "WhatsApp automation in Bangalore for incoming enquiries. Set up routine replies, reminders and team handoffs so customers can reach the right person promptly.",
    sections: [{
      title: "What WhatsApp Automation Includes",
      copy: "We map the conversations your team handles repeatedly and decide when a person should take over.",
      topics: [
        ["Conversation design", "Map common questions, qualification steps and the information your team needs before taking over a conversation."],
        ["Workflow and integration setup", "Configure replies and handoffs, then scope connections to your CRM or booking tools where supported."],
        ["Testing and handover", "Test common requests, unexpected replies and failed handoffs. Give your team a way to update the workflow after launch."],
      ],
    }],
    faq: [
      ["Can customers ask to speak to someone?", "We can include a path to a team member and agree how messages are handled outside your business hours."],
      ["What should we automate first?", "Start with a frequent, repeatable task, such as answering business-hours questions or collecting the details needed to route a new enquiry."],
      ["Can the workflow connect to our CRM or booking tool?", "We review which systems you use and what their integrations support before deciding which information can be shared and which steps need a manual handoff."],
      ["What happens when a customer sends an unexpected reply?", "We can design a fallback that asks for clarification or hands the conversation to your team. We test both paths before rollout."],
      ["Can our team update replies after launch?", "We agree which messages and routing rules your team needs to change, then show the designated owners how to update them as part of handover."],
    ],
    related: ["whatsapp-marketing", "custom-crm", "website-development"],
  },
  "custom-crm": {
    description: "Custom CRM development in Bangalore. Plan lead capture, sales pipelines, follow-up workflows, reporting and integrations for your team's enquiry process.",
    sections: [{
      title: "What Custom CRM Development Includes",
      copy: "We map how enquiries become customers and agree which records, handoffs and reports will make the biggest difference.",
      topics: [
        ["Lead pipeline and permissions", "Define pipeline stages, owners, required fields and what each team member can see or change."],
        ["Lead capture and integrations", "Scope website forms, email or WhatsApp connections and check what can be migrated from your current tools."],
        ["Follow-ups and reporting", "Plan reminders, enquiry-source reports and views for overdue follow-ups. Test the workflow with your team before rollout."],
      ],
    }],
    faq: [
      ["Can you migrate our current leads?", "We review the export formats, field mapping and duplicate records before agreeing what to migrate and how to verify the import."],
      ["Can the CRM match our sales process?", "Yes. We map your lead stages, ownership and follow-up rules with your team, then agree which steps the first version should support."],
      ["Can the CRM collect leads from our website?", "We can scope a connection to your enquiry forms. We review the fields, how duplicate submissions should be handled and where each new enquiry should go."],
      ["Can different team members have different access?", "We define roles around what each person needs to see or edit, such as their assigned leads, team reports or account settings."],
      ["How much does a custom CRM cost?", "The quote depends on the agreed workflows, integrations, migration and reporting. We can scope a first version around the steps your team uses most."],
    ],
    related: ["whatsapp-automation", "website-development", "email-marketing"],
  },
} satisfies Record<string, ServiceGuide>;
