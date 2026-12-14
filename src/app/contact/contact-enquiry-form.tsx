"use client";

import { useSearchParams } from "next/navigation";
import { ContactForm } from "@/components/forms/contact-form";

export function ContactEnquiryContent({ audit = false }: { audit?: boolean }) {
  return <>
    <h2 id="enquiry-title">{audit ? "Request a Free Marketing Audit" : "Tell us about your project"}</h2>
    <ContactForm intent={audit ? "audit" : "consultation"} submitLabel={audit ? undefined : "Send My Enquiry"} />
  </>;
}

export function ContactEnquiryForm() {
  return <ContactEnquiryContent audit={useSearchParams().get("intent") === "audit"} />;
}
