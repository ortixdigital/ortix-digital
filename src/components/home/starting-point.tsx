"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { auditContactPath, servicePath } from "@/data/route-slugs";
import type { ServiceId } from "@/lib/siteConfig";
import "./starting-point.css";

const choices = [
  {
    id: "visibility",
    label: "Too few people know about us",
    title: "Find out where customers discover businesses like yours",
    description: "Check whether customers already search for what you offer. SEO or Google Ads can help capture existing demand. Social media can help introduce your business to new audiences.",
    services: [["seo", "Explore SEO Services"], ["google-ads", "Explore Google Ads"], ["social-media-marketing", "Explore Social Media Marketing"]],
  },
  {
    id: "website",
    label: "People visit our website but rarely enquire",
    title: "Make it easier for visitors to enquire",
    description: "Start with the mobile experience. Check whether visitors can understand your offer and easily call, message or submit a form.",
    services: [["website-development", "Explore Website Design & Development"]],
  },
  {
    id: "follow-up",
    label: "Enquiries come in, but follow-up slips",
    title: "Give every enquiry an owner and a next step",
    description: "Use WhatsApp automation to collect the first details and a CRM to assign each enquiry and track the next step.",
    services: [["whatsapp-automation", "Explore WhatsApp Automation"], ["custom-crm", "Explore Custom CRM"]],
  },
] as const satisfies readonly {
  id: string;
  label: string;
  title: string;
  description: string;
  services: readonly (readonly [ServiceId, string])[];
}[];

export function StartingPoint() {
  const [index, setIndex] = useState(0);
  const [hasSelected, setHasSelected] = useState(false);
  const choice = choices[index];

  return <section className="section" id="starting-point" aria-labelledby="starting-point-title">
    <div className="shell">
      <div className="starting-point">
        <div className="starting-point-intro">
          <p className="kicker">Find Your Starting Point</p>
          <h2 id="starting-point-title">What’s getting in the way of your next enquiry?</h2>
          <p>Choose the problem you’re seeing. We’ll suggest what to check first and which services can help.</p>
          <Link className="button starting-point-cta" data-cta="audit" href={auditContactPath}>Get a Free Marketing Audit</Link>
        </div>
        <div className="starting-point-body">
          <div className="starting-point-options" role="group" aria-label="What would you like to improve?">
            {choices.map(({ id, label }, optionIndex) => <button
              key={id}
              type="button"
              aria-pressed={optionIndex === index}
              aria-controls="starting-point-recommendation"
              onClick={() => {
                setHasSelected(true);
                setIndex(optionIndex);
              }}
            >
              {label}<ArrowRight size={17} aria-hidden="true" />
            </button>)}
          </div>
          <div className="starting-point-recommendation" id="starting-point-recommendation" aria-live="polite">
            <div key={choice.id}
              className="starting-point-recommendation-content"
              data-transition={hasSelected || undefined}
            >
              <h3>{choice.title}</h3>
              <p>{choice.description}</p>
              <ul>{choice.services.map(([id, label]) => (
                <li key={id}>
                  <Link href={servicePath(id)}>{label}<ArrowRight size={16} aria-hidden="true" /></Link>
                </li>
              ))}</ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>;
}
