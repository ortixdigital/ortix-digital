"use client";

import { useActionState, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { submitEnquiry, type EnquiryFields, type EnquiryState } from "@/app/actions/enquiry";
import { services } from "@/data/services";

const fields = [
  { name: "name", label: "Full Name", autoComplete: "name", required: true, maxLength: 100, minLength: 2 },
  { name: "email", label: "Email Address", type: "email", autoComplete: "email", required: true, maxLength: 254 },
  { name: "phone", label: "Phone Number", type: "tel", autoComplete: "tel", maxLength: 30 },
  { name: "company", label: "Company Name", autoComplete: "organization", maxLength: 120 },
] as const;
const initialState: EnquiryState = {};

type EnquiryIntent = "consultation" | "audit" | "quote";
const submitLabels = {
  default: "Prepare WhatsApp message",
  compact: "Request a Free Consultation",
  "audit-popup": "Request My Free Audit",
} as const;

function trackEnquiry(event: "enquiry_prepared" | "enquiry_whatsapp_clicked", intent: EnquiryIntent) {
  const { dataLayer } = window as Window & { dataLayer?: unknown[] };
  if (Array.isArray(dataLayer)) dataLayer.push({ event, enquiry_intent: intent });
}

export function ContactForm({
  intent = "consultation",
  presentation = "default",
}: { intent?: EnquiryIntent; presentation?: keyof typeof submitLabels } = {}) {
  const auditPopup = presentation === "audit-popup";
  const id = useId();
  const spamTrap = useRef<HTMLInputElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const handoff = useRef<HTMLParagraphElement>(null);
  const trackedReview = useRef<EnquiryState>(null);
  const [state, action, pending] = useActionState(submitEnquiry, initialState);
  const [dismissedReview, setDismissedReview] = useState<EnquiryState>();
  const whatsAppUrl = dismissedReview === state ? undefined : state.whatsAppUrl;
  const editing = dismissedReview === state;
  const [values, setValues] = useState<EnquiryFields>({ name: "", email: "", phone: "", company: "", service: "", details: "", auditUrl: "" });

  useEffect(() => {
    if (whatsAppUrl) {
      handoff.current?.focus();
      if (trackedReview.current !== state) {
        trackedReview.current = state;
        trackEnquiry("enquiry_prepared", intent);
      }
    }
    if (editing) form.current?.querySelector<HTMLInputElement>('input[name="name"]')?.focus();
  }, [whatsAppUrl, editing, state, intent]);

  function control(name: keyof EnquiryFields) {
    return {
      name, value: values[name],
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { value } = event.target;
        setValues((current) => ({ ...current, [name]: value }));
      },
      "aria-invalid": Boolean(state.errors?.[name]),
      "aria-describedby": state.errors?.[name] ? id + name : undefined,
    };
  }

  function error(name: keyof EnquiryFields) {
    return state.errors?.[name] && <span className="form-error" id={id + name}>{state.errors[name]?.[0]}</span>;
  }

  return <form ref={form} className="contact-form" action={action} onReset={event => {
    event.preventDefault();
    if (spamTrap.current) spamTrap.current.value = "";
  }}>
    <input type="hidden" name="intent" value={intent} />
    {whatsAppUrl ? <div className="form-wide">
      <p ref={handoff} tabIndex={-1} role="status">Your message is ready. Open WhatsApp to review and send it to Ortix Digital.</p>
      <div className="actions mt-4">
        <button className="button" type="button" onClick={() => {
          trackEnquiry("enquiry_whatsapp_clicked", intent);
          window.location.assign(whatsAppUrl);
        }}>Open WhatsApp</button>
        <button className="button outline" type="button" onClick={() => setDismissedReview(state)}>Edit details</button>
      </div>
    </div> : <>
      {presentation === "default" && <p className="form-wide form-note">This form prepares your message. You’ll review and send it in WhatsApp to complete your enquiry. <Link className="underline" href="/privacy-policy/">Privacy Policy</Link></p>}
      <div className="contact-form-fields">
        {fields.map(({ name, label, ...props }) => <label key={name}>
          {label}{!auditPopup && !("required" in props) && " (optional)"}
          <input {...props} {...control(name)} />{error(name)}
        </label>)}
        <label className="form-wide">Service Required<span className="select-wrap">
          <select {...control("service")} required><option value="">Choose a service</option>{services.map(({ slug, title }) => <option key={slug} value={slug}>{title}</option>)}<option value="not-sure">Help me choose</option></select>
          <ChevronDown size={16} aria-hidden="true" />
        </span>{error("service")}</label>
        {intent === "audit" && <label className="form-wide">Website URL{!auditPopup && " (optional)"}<input type="url" maxLength={300} placeholder="https://example.com" {...control("auditUrl")} />{error("auditUrl")}</label>}
        <label className="form-wide">{auditPopup ? "What would you like us to review?" : "Project Details"}<textarea {...control("details")} required minLength={20} maxLength={3000} rows={auditPopup ? 2 : 4} />{error("details")}</label>
      </div>
      <div hidden><label>Leave this field empty<input ref={spamTrap} name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="contact-form-actions">
        <button type="submit" disabled={pending} className="button form-wide">
          {pending ? "Preparing..." : submitLabels[presentation]}
        </button>
        {presentation !== "default" && <p className="form-note">You’ll review and send your {auditPopup ? "request" : "message"} in WhatsApp. <Link className="underline" href="/privacy-policy/">Privacy Policy</Link></p>}
      </div>
      {state.message && <p className="form-wide form-error" role="alert">{state.message}</p>}
    </>}
  </form>;
}
