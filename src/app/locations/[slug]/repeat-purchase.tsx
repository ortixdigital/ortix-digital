"use client";

import { useState } from "react";
import "./repeat-purchase.css";

export function RepeatPurchase() {
  const [buyers, setBuyers] = useState("100");
  const [returning, setReturning] = useState("24");
  const total = Number(buyers);
  const repeat = Number(returning);
  const error = !Number.isSafeInteger(total) || total < 1
    ? "Enter at least one first-time buyer."
    : !returning || !Number.isSafeInteger(repeat) || repeat < 0 || repeat > total
      ? "Returning buyers must be between 0 and the first group’s size."
      : "";

  return <aside className="repeat-purchase" aria-labelledby="repeat-title">
    <h2 id="repeat-title">Who came back?</h2>
    <p>Try the example or enter your own figures. Count each buyer once.</p>
    <div className="repeat-inputs">
      <label>First-time buyers
        <input type="number" inputMode="numeric" min="1" value={buyers} onChange={event => setBuyers(event.target.value)} />
      </label>
      <label>Of those, bought again within 30 days
        <input type="number" inputMode="numeric" min="0" max={total || undefined} value={returning} onChange={event => setReturning(event.target.value)} />
      </label>
    </div>
    <output aria-live="polite">{error || <>
      <strong>{(100 * repeat / total).toLocaleString("en-IN", { maximumFractionDigits: 1 })}%</strong>
      <span>30-day repeat purchase rate</span>
    </>}</output>
  </aside>;
}
