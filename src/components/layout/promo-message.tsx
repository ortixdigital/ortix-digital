"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";

type Promo = { text: string; ctaLabel: string; ctaHref: string; termsHref: string };

export function PromoMessage({ promo, start, end }: { promo: Promo; start: number; end: number }) {
  const key = `ortix-promo-dismissed:${start}:${end}`;
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    function update() {
      const now = Date.now();
      let hidden = false;
      try {
        hidden = localStorage.getItem(key) === "yes";
      } catch {}
      setVisible(!hidden && now >= start && now < end);
      if (!hidden && now < end) timer = setTimeout(update, Math.min((now < start ? start : end) - now, 2_147_483_647));
    }
    timer = setTimeout(update, 0);
    return () => clearTimeout(timer);
  }, [start, end, key]);

  function dismiss() {
    setDismissed(true);
    try {
      localStorage.setItem(key, "yes");
    } catch {}
  }

  return <div className="holiday-promo-slot">
    {visible && !dismissed && <>
      <div className="holiday-offer-window"><span className="holiday-offer-message">{promo.text}</span></div>
      <Link className="holiday-offer-link" href={promo.ctaHref}>{promo.ctaLabel}</Link>
      <Link className="holiday-offer-link" href={promo.termsHref}>Offer terms</Link>
      <button className="holiday-promo-dismiss" type="button" onClick={dismiss} aria-label="Dismiss offer"><X size={16} aria-hidden="true" /></button>
    </>}
  </div>;
}
