"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Check, Mail } from "lucide-react";
import { useEnquiry } from "@/components/forms/enquiry-provider";

const messages = {
  consultation: ["We received your enquiry.", "Our team will review your project details and contact you to discuss your goals and next steps."],
  audit: ["We received your audit request.", "Our team will review the details you shared and contact you about your marketing audit."],
  quote: ["We received your quote request.", "Our team will review your requirements and get in touch to confirm the scope before preparing your quote."],
};

export function Confirmation() {
  const { receipt } = useEnquiry();
  const [title, description] = receipt ? messages[receipt.intent] : [
    "Thanks for visiting Ortix Digital.",
    "If you submitted an enquiry, our team will use the contact details you provided to follow up. You can also contact us directly.",
  ];
  const Icon = receipt ? Check : Mail;
  return <section className="thanks" aria-labelledby="thanks-title">
    <div className="shell">
      <span className="thanks-icon"><Icon size={38} aria-hidden /></span>
      <h1 id="thanks-title">Thank <em>you.</em></h1>
      <p className="thanks-status" data-conversion={receipt ? "lead-submitted" : undefined} role="status">{title}</p>
      <p className="thanks-copy">{description}</p>
      {receipt ? <>
        <button type="button" className="button" data-whatsapp-handoff onClick={() => window.location.assign(receipt.whatsAppUrl)}>
          <Image src="/brand/whatsapp.svg" alt="" width={24} height={24} />Continue on WhatsApp
        </button>
        <p className="thanks-note">Optional. WhatsApp opens with your enquiry ready to review before sending.</p>
      </> : <Link href="/contact/" className="button">Contact us <ArrowUpRight size={18} aria-hidden /></Link>}
      <nav aria-label="Continue exploring">
        <Link href="/"><ArrowLeft size={17} aria-hidden />Back to home</Link>
        <Link href="/portfolio/">See our work <ArrowUpRight size={17} aria-hidden /></Link>
      </nav>
    </div>
  </section>;
}
