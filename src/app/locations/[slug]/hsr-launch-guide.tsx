import { ChevronDown } from "lucide-react";
import "./hsr-launch-guide.css";

const stages = [
  ["Preparing to launch", "Show one use case and invite people to join a pilot. Ask each sign-up what they want to solve first."],
  ["Looking for first customers", "Try a live demo and a self-guided trial with similar audiences. Compare the cost of each new paying account."],
  ["Growing an existing product", "Compare repeat sales by acquisition channel before increasing spend. Check which customers stay after the introductory offer ends."],
] as const;

export function HsrLaunchGuide() {
  return <aside className="hsr-guide" aria-labelledby="hsr-guide-title">
    <p id="hsr-guide-title">What stage are you at?</p>
    {stages.map(([stage, advice], index) => (
      <details key={stage} name="launch-stage" open={index === 0}>
        <summary>{stage}<ChevronDown size={19} aria-hidden="true" /></summary>
        <div><p>{advice}</p></div>
      </details>
    ))}
  </aside>;
}
