"use client";

import { Fragment, useId, useState } from "react";
import { ArrowRight, ChartNoAxesCombined, Compass, MessageSquareText } from "lucide-react";

const principles = [
  { title: "Agree on the scope", Icon: Compass, copy: "Before work starts, we agree what needs to change, what we’ll deliver, and where we need your input." },
  { title: "Explain the decisions", Icon: MessageSquareText, copy: "We explain why we recommend a change, whether it’s rewriting a service page or testing an ad in a smaller area first." },
  { title: "Review progress together", Icon: ChartNoAxesCombined, copy: "We show what changed, what the available data tells us, and what we recommend doing next. Your feedback helps us judge which enquiries are a good fit." },
] as const;

export function WorkPrinciples() {
  const id = useId();
  const [active, setActive] = useState(0);

  return <div className="about-principles" data-active={active}>
    {principles.map(({ title, Icon, copy }, index) => {
      const triggerId = `${id}-trigger-${index}`;
      const panelId = `${id}-panel-${index}`;

      return <Fragment key={title}>
        <h3 className="about-principle-heading">
          <button id={triggerId} type="button" aria-expanded={index === active} aria-controls={panelId} onClick={() => setActive(index)}>
            <span aria-hidden="true">0{index + 1}</span>
            {title}
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </h3>
        <div className="about-principle-panel" id={panelId} role="region" aria-labelledby={triggerId} hidden={index !== active}>
          <div className="about-principle-content">
            <div className="about-principle-art"><Icon aria-hidden="true" /></div>
            <p className="copy">{copy}</p>
          </div>
        </div>
      </Fragment>;
    })}
  </div>;
}
