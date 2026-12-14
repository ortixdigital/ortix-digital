"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { trackLead } from "@/lib/analytics";
import { services } from "@/data/services";
import { quotePlanOptions } from "@/data/packages";
import type { ServiceId } from "@/lib/siteConfig";

const fields = [
  { name: "name", label: "Full Name", autoComplete: "name", required: true, maxLength: 100, minLength: 2 },
  { name: "email", label: "Email Address", type: "email", autoComplete: "email", required: true, maxLength: 254 },
  { name: "phone", label: "Phone Number", type: "tel", autoComplete: "tel", required: true, maxLength: 30 },
  { name: "company", label: "Company Name", autoComplete: "organization", maxLength: 120 },
] as const;
type EnquiryField = "name" | "email" | "phone" | "company" | "service" | "details" | "auditUrl" | "plan";
type EnquiryState = { message?: string; whatsAppUrl?: string; service?: string; errors?: Partial<Record<EnquiryField, string[]>> };
const failure = "We couldn't send your enquiry. Try again or email us directly.";

type EnquiryIntent = "consultation" | "audit" | "quote";
const submitLabels = {
  consultation: "Request a Free Consultation",
  audit: "Request My Free Marketing Audit",
  quote: "Request a Custom Quote",
} satisfies Record<EnquiryIntent, string>;

export function ContactForm({
  intent = "consultation",
  auditPopup = false,
  location = "contact_page",
  defaultService = "",
  preferredPlan = "",
  submitLabel,
}: { intent?: EnquiryIntent; auditPopup?: boolean; location?: string; defaultService?: ServiceId | ""; preferredPlan?: string; submitLabel?: string } = {}) {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const handoff = useRef<HTMLParagraphElement>(null);
  const alert = useRef<HTMLParagraphElement>(null);
  const sending = useRef(false);
  const [state, setState] = useState<EnquiryState>({});
  const [pending, setPending] = useState(false);
  const { whatsAppUrl } = state;

  useEffect(() => {
    if (state.whatsAppUrl) handoff.current?.focus();
    if (state.message) (form.current?.querySelector<HTMLElement>('[aria-invalid="true"]') ?? alert.current)?.focus();
  }, [state]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current || state.whatsAppUrl) return;
    const data = new FormData(event.currentTarget);
    sending.current = true;
    setPending(true);
    setState({});
    try {
      const response = await fetch("/api/lead/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(data), intent }),
      });
      const result: EnquiryState = await response.json();
      if (response.ok && result.whatsAppUrl && result.service) {
        setState(result);
        trackLead(result.service, location);
      } else {
        setState({ message: result.message ?? failure, errors: result.errors });
      }
    } catch {
      setState({ message: failure });
    } finally {
      sending.current = false;
      setPending(false);
    }
  }

  function control(name: EnquiryField) {
    return {
      name,
      "aria-invalid": Boolean(state.errors?.[name]),
      "aria-describedby": state.errors?.[name] ? id + name : undefined,
    };
  }

  function error(name: EnquiryField) {
    return state.errors?.[name] && <span className="form-error" id={id + name}>{state.errors[name]?.[0]}</span>;
  }

  return <form ref={form} className="contact-form" method="post" action="/api/lead/" onSubmit={submit} aria-busy={pending} data-clarity-mask="true">
    {whatsAppUrl ? <div className="form-wide">
      <p ref={handoff} tabIndex={-1} role="status" data-conversion="lead-submitted">Thanks. We received your enquiry.</p>
      <div className="actions mt-4">
        <button type="button" className="button outline gap-2" data-whatsapp-handoff onClick={() => window.location.assign(whatsAppUrl)}>
          <Image src="/brand/whatsapp.svg" width={24} height={24} alt="" />
          Continue on WhatsApp
        </button>
      </div>
    </div> : <>
      <div className="contact-form-fields">
        {fields.map(({ name, label, ...props }) => <label key={name}>
          {label}{!auditPopup && !("required" in props) && " (optional)"}
          <input {...props} {...control(name)} />{error(name)}
        </label>)}
        {intent === "quote" && <label>Plan you’re considering<span className="select-wrap">
          <select {...control("plan")} key={preferredPlan} defaultValue={preferredPlan}>
            <option value="">Choose a plan</option>
            {quotePlanOptions.map(plan => <option key={plan} value={plan}>{plan}</option>)}
          </select>
          <ChevronDown size={16} aria-hidden="true" />
        </span>{error("plan")}</label>}
        <label className="form-wide">Service Required<span className="select-wrap">
          <select {...control("service")} defaultValue={defaultService} required><option value="">Choose a service</option>{services.map(({ slug, title }) => <option key={slug} value={slug}>{title}</option>)}<option value="not-sure">Help me choose</option></select>
          <ChevronDown size={16} aria-hidden="true" />
        </span>{error("service")}</label>
        {(intent === "audit" || intent === "quote") && <label className="form-wide">Website URL{!auditPopup && " (optional)"}<input type="url" maxLength={300} placeholder="https://example.com" {...control("auditUrl")} />{error("auditUrl")}</label>}
        <label className="form-wide">{auditPopup ? "What would you like us to review?" : "Project Details"}<textarea {...control("details")} required minLength={20} maxLength={3000} rows={auditPopup || intent === "quote" ? 2 : 4} />{error("details")}</label>
      </div>
      <div hidden><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="contact-form-actions">
        <button type="submit" disabled={pending} className="button form-wide" data-cta={intent === "quote" ? undefined : intent} data-cta-location={location}>
          {pending ? "Sending..." : (submitLabel ?? submitLabels[intent])}
        </button>
        <p className="form-wide form-note">We’ll use these details to respond to your enquiry. <Link className="underline" href="/privacy-policy/">Privacy Policy</Link></p>
      </div>
      {state.message && <p ref={alert} tabIndex={-1} className="form-wide form-error" role="alert">{state.message}</p>}
    </>}
  </form>;
}
