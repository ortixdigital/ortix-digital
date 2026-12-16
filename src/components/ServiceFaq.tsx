import { ChevronDown } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import "./service-faq.css";

type Props = {
  id: string;
  heading: ReactNode;
  questions: readonly (readonly [string, string])[];
  pricingLabel?: string;
};

export function ServiceFaq({ id, heading, questions, pricingLabel }: Props) {
  return <section className="section paper service-faq-editorial" id={id} aria-labelledby={`${id}-title`}>
    <div className="shell service-split">
      <h2 id={`${id}-title`}>{heading}</h2>
      <div className="faq-list">
        {questions.map(([question, answer], index) => <details key={question} name={id}>
          <summary><h3>{question}<ChevronDown size={18} aria-hidden="true" /></h3></summary>
          <p className="copy">{answer}</p>
          {pricingLabel && index === 0 && <Link className="seo-faq-pricing" href="/pricing/">{pricingLabel}</Link>}
        </details>)}
      </div>
    </div>
  </section>;
}
