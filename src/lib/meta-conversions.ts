import "server-only";
import { createHash } from "node:crypto";
import { isIP } from "node:net";
import type { NextRequest } from "next/server";
import { siteConfig } from "./siteConfig";
import { consentKey, consentVersion } from "./tracking-consent";
import { trackingEnabled } from "./seo";

const graphVersion = "v25.0";
const expectedPixelId = "1926140735024385";

function sha256(value: string) {
  return createHash("sha256").update(value, "utf8").digest("hex");
}

function normalizedPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  if (value.trim().startsWith("+") && /^[1-9]\d{6,14}$/.test(digits)) return digits;
  // The website serves India. Only infer the country code for Indian mobile numbers.
  if (/^[6-9]\d{9}$/.test(digits)) return "91" + digits;
  if (/^91[6-9]\d{9}$/.test(digits)) return digits;
  return undefined;
}

export function hasMarketingConsent(request: NextRequest, accepted: boolean) {
  return trackingEnabled && accepted && request.cookies.get(consentKey)?.value === consentVersion;
}

function matchingCookie(request: NextRequest, key: "_fbp" | "_fbc") {
  const value = request.cookies.get(key)?.value;
  return value && /^fb\.\d+\.\d{10,16}\.[A-Za-z0-9_-]{1,500}$/.test(value) ? value : undefined;
}

type LeadEvent = {
  event_name: "Lead";
  event_time: number;
  event_id: string;
  action_source: "website";
  event_source_url: string;
  user_data: {
    em: string[];
    ph?: string[];
    client_ip_address?: string;
    client_user_agent: string;
    fbp?: string;
    fbc?: string;
  };
};

export function createMetaLead(request: NextRequest, eventId: string, lead: { email: string; phone: string; eventSourcePath?: string }): LeadEvent | undefined {
  const userAgent = request.headers.get("user-agent");
  // Meta requires a browser user agent for website events.
  if (!userAgent || userAgent.length > 1024) return undefined;
  const referrer = request.headers.get("referer");
  const source = referrer && URL.canParse(referrer) ? new URL(referrer) : undefined;
  const pathname = source?.origin === siteConfig.url ? source.pathname : lead.eventSourcePath;
  if (!pathname) return undefined;
  const sourceUrl = new URL(siteConfig.url);
  sourceUrl.pathname = pathname;
  // Vercel supplies the client IP through its trusted proxy.
  const forwarded = request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim();
  const ipAddress = forwarded && isIP(forwarded) ? forwarded : undefined;
  const phone = normalizedPhone(lead.phone);
  return {
    event_name: "Lead",
    event_time: Math.floor(Date.now() / 1000),
    event_id: eventId,
    action_source: "website",
    event_source_url: sourceUrl.href,
    user_data: {
      em: [sha256(lead.email.trim().toLowerCase())],
      ph: phone ? [sha256(phone)] : undefined,
      client_ip_address: ipAddress,
      client_user_agent: userAgent,
      fbp: matchingCookie(request, "_fbp"),
      fbc: matchingCookie(request, "_fbc"),
    },
  };
}

export async function sendMetaLead(event: LeadEvent) {
  const pixelId = process.env.META_PIXEL_ID?.trim();
  const token = process.env.META_CAPI_ACCESS_TOKEN?.trim();
  const testEventCode = process.env.META_CAPI_TEST_EVENT_CODE?.trim();
  if (pixelId !== expectedPixelId || !token) {
    console.warn("[Meta CAPI] Missing or mismatched server configuration.");
    return;
  }
  try {
    const response = await fetch(`https://graph.facebook.com/${graphVersion}/${pixelId}/events`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        data: [event],
        ...(testEventCode ? { test_event_code: testEventCode } : {}),
      }),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) {
      console.warn("[Meta CAPI] Event rejected. HTTP status:", response.status);
      await response.body?.cancel();
      return;
    }
    const result: { events_received?: number } = await response.json();
    if (result.events_received !== 1) console.warn("[Meta CAPI] Event receipt could not be confirmed.");
    else if (testEventCode) console.info("[Meta CAPI] Test Lead accepted.", event.event_id);
  } catch {
    console.warn("[Meta CAPI] Event request failed or timed out.");
  }
}
