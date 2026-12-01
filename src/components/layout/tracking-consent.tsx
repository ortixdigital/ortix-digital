"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import Script from "next/script";
import { googleTagIds, startTracking, trackLinkClick } from "@/lib/analytics";
import "./tracking-consent.css";

const key = "ortix-tracking-consent";
const changeEvent = "ortix-tracking-consent-change";
type Choice = "accept" | "reject";
let sessionChoice: Choice | undefined;

function getChoice() {
  try {
    const saved = localStorage.getItem(key);
    return sessionChoice ?? (saved === "accept" || saved === "reject" ? saved : null);
  } catch {
    return sessionChoice ?? null;
  }
}

function subscribe(notify: () => void) {
  window.addEventListener(changeEvent, notify);
  return () => window.removeEventListener(changeEvent, notify);
}

function choose(choice: Choice) {
  sessionChoice = choice;
  try {
    localStorage.setItem(key, choice);
  } catch {
    // Keep the choice in memory when browser storage is unavailable.
  }
  window.dispatchEvent(new Event(changeEvent));
}

export function TrackingConsent() {
  const choice = useSyncExternalStore(subscribe, getChoice, () => undefined);

  useLayoutEffect(() => {
    if (choice !== "accept") return;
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
  </>;
  if (choice !== null) return null;
  return <aside className="tracking-consent" aria-label="Analytics preferences">
    <p>Allow Google analytics tags and Meta Pixel to measure visits and enquiries? <Link className="underline" href="/privacy-policy/">Privacy Policy</Link></p>
    <div className="tracking-consent-actions">
      <button type="button" className="button" onClick={() => choose("accept")}>Accept</button>
      <button type="button" className="button outline" onClick={() => choose("reject")}>Reject</button>
    </div>
  </aside>;
}
