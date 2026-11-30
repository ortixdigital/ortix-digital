"use client";

import { useState } from "react";

export function CopyChecklist({ text }: { text: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return <div className="blog-checklist-copy">
    <button type="button" className="button" onClick={copy}>Copy checklist</button>
    <p role="status">{status === "copied" ? "Checklist copied. Paste it into your spreadsheet." : status === "manual" ? "Select the checklist below and copy it into your spreadsheet." : ""}</p>
    {status === "manual" && <textarea readOnly aria-label="Checklist for manual copying" rows={6} value={text} onFocus={event => event.currentTarget.select()} />}
  </div>;
}
