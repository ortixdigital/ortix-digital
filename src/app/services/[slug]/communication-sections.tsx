import { CalendarDays, ChartNoAxesCombined, ListFilter, Mail, MessageCircle, UserPlus, Workflow } from "lucide-react";
import { customerCommunicationGuides } from "@/data/guides/customer-communications";

const emailDeliverables = [
  { Icon: UserPlus, output: "A signup path with clear expectations and a way to unsubscribe." },
  { Icon: ListFilter, output: "Subscriber groups based on the information you already collect." },
  { Icon: CalendarDays, output: "A calendar showing what to send, to whom and when." },
  { Icon: Mail, output: "Approved copy and a reusable mobile-friendly template." },
  { Icon: Workflow, output: "A sequence with agreed triggers and timing." },
  { Icon: ChartNoAxesCombined, output: "A record of send checks and what to improve next." },
];

const emailSteps = [
  ["Review your list", "Check how subscribers joined and what they expect to receive."],
  ["Plan the send", "Agree on the audience, message and action each email should support."],
  ["Build, test and send", "Preview the email on mobile and test links, unsubscribing and any automation triggers."],
  ["Review the response", "Use clicks, replies, bounces and unsubscribes to improve the next send."],
];

const emailMeasures = [
  ["Clicks", "See whether readers took the next step the email invited."],
  ["Replies", "Learn what readers want to know before they buy, book or enquire."],
  ["Bounces and unsubscribes", "Check for delivery issues and whether the content still fits what subscribers expect."],
];

const emailPreparation = [
  ["Subscriber history", "Tell us where contacts signed up and what they agreed to receive."],
  ["Platform and materials", "Share the email platform you use, any existing templates and what you want to promote."],
  ["Approvals", "Name who approves each send and who handles replies."],
];

const communicationSections = {
  "email-marketing": {
    label: "Email",
    deliverables: emailDeliverables,
    readiness: "Start with a reason to email and a list of people who asked to hear from you.",
    ready: "Send a newsletter for regular updates, a welcome sequence after signup or a follow-up when your platform can track the right trigger.",
    prepare: "If you’re starting from scratch or you’re unsure what contacts agreed to, clarify the signup offer and collect permission before sending.",
    steps: emailSteps,
    measures: emailMeasures,
    exampleTitle: "Example: Answer a question in the next send",
    example: "If readers click through to a workshop but reply asking what beginners need to bring, the next email can answer that question and link to the booking page.",
    preparation: emailPreparation,
  },
  "whatsapp-marketing": {
    label: "WhatsApp",
    deliverables: [
      { Icon: ListFilter, output: "An audience and offer brief for each send." },
      { Icon: Mail, output: "A message draft and template ready for review where required." },
      { Icon: MessageCircle, output: "A plan for handling replies and opt-outs." },
      { Icon: UserPlus, output: "A signup route that explains what customers will receive." },
      { Icon: CalendarDays, output: "A schedule for approved messages and audiences." },
      { Icon: ChartNoAxesCombined, output: "A summary of campaign responses and the next change to test." },
    ],
    readiness: "Start with one useful update and a group that opted in to hear from you on WhatsApp.",
    ready: "Send a launch, availability update or offer to the people it applies to. Make sure someone is available to handle replies.",
    prepare: "If you’re unsure what existing contacts agreed to, set up a clear WhatsApp signup before sending a campaign.",
    steps: [
      ["Confirm the audience", "Check how customers opted in and which segment should receive the update."],
      ["Draft the message", "Write one clear offer and next step, then prepare the template for approval where required."],
      ["Test and schedule", "Check links, replies and the opt-out route before the approved send."],
      ["Review the response", "Use replies, redemptions and opt-outs to plan the next campaign."],
    ],
    measures: [
      ["Replies", "Review the questions and conversations the message started."],
      ["Redemptions or orders", "Count actions your team can connect to the campaign."],
      ["Opt-outs", "Check whether the topic or send frequency matches what customers signed up for."],
    ],
    exampleTitle: "Example: Make the offer easier to use",
    example: "If people reply asking which branch accepts an offer, name the participating branches in the next send and explain how to redeem it.",
    preparation: [
      ["Opt-in history", "Tell us how customers signed up for WhatsApp updates."],
      ["Offer and timing", "Share what you want to announce, where it applies and when it ends."],
      ["Replies and opt-outs", "Name who responds and who records requests to stop receiving updates."],
    ],
  },
  "whatsapp-automation": {
    label: "WhatsApp",
    deliverables: [
      { Icon: MessageCircle, output: "A map of common questions, replies and handover points." },
      { Icon: Workflow, output: "A working workflow with the agreed connections where supported." },
      { Icon: ChartNoAxesCombined, output: "Test results and guidance for updating replies and rules." },
      { Icon: ListFilter, output: "A short set of questions that collects the details staff need." },
      { Icon: CalendarDays, output: "Reminder rules based on the booking events your tools provide." },
      { Icon: UserPlus, output: "A clear route to a team member, with an after-hours fallback." },
    ],
    readiness: "Start with a conversation your team handles often and can describe step by step.",
    ready: "Start with repeatable questions, booking reminders or collecting a few details before passing an enquiry to your team.",
    prepare: "Keep sensitive or unusual requests with staff. Give people a way to ask for a person and explain what happens outside business hours.",
    steps: [
      ["Map the conversation", "Agree which questions to answer and when a person should step in."],
      ["Build replies and routing", "Set up questions, fallback replies and agreed integrations where supported."],
      ["Test common and unexpected replies", "Check that customers can get help and that the right person receives the enquiry."],
      ["Launch and hand over", "Show your team how to update replies and review where customers get stuck."],
    ],
    measures: [
      ["Enquiry details", "Check that the team receives the information it needs to respond."],
      ["Team handovers", "Test what happens when someone asks for a person or messages after hours."],
      ["Fallbacks", "Check how the workflow handles unclear replies or a failed integration."],
    ],
    exampleTitle: "Example: Route a service enquiry",
    example: "A Bengaluru repair business could ask what needs fixing and for the customer’s PIN code, then pass those details to the service team. If the reply is unclear, the workflow can ask once for clarification or offer human help.",
    preparation: [
      ["Common questions", "Share a few anonymised examples and the information staff need to respond."],
      ["Handover and hours", "Tell us who handles each request and what customers should expect after hours."],
      ["Existing systems", "List your WhatsApp setup and any CRM, booking tool or inbox you want to connect."],
    ],
  },
};

export function CommunicationSections({ slug }: { slug: keyof typeof communicationSections }) {
  const [included] = customerCommunicationGuides[slug].sections;
  const { label, deliverables, readiness, ready, prepare, steps, measures, exampleTitle, example, preparation } = communicationSections[slug];
  const isAutomation = slug === "whatsapp-automation";
  const serviceName = isAutomation ? "WhatsApp automation" : label === "Email" ? "email marketing" : "WhatsApp marketing";
  const deliverablesId = `${slug}-deliverables`;
  const readinessId = `${slug}-readiness`;
  const processId = `${slug}-process`;
  const measurementId = `${slug}-measurement`;
  const prepId = `${slug}-preflight`;
  return <>
    <section className="section service-deliverables" id={deliverablesId} aria-labelledby={`${deliverablesId}-title`}>
      <div className="shell">
        <div className="service-heading">
          <p className="kicker">{isAutomation ? "WhatsApp Workflows" : `${label} Campaigns`}</p>
          <h2 id={`${deliverablesId}-title`}>What’s included in <em>{serviceName}?</em></h2>
          <p className="copy">{included.copy}</p>
        </div>
        <ul className="service-deliverables-list" role="list">
          {included.topics.map(([title, copy], index) => {
            const { Icon, output } = deliverables[index];
            return <li className="service-deliverable" key={title}>
              <div className="service-deliverable-heading">
                <span className="service-deliverable-icon"><Icon size={22} stroke="var(--burgundy)" aria-hidden="true" /></span>
                <h3>{title}</h3>
              </div>
              <p className="copy">{copy}</p>
              <div className="service-deliverable-output"><p>What you get</p><p>{output}</p></div>
            </li>;
          })}
        </ul>
      </div>
    </section>
    <section className="section service-readiness" id={readinessId} aria-labelledby={`${readinessId}-title`}>
      <div className="shell">
        <div className="service-heading">
          <h2 id={`${readinessId}-title`}>When does <em>{serviceName}</em> make sense?</h2>
          <p className="copy">{readiness}</p>
        </div>
        <div className="service-readiness-grid">
          <div className="service-readiness-panel">
            <h3>{isAutomation ? "Automate repeatable steps" : "Start with a campaign"}</h3>
            <p className="copy mt-3">{ready}</p>
          </div>
          <div className="service-readiness-panel">
            <h3>{isAutomation ? "Keep a person available" : "Set up signup first"}</h3>
            <p className="copy mt-3">{prepare}</p>
          </div>
        </div>
      </div>
    </section>
    <section className="section service-process-timeline" id={processId} aria-labelledby={`${processId}-title`}>
      <div className="shell">
        <p className="kicker">How We Work</p>
        <h2 className="section-title" id={`${processId}-title`}>{isAutomation ? <>How we build <em>your WhatsApp workflow</em></> : <>How we plan and send <em>your {label === "Email" ? "email" : label} campaigns</em></>}</h2>
        <ol className="service-process-timeline-list" role="list">
          {steps.map(([title, copy], index) => <li key={title}>
            <span className="service-process-timeline-number" aria-hidden="true">0{index + 1}</span>
            <div><h3>{title}</h3><p className="copy">{copy}</p></div>
          </li>)}
        </ol>
      </div>
    </section>
    <section className="section seo-pricing service-review-panels" id={measurementId} aria-labelledby={`${measurementId}-title`}>
      <div className="shell">
        <div className="service-heading"><h2 id={`${measurementId}-title`}>{isAutomation ? <>What we test <em>before launch</em></> : <>What we track and <em>what we send next</em></>}</h2></div>
        <div className="seo-pricing-grid">
          <div className="seo-pricing-price">
            <h3>What we review</h3>
            <dl>{measures.map(([title, copy]) => <div key={title}><dt>{title}</dt><dd>{copy}</dd></div>)}</dl>
          </div>
          <div className="seo-pricing-scope">
            <h3>{exampleTitle}</h3>
            <p className="copy mt-4">{example}</p>
          </div>
        </div>
      </div>
    </section>
    <section className="section service-readiness service-preparation" id={prepId} aria-labelledby={`${prepId}-title`}>
      <div className="shell service-split">
        <h2 id={`${prepId}-title`}>What to share before <em>{isAutomation ? "we map your workflow" : "your first send"}</em></h2>
        <dl>{preparation.map(([title, copy]) => <div key={title}><dt>{title}</dt><dd className="copy">{copy}</dd></div>)}</dl>
      </div>
    </section>
  </>;
}
