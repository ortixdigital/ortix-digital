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
  gtag?: (command: "event", name: string, params: Parameters) => void;
  fbq?: Pixel;
  _fbq?: Pixel;
};

let started = false;

export function startTracking() {
  if (started) return;
  started = true;
  const tracking = window as TrackingWindow;
  const dataLayer = tracking.dataLayer ??= [];
  dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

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

function track(event: string, params: Parameters) {
  if (!started) return;
  const { gtag, dataLayer } = window as TrackingWindow;
  try {
    if (gtag && event === "generate_lead") gtag("event", event, params);
    else dataLayer?.push({ event, ...params });
  } catch {
    // Tracking failures must not affect navigation or form submissions.
  }
}

export function trackLead(service: string, formLocation: string) {
  if (!started) return;
  track("generate_lead", { service, form_location: formLocation });
  try {
    (window as TrackingWindow).fbq?.("track", "Lead");
  } catch {
    // A successful enquiry remains successful if Pixel fails.
  }
}

export function trackLinkClick(event: MouseEvent) {
  if (event.type === "auxclick" && event.button !== 1) return;
  if (!(event.target instanceof Element)) return;
  const target = event.target.closest<HTMLElement>("a[href], button[data-cta]");
  if (!target) return;
  const page_path = window.location.pathname;
  if (target instanceof HTMLAnchorElement) {
    const url = new URL(target.href);
    if (url.protocol === "tel:") track("phone_click", { page_path });
    if (url.protocol === "mailto:") track("email_click", { page_path });
    if (url.hostname === "wa.me" || url.hostname === "api.whatsapp.com" || url.protocol === "whatsapp:") {
      track("whatsapp_click", { page_path });
    }
  }
  const cta = target.dataset.cta;
  if (cta) track("cta_click", { page_path, cta, ...(target.dataset.ctaLocation && { cta_location: target.dataset.ctaLocation }) });
}
