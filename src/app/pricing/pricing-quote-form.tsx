"use client";

import { useSearchParams } from "next/navigation";
import { ContactForm } from "@/components/forms/contact-form";
import { quotePlanOptions } from "@/data/packages";

export function PricingQuoteForm() {
  const plan = useSearchParams().get("plan") ?? "";
  const preferredPlan = quotePlanOptions.includes(plan) ? plan : "";

  return <ContactForm intent="quote" location="pricing_page" preferredPlan={preferredPlan} submitLabel="Request My Quote" />;
}
