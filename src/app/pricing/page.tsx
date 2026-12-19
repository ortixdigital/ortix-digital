import { InnerHero } from "@/components/layout/inner-page";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { growthPackages } from "@/data/packages";
import { PricingQuoteForm } from "./pricing-quote-form";
import "./pricing.css";

const description = "Compare Ortix Digital’s marketing plans, see what each scope covers, and find out when to request a custom quote for your Bangalore business.";
const pageName = "Digital Marketing Pricing in Bangalore | Ortix Digital";
export const metadata = pageMetadata(pageName, description, "/pricing/");

export default function PricingPage() {
  return <>
    <JsonLd data={webPageSchema("/pricing/", pageName, description)} />
    <div className="pricing-hero">
      <InnerHero
        title={<>Digital marketing pricing for <em>Bangalore businesses.</em></>}
        eyebrow="Ortix Digital Pricing"
        description="Compare three monthly packages for your Bengaluru business. See what each plan includes, or request a custom quote if you need a different mix of services."
        current={{ label: "Pricing", href: "/pricing/" }}
      >
        <div className="actions">
          <Link className="button" href="#monthly-plans">Compare Monthly Plans</Link>
          <Link className="button outline" href="#quote">Request a Custom Quote</Link>
        </div>
      </InnerHero>
    </div>
    <section className="section pricing-plans" id="monthly-plans" aria-labelledby="monthly-plans-title"><div className="shell">
      <p className="kicker">Monthly Packages</p>
      <h2 className="section-title" id="monthly-plans-title">Find the right plan <em>for your priorities.</em></h2>
      <div className="growth-package-grid">
        {growthPackages.map(({ name, description, includes, monthlyPrice, recommended }) => (
          <article className="growth-package" data-recommended={recommended || undefined} key={name}>
            {recommended && <p className="package-recommendation">Recommended</p>}
            <h3>{name}</h3>
            <p className="package-price">{monthlyPrice} <span>per month</span></p>
            <p className="copy">{description}</p>
            <ul role="list">
              {includes.map(item => <li key={item}><Check size={17} aria-hidden="true" />{item}</li>)}
            </ul>
            <Link className="button package-quote-button" href={{ pathname: "/pricing/", query: { plan: name }, hash: "quote" }} prefetch={false} aria-label={`Request a quote for ${name}`}>
              Request a Quote <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
      <div className="package-fee-note">
        <h3>What the prices cover</h3>
        <p className="copy">These ranges are indicative monthly agency fees. Your quote lists the agreed scope, platform ad spend and applicable GST separately. Production, subscriptions and development outside the agreed scope are quoted separately.</p>
      </div>
    </div></section>
    <section className="section pricing-quote" id="quote" aria-labelledby="pricing-quote-title">
      <div className="shell pricing-quote-panel">
        <div>
          <p className="kicker">Custom Quote</p>
          <h2 id="pricing-quote-title">Tell us what you need. <em>We’ll scope the work.</em></h2>
          <p className="copy">Share which plan you’re considering, what you want to improve, and what you already have in place. We’ll use that to prepare a quote that separates agency fees, ad spend, and applicable GST.</p>
        </div>
        <Suspense fallback={<ContactForm intent="quote" location="pricing_page" submitLabel="Request My Quote" />}>
          <PricingQuoteForm />
        </Suspense>
      </div>
    </section>
  </>;
}
