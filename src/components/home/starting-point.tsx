"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { auditContactPath, servicePath } from "@/data/route-slugs";
import type { ServiceId } from "@/lib/siteConfig";
import "./starting-point.css";

const choices = [
  {
    id: "visibility",
    label: "Customers can’t find us",
    title: "Help customers find you when they search",
    description: "Start with SEO if your priority services are hard to find. Consider Google Ads if you have a clear offer and want to test demand with a paid campaign.",
    services: [["seo", "Explore SEO Services"], ["google-ads", "Explore Google Ads"]],
  },
  {
    id: "website",
    label: "Our website isn’t generating enquiries",
    title: "Make it easier for visitors to enquire",
    description: "Review your mobile service pages, calls to action and contact form. Fix the points where a visitor gets stuck before spending more on traffic.",
    services: [["website-development", "Explore Website Design & Development"]],
  },
  {
    id: "follow-up",
    label: "We’re losing track of leads",
    title: "Give every enquiry an owner and a next step",
    description: "Use WhatsApp automation to collect the first details. A custom CRM can help your team see who owns an enquiry and when to follow up.",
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
          <h2 id="starting-point-title">Find Your Starting Point</h2>
          <p>Choose the problem you want to solve. We’ll show you which services could help and where to begin.</p>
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
            <motion.div key={choice.id}
              className="starting-point-recommendation-content"
              initial={hasSelected ? { opacity: 0.65, y: 4 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <h3>{choice.title}</h3>
              <p>{choice.description}</p>
              <ul>{choice.services.map(([id, label]) => <li key={id}><Link href={servicePath(id)}>{label}</Link></li>)}</ul>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  </section>;
}
