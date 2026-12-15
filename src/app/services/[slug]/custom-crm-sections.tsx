import { BellRing, ClipboardCheck, Database, GitBranch, Plug, UserCheck } from "lucide-react";
import { customerCommunicationGuides } from "@/data/guides/customer-communications";

const [included] = customerCommunicationGuides["custom-crm"].sections;
const deliverables = [
  { Icon: GitBranch, output: "Pipeline stages, lead fields and access rules agreed with your team." },
  { Icon: Plug, output: "A tested route from the agreed sources into the CRM, where supported." },
  { Icon: BellRing, output: "Follow-up reminders and views for overdue tasks and enquiry sources." },
  { Icon: Database, output: "A field map and a sample import to check before moving live records." },
  { Icon: UserCheck, output: "Assignment rules that give each new enquiry an owner and a next action." },
  { Icon: ClipboardCheck, output: "A pilot workflow tested with the people who will use it." },
];

const steps = [
  ["Map the sales process", "Agree where leads arrive, who owns each stage and what should happen next."],
  ["Build the first workflow", "Set up the agreed fields, assignment rules and follow-up tasks for one team."],
  ["Test with a pilot team", "Run sample enquiries and a small test import, then fix what slows the team down."],
  ["Roll out and hand over", "Move the agreed records after approval and show staff how to use the CRM."],
];

const rolloutChecks = [
  ["Lead capture and ownership", "Check that a new enquiry appears once, reaches the right owner and has a next action."],
  ["Role permissions", "Verify what staff and managers can see and edit using test accounts."],
  ["Sample import", "Compare sample records with the source, including owners, dates and duplicates."],
];

const preparation = [
  ["Lead sources and tools", "List where enquiries arrive and where your team tracks them today."],
  ["Stages and ownership", "Share the main sales stages, who owns each handoff and where follow-ups get missed."],
  ["Sample fields and reports", "Share an anonymised sample or a list of the fields and reports your team needs."],
];

export function CustomCrmSections() {
  return <>
    <section className="section service-deliverables" id="custom-crm-deliverables" aria-labelledby="custom-crm-deliverables-title">
      <div className="shell">
        <div className="service-heading">
          <p className="kicker">Lead Management</p>
          <h2 id="custom-crm-deliverables-title">What’s included in <em>custom CRM development?</em></h2>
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
    <section className="section service-readiness" id="custom-crm-readiness" aria-labelledby="custom-crm-readiness-title">
      <div className="shell">
        <div className="service-heading">
          <h2 id="custom-crm-readiness-title">When does <em>a custom CRM</em> make sense?</h2>
          <p className="copy">Start with the point where a lead loses its owner or misses a follow-up.</p>
        </div>
        <div className="service-readiness-grid">
          <div className="service-readiness-panel">
            <h3>Build around a workflow you know</h3>
            <p className="copy mt-3">A custom CRM can help when your team repeatedly copies enquiries between tools or your current setup can’t handle the assignment rules and follow-up steps you need.</p>
          </div>
          <div className="service-readiness-panel">
            <h3>Start with one team</h3>
            <p className="copy mt-3">If your sales stages or ownership rules are still changing, agree those first. Pilot one enquiry route before migrating every list or connecting every tool.</p>
          </div>
        </div>
      </div>
    </section>
    <section className="section service-process-timeline" id="custom-crm-process" aria-labelledby="custom-crm-process-title">
      <div className="shell">
        <p className="kicker">How We Work</p>
        <h2 className="section-title" id="custom-crm-process-title">How we build and roll out <em>your custom CRM</em></h2>
        <ol className="service-process-timeline-list" role="list">
          {steps.map(([title, copy], index) => <li key={title}>
            <span className="service-process-timeline-number" aria-hidden="true">0{index + 1}</span>
            <div><h3>{title}</h3><p className="copy">{copy}</p></div>
          </li>)}
        </ol>
      </div>
    </section>
    <section className="section seo-pricing service-review-panels" id="custom-crm-rollout" aria-labelledby="custom-crm-rollout-title">
      <div className="shell">
        <div className="service-heading"><h2 id="custom-crm-rollout-title">What we test <em>before CRM rollout</em></h2></div>
        <div className="seo-pricing-grid">
          <div className="seo-pricing-price">
            <h3>What we verify</h3>
            <dl>{rolloutChecks.map(([title, copy]) => <div key={title}><dt>{title}</dt><dd>{copy}</dd></div>)}</dl>
          </div>
          <div className="seo-pricing-scope">
            <h3>Example: Test a website enquiry</h3>
            <p className="copy mt-4">A Bengaluru service business could submit a test enquiry, check that it reaches the right team member and verify that the follow-up appears in their task list.</p>
          </div>
        </div>
      </div>
    </section>
    <section className="section service-readiness service-preparation" id="custom-crm-preflight" aria-labelledby="custom-crm-preflight-title">
      <div className="shell service-split">
        <h2 id="custom-crm-preflight-title">What to share before <em>we scope your CRM</em></h2>
        <dl>{preparation.map(([title, copy]) => <div key={title}><dt>{title}</dt><dd className="copy">{copy}</dd></div>)}</dl>
      </div>
    </section>
  </>;
}
