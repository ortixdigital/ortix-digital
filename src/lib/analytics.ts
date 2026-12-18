import { getTrackingChoice } from "./tracking-consent";

type Parameters = Record<string, string>;
type Pixel = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  loaded: boolean;
  version: string;
  push?: Pixel;
};

type TrackingWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  fbq?: Pixel;
  _fbq?: Pixel;
};

let started = false;
const trackedLeads = new Set<string>();

export const googleTagIds = [
  process.env.NEXT_PUBLIC_GA_ID?.trim(),
  process.env.NEXT_PUBLIC_GADS_ID?.trim(),
].filter((id): id is string => Boolean(id && /^(G-[A-Z0-9]+|AW-\d+)$/.test(id)));

export function startTracking() {
  if (started) {
    try {
      (window as TrackingWindow).fbq?.("consent", "grant");
    } catch {
      // The user can continue using the site if Pixel is unavailable.
    }
    return;
  }
  started = true;
  const tracking = window as TrackingWindow;
  const dataLayer = tracking.dataLayer ??= [];
  dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  if (googleTagIds.length) {
    // Keep the arguments object used by the Google tag queue.
    // eslint-disable-next-line prefer-rest-params
    tracking.gtag ??= function () { dataLayer.push(arguments); };
    tracking.gtag("js", new Date());
    for (const id of new Set(googleTagIds)) tracking.gtag("config", id);
  }

  if (!tracking.fbq) {
    const pixel: Pixel = Object.assign(
      (...args: unknown[]) => {
        if (pixel.callMethod) pixel.callMethod(...args);
        else pixel.queue.push(args);
      },
      { queue: [], loaded: true, version: "2.0" },
    );
    pixel.push = pixel;
    tracking.fbq = tracking._fbq = pixel;
    pixel("init", "1926140735024385");
    pixel("track", "PageView");
  }
}

export function revokeMetaConsent() {
  if (!started) return;
  try {
    (window as TrackingWindow).fbq?.("consent", "revoke");
  } catch {
    // The website's own tracking functions also check the current preference.
  }
}

function track(event: string, params: Parameters) {
  if (!started || getTrackingChoice() !== "accept") return;
  const { gtag, dataLayer } = window as TrackingWindow;
  try {
    if (gtag) gtag("event", event, params);
    else dataLayer?.push({ event, ...params });
  } catch {
    // Tracking failures must not affect navigation or form submissions.
  }
}

export function trackLead(service: string, formLocation: string, eventId: string, marketingConsent: boolean) {
  if (!started || getTrackingChoice() !== "accept" || trackedLeads.has(eventId)) return;
  const key = `ortix-lead:${eventId}`;
  try {
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
  } catch {
    // Memory guard still prevents repeat dispatches in this tab.
  }
  trackedLeads.add(eventId);
  const params = { service, form_location: formLocation, location: formLocation, page_path: window.location.pathname };
  track("generate_lead", params);
  track("form_submit", params);
  try {
    if (marketingConsent) (window as TrackingWindow).fbq?.("track", "Lead", {}, { eventID: eventId });
  } catch {
    // A successful enquiry remains successful if Pixel fails.
  }
}

export function trackLinkClick(event: MouseEvent) {
  if (event.type === "auxclick" && event.button !== 1) return;
  if (!(event.target instanceof Element)) return;
  const target = event.target.closest<HTMLElement>("a[href], button[data-cta], button[data-whatsapp-handoff]");
  if (!target) return;
  const page_path = window.location.pathname;
  const location = target.dataset.ctaLocation ?? target.closest("header, footer, main")?.tagName.toLowerCase() ?? "page";
  const params = { page_path, location };
  if (target instanceof HTMLAnchorElement) {
    const url = new URL(target.href);
    if (url.protocol === "tel:") track("phone_click", params);
    if (url.protocol === "mailto:") track("email_click", params);
    if (url.hostname === "wa.me" || url.hostname === "api.whatsapp.com" || url.protocol === "whatsapp:") {
      track("whatsapp_click", params);
    }
  }
  if (target.hasAttribute("data-whatsapp-handoff")) track("whatsapp_click", params);
  const cta = target.dataset.cta;
  if (cta) track("cta_click", { ...params, cta, cta_location: location });
}
