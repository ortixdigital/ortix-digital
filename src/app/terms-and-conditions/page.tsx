import { Breadcrumbs } from "@/components/layout/inner-page";
import { JsonLd } from "@/components/JsonLd";
import { ArrowDownRight, FileText } from "lucide-react";
import Link from "next/link";
import "../privacy-policy/privacy.css";
import "./terms.css";
import { legalContactEmail } from "@/lib/business";
import { pageMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";

const description = "Read the terms governing use of the Ortix Digital website, including site content, external links and enquiries about our digital marketing services.";
const pageName = "Website and Service Terms & Conditions | Ortix Digital";
export const metadata = pageMetadata(pageName, description, "/terms-and-conditions/");

const sections = [
  {
    id: "website-use",
    heading: "Using this website",
    content: <>
        <p>You can read about our services, browse our articles and portfolio, and get in touch about a project. Use the form for genuine requests. Give us accurate contact details so we can reply.</p>
    </>,
  },
  {
    id: "project-agreements",
    heading: "Enquiries and project agreements",
    content: <>
        <p>When you send an enquiry, we can talk about the project. Paid work starts after you and Ortix Digital agree in writing.</p>
        <p>The agreement sets out what we&rsquo;ll do, what we&rsquo;ll deliver, what it costs, and when payments are due. It also covers deadlines, approvals, cancellation, and who owns or can use the work we deliver.</p>
    </>,
  },
  {
    id: "marketing-performance",
    heading: "Marketing performance",
    content: <>
        <p>Search rankings, ad costs, and the number of enquiries can change. Results depend on factors such as your budget, competition, market conditions, platform rules, and how well your offer and landing page work.</p>
        <p>Any promise about a specific result must be stated in the written project agreement.</p>
    </>,
  },
  {
    id: "terms-contact",
    heading: "Contact",
    content: <>
        <p>For questions about these terms or a project proposal, email <a className="underline" href={`mailto:${legalContactEmail}`}>{legalContactEmail}</a>.</p>
    </>,
  },
];

export default function TermsPage() {
  return <>
    <JsonLd data={webPageSchema("/terms-and-conditions/", pageName, description)} />
    <header className="privacy-header terms-header">
      <div className="shell">
        <Breadcrumbs current={{ label: "Terms & Conditions", href: "/terms-and-conditions/" }} />
        <div className="privacy-intro">
          <div>
            <h1>Terms &amp; <em>Conditions</em></h1>
            <p>{description}</p>
          </div>
          <nav aria-label="Terms and conditions shortcuts">
            <strong><FileText aria-hidden="true" /> On this page</strong>
            {sections.map(({ id, heading }) => <a key={id} href={"#" + id}>
              {heading}<ArrowDownRight aria-hidden="true" />
            </a>)}
          </nav>
        </div>
      </div>
    </header>
    <div className="shell terms-content">
      {sections.map(({ id, heading, content }, index) => <section key={id} id={id} aria-labelledby={id + "-title"}>
        <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        <div>
          <h2 id={id + "-title"}>{heading}</h2>
          {content}
        </div>
      </section>)}
      <Link className="terms-policy" href="/privacy-policy/">Read our Privacy Policy <ArrowDownRight aria-hidden="true" /></Link>
    </div>
  </>;
}
