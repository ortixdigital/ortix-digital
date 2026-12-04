import { InnerHero } from "@/components/layout/inner-page";
import { legalContactEmail } from "@/lib/business";
import { pageMetadata } from "@/lib/seo";

const description = "Read Ortix Digital’s terms for using this website and submitting project enquiries. Learn how agreements, project scope and marketing outcomes are handled.";
export const metadata = pageMetadata("Website and Project Terms & Conditions | ORTIX DIGITAL", description, "/terms-and-conditions/");

export default function TermsPage() {
  return <>
    <InnerHero title="Terms & Conditions" description={description} current={{ label: "Terms & Conditions", href: "/terms-and-conditions/" }} />
    <section className="section">
      <div className="shell prose-site copy">
        <h2>Using this website</h2>
        <p>You can read about our services, browse our articles and portfolio, and get in touch about a project. Use the form for genuine requests. Give us accurate contact details so we can reply.</p>

        <h2>Enquiries and project agreements</h2>
        <p>When you send an enquiry, we can talk about the project. Paid work starts after you and Ortix Digital agree in writing.</p>
        <p>The agreement sets out what we&rsquo;ll do, what we&rsquo;ll deliver, what it costs, and when payments are due. It also covers deadlines, approvals, cancellation, and who owns or can use the work we deliver.</p>

        <h2>Marketing performance</h2>
        <p>Search rankings, ad costs, and the number of enquiries can change. Results depend on factors such as your budget, competition, market conditions, platform rules, and how well your offer and landing page work.</p>
        <p>Any promise about a specific result must be stated in the written project agreement.</p>

        <h2>Contact</h2>
        <p>For questions about these terms or a project proposal, email <a className="underline" href={`mailto:${legalContactEmail}`}>{legalContactEmail}</a>.</p>
      </div>
    </section>
  </>;
}
