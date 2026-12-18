"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import Script from "next/script";
import { googleTagIds, revokeMetaConsent, startTracking, trackLinkClick } from "@/lib/analytics";
import { consentChangeEvent, consentKey, getTrackingChoice, setTrackingChoice, syncTrackingCookie } from "@/lib/tracking-consent";
import "./tracking-consent.css";

function subscribe(notify: () => void) {
  const storageChanged = (event: StorageEvent) => {
    if (event.key === consentKey || event.key === null) notify();
  };
  window.addEventListener(consentChangeEvent, notify);
  window.addEventListener("storage", storageChanged);
  return () => {
    window.removeEventListener(consentChangeEvent, notify);
    window.removeEventListener("storage", storageChanged);
  };
}

export function TrackingConsent() {
  const choice = useSyncExternalStore(subscribe, getTrackingChoice, () => undefined);

  useLayoutEffect(() => {
    if (choice === undefined) return;
    syncTrackingCookie(choice);
    if (choice !== "accept") {
      revokeMetaConsent();
      return;
    }
    startTracking();
    document.addEventListener("click", trackLinkClick, true);
    document.addEventListener("auxclick", trackLinkClick, true);
    return () => {
      document.removeEventListener("click", trackLinkClick, true);
      document.removeEventListener("auxclick", trackLinkClick, true);
    };
  }, [choice]);

  if (choice === "accept") return <>
    {googleTagIds[0] && <Script src={`https://www.googletagmanager.com/gtag/js?id=${googleTagIds[0]}`} strategy="afterInteractive" />}
    <Script src="https://www.googletagmanager.com/gtm.js?id=GTM-T9BR5QXH" strategy="afterInteractive" />
    <Script src="https://connect.facebook.net/en_US/fbevents.js" strategy="afterInteractive" />
    <Script id="microsoft-clarity" strategy="afterInteractive">{`
      (function (w, d) {
        w.clarity = w.clarity || function () { (w.clarity.q = w.clarity.q || []).push(arguments); };
        w.clarity("consentv2", { analytics_Storage: "granted", ad_Storage: "denied" });
        var tag = d.createElement("script");
        tag.async = true;
        tag.src = "https://www.clarity.ms/tag/zrtowmf79q?ref=bwt";
        d.head.appendChild(tag);
      })(window, document);
    `}</Script>
  </>;
  if (choice !== null) return null;
  return <aside className="tracking-consent" aria-label="Analytics preferences">
    <strong><ShieldCheck size={22} aria-hidden="true" /> Your privacy choices</strong>
    <p>Allow Google analytics, Meta Pixel and Conversions API to measure visits and enquiries, including hashed email and phone for Meta matching, and Microsoft Clarity to understand site usage? <Link className="underline" href="/privacy-policy/">Privacy Policy</Link></p>
    <div className="tracking-consent-actions">
      <button type="button" className="button" onClick={() => setTrackingChoice("accept")}>Accept</button>
      <button type="button" className="button" onClick={() => setTrackingChoice("reject")}>Reject</button>
    </div>
  </aside>;
}
