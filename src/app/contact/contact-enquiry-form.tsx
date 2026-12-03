"use client";

import { useSearchParams } from "next/navigation";
import { ContactForm } from "@/components/forms/contact-form";

export function ContactEnquiryForm() {
  const audit = useSearchParams().get("intent") === "audit";
  return <ContactForm intent={audit ? "audit" : "consultation"} />;
}
