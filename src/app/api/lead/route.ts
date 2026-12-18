import { businessWhatsAppUrl } from "@/lib/business";
import { siteConfig } from "@/lib/siteConfig";
import { z } from "zod";
import { services } from "@/data/services";
import { quotePlanOptions } from "@/data/packages";
import { createHash, randomUUID } from "node:crypto";
import { after, type NextRequest } from "next/server";
import { createMetaLead, hasMarketingConsent, sendMetaLead } from "@/lib/meta-conversions";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(100),
  email: z.string().trim().max(254).email("Enter a valid email address."),
  phone: z.string().trim().min(1, "Enter your phone number.").max(30).refine(
    (phone) => /^[+()\d .-]+$/.test(phone) && /^\d{7,15}$/.test(phone.replace(/\D/g, "")),
    "Enter a valid phone number.",
  ).prefault(""),
  company: z.string().trim().max(120).default(""),
  service: z.string().refine((value) => value === "not-sure" || services.some(({ slug }) => slug === value), "Choose a service."),
  plan: z.string().refine(value => !value || quotePlanOptions.includes(value), "Choose an available plan.").default(""),
  details: z.string().trim().min(20, "Enter at least 20 characters.").max(3000),
  auditUrl: z.string().trim().max(300).refine(
    value => !value || URL.canParse(value) && ["http:", "https:"].includes(new URL(value).protocol),
    "Enter a valid website URL or leave it blank.",
  ).default(""),
  intent: z.enum(["consultation", "audit", "quote"]),
  website: z.literal("").optional(),
  submissionId: z.uuid().optional(),
  marketingConsent: z.boolean().default(false),
  eventSourcePath: z.string().max(500).regex(/^\/(?!\/)[^?#\\]*$/).optional(),
});

type Lead = z.infer<typeof schema>;
const limit = 5;
const windowMs = 10 * 60_000;
let resetsAt = 0;
const attempts = new Map<string, number>();
const acceptedSubmissions = new Map<string, Promise<boolean>>();

async function readBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) throw new Error("Missing request body");
  const decoder = new TextDecoder();
  let bytes = 0;
  let json = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return JSON.parse(json + decoder.decode()) as unknown;
      bytes += value.byteLength;
      if (bytes > 32_768) {
        await reader.cancel();
        throw new Error("Request body too large");
      }
      json += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: NextRequest) {
  if (request.headers.get("sec-fetch-site") === "cross-site" ||
      request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return Response.json({ message: "Submit your enquiry using the contact form." }, { status: 400 });
  }
  const now = Date.now();
  if (now >= resetsAt) {
    attempts.clear();
    acceptedSubmissions.clear();
    resetsAt = now + windowMs;
  }
  // The deployment proxy must overwrite X-Forwarded-For.
  const ip = request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() || "unknown";
  const count = attempts.get(ip) ?? 0;
  if (count >= limit || (!attempts.has(ip) && attempts.size >= 10_000)) {
    return Response.json({ message: "Too many attempts. Wait a few minutes and try again." }, {
      status: 429, headers: { "Retry-After": String(Math.ceil((resetsAt - now) / 1000)) },
    });
  }
  attempts.set(ip, count + 1);

  let input: unknown;
  try {
    input = await readBody(request);
  } catch {
    return Response.json({ message: "The enquiry could not be read. Please try again." }, { status: 400 });
  }
  const result = schema.safeParse(input);
  if (!result.success) {
    const { fieldErrors: errors } = z.flattenError(result.error);
    return Response.json(errors.website || errors.intent || !Object.keys(errors).length
      ? { message: "Your enquiry could not be submitted. Please try again." }
      : { message: "Check the highlighted fields and try again.", errors }, { status: 400 });
  }

  const { name, email, phone, company, service, plan, details, auditUrl, intent, submissionId, marketingConsent, eventSourcePath } = result.data;
  const subject = { consultation: "Consultation", audit: "Free marketing audit", quote: "Custom quote" }[intent];
  const serviceTitle = services.find(item => item.slug === service)?.title ?? "Help me choose";
  const message = [
    subject + " enquiry for Ortix Digital",
    "",
    "Name: " + name,
    "Email: " + email,
    "Phone: " + phone,
    ...(company ? ["Company: " + company] : []),
    "Service: " + serviceTitle,
    ...(intent === "quote" && plan ? ["Plan: " + plan] : []),
    ...((intent === "audit" || intent === "quote") && auditUrl ? ["Website: " + auditUrl] : []),
    "",
    "Project details: " + details,
  ].join("\n");

  // Bind a retry's ID to its exact enquiry payload. No contact details are exposed in the ID.
  const eventId = createHash("sha256").update(submissionId ?? randomUUID()).update("\0").update(message).digest("hex");
  const consented = hasMarketingConsent(request, marketingConsent);
  let acceptance = acceptedSubmissions.get(eventId);
  if (!acceptance) {
    if (acceptedSubmissions.size >= 10_000) {
      return Response.json({ message: "Too many attempts. Wait a few minutes and try again." }, { status: 429 });
    }
    acceptance = (async () => {
      await sendLead(subject, message, result.data, eventId);
      if (consented) {
        try {
          // Prepare matching data only after the enquiry provider has accepted the message.
          const event = createMetaLead(request, eventId, { email, phone, eventSourcePath });
          if (event) after(() => sendMetaLead(event));
        } catch {
          console.warn("[Meta CAPI] Could not schedule the Lead event.");
        }
      }
      return consented;
    })();
    acceptedSubmissions.set(eventId, acceptance);
  }
  let acceptedConsent: boolean;
  try {
    acceptedConsent = await acceptance;
  } catch {
    if (acceptedSubmissions.get(eventId) === acceptance) acceptedSubmissions.delete(eventId);
    return Response.json({ message: "We couldn't send your enquiry. Your details are still here. Try again or email us directly." }, { status: 503 });
  }
  const url = new URL(businessWhatsAppUrl);
  url.searchParams.set("text", message);
  return Response.json({ whatsAppUrl: url.href, service, eventId, marketingConsent: consented && acceptedConsent }, { headers: { "Cache-Control": "no-store" } });
}

async function sendLead(subject: string, text: string, lead: Lead, eventId: string) {
  // TODO_REPLACE: configure email provider key
  const { LEAD_EMAIL_PROVIDER_URL, LEAD_EMAIL_PROVIDER_KEY, LEAD_EMAIL_FROM } = process.env;
  if (!LEAD_EMAIL_PROVIDER_URL || !LEAD_EMAIL_PROVIDER_KEY || !LEAD_EMAIL_FROM) throw new Error("Lead email is unconfigured");
  const endpoint = new URL(LEAD_EMAIL_PROVIDER_URL);
  if (endpoint.protocol !== "https:") throw new Error("Lead email provider requires HTTPS");
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { Authorization: `Bearer ${LEAD_EMAIL_PROVIDER_KEY}`, "Content-Type": "application/json", "Idempotency-Key": `ortix-lead/${eventId}` },
    body: JSON.stringify({ from: LEAD_EMAIL_FROM, to: [siteConfig.email], reply_to: lead.email, subject, text }),
    redirect: "error",
    signal: AbortSignal.timeout(8_000),
  });
  if (!response.ok) throw new Error("Lead email rejected");
}
