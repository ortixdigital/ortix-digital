import { InnerHero } from "@/components/layout/inner-page";
import { pageMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/forms/contact-form";
import { BusinessLinks } from "@/components/layout/business-links";

const title = "Request a Free Marketing Audit";
const description = "Get a free marketing audit in Bangalore. We review your website, search visibility and enquiry flow, then suggest practical steps to improve what matters.";
export const metadata = pageMetadata("Free Marketing Audit for Bangalore | ORTIX DIGITAL", description, "/audit/");

export default function AuditPage() {
  return <>
    <InnerHero title={title} description={description} current={{ label: "Marketing Audit", href: "/audit/" }} />
    <section className="section"><div className="shell split">
      <div><h2>What should we review?</h2><p className="copy mt-4">Tell us which service you want to grow, where you serve customers, and what would make an enquiry useful. Include your main marketing channel if you already run one.</p><BusinessLinks /></div>
      <ContactForm intent="audit" location="audit_page" />
    </div></section>
  </>;
}
