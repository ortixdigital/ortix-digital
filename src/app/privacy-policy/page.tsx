import { Breadcrumbs } from "@/components/layout/inner-page";
import { JsonLd } from "@/components/JsonLd";
import { ArrowDownRight, ShieldCheck } from "lucide-react";
import "./privacy.css";
import { legalContactEmail } from "@/lib/business";
import { pageMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";

const description = "Read how Ortix Digital handles information you submit through enquiry forms and how your consent choices apply to website analytics and the Meta Pixel.";
const pageName = "Privacy Policy and Website Data Use | Ortix Digital";
export const metadata = pageMetadata(pageName, description, "/privacy-policy/");

export default function PrivacyPage() {
  // TODO_REPLACE: legal review
  return <>
    <JsonLd data={webPageSchema("/privacy-policy/", pageName, description)} />
    <header className="privacy-header">
      <div className="shell">
        <Breadcrumbs current={{ label: "Privacy Policy", href: "/privacy-policy/" }} />
        <div className="privacy-intro">
          <div>
            <h1>Privacy <em>Policy</em></h1>
            <p>{description}</p>
          </div>
          <nav aria-label="Privacy policy shortcuts">
            <strong><ShieldCheck aria-hidden="true" /> In this policy</strong>
            <a href="#information">Information you share <ArrowDownRight aria-hidden="true" /></a>
            <a href="#measurement">Analytics and consent <ArrowDownRight aria-hidden="true" /></a>
            <a href="#requests">Privacy requests <ArrowDownRight aria-hidden="true" /></a>
          </nav>
        </div>
      </div>
    </header>
    <section className="section">
      <div className="shell prose-site copy">
        <h2 id="information">Information you provide</h2>
        <p>Our enquiry form asks for your name, email address, phone number, chosen service, and project details. You can also provide your company name. If you email us, we receive your email address and the information you include in your message.</p>

        <h2>How we use your information</h2>
        <p>We use the information to review your enquiry, respond to questions, and discuss your project. If you ask for a proposal, we use the details you provide to prepare it and follow up with you.</p>

        <h2>How enquiries are delivered</h2>
        <p>Submitting the form sends your enquiry to Ortix Digital through our email delivery provider. After submission you can choose to continue on WhatsApp. Opening that link shares the form details with WhatsApp so it can prepare a message for you to review. Please keep passwords, payment details, and other sensitive information out of your enquiry.</p>

        <h2 id="measurement">Website measurement and maps</h2>
        <p>When tracking is enabled, we ask for your permission before loading Google Tag Manager and Meta Pixel. We use them to measure visits, contact and call-to-action clicks, and completed enquiries. Browser enquiry events can include the selected service and where the form appeared. Google and Meta may use cookies and receive browser or device information when their tags load.</p>
        <p>If you accept tracking, we may also send a successful enquiry event to Meta through its Conversions API. To match the event, we convert your email and, where we can identify its country code, your phone number into SHA-256 hashes. We may include your browser and IP information, the page address without query parameters, and available Meta cookies. Meta uses this information for advertising measurement and matching. The enquiry message and name are excluded from the Conversions API event. You can submit an enquiry whether you accept or reject tracking.</p>
        <p>With your permission, Microsoft Clarity uses cookies, heatmaps and session recordings to help us understand how visitors navigate and interact with the website. Enquiry form content is masked from Clarity, and we configure Clarity for analytics with advertising storage denied. Read the <a className="underline" href="https://privacy.microsoft.com/en-us/privacystatement">Microsoft Privacy Statement</a> for more information.</p>
        <p>We save your Accept or Reject choice in your browser and a consent cookie so our server can honour it. Clear the site’s cookies and browser storage and reload to choose again. If you open our Google Maps link, Google may receive browser and device information.</p>

        <h2 id="requests">Privacy requests</h2>
        <p>To ask about information you shared with us or request access, a correction, or deletion, email <a className="underline" href={`mailto:${legalContactEmail}`}>{legalContactEmail}</a>.</p>
      </div>
    </section>
  </>;
}
