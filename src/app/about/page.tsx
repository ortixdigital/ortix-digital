import { JsonLd } from "@/components/JsonLd";
import { webPageSchema } from "@/lib/schema";
import Image from "next/image";
import Link from "next/link";
import { Eye, Target } from "lucide-react";
import { InnerHero } from "@/components/layout/inner-page";
import { servicesDirectoryPath } from "@/data/navigation";
import { pageMetadata } from "@/lib/seo";
import { WorkPrinciples } from "./work-principles";
import "./about.css";

const description = "Get to know Ortix Digital and how we plan SEO, paid ads, websites and automation around how your business attracts customers and handles enquiries.";
const pageName = "About Ortix Digital | Digital Marketing in Bangalore";
export const metadata = pageMetadata(pageName, description, "/about/", false, {
  src: "/brand/about-studio-mockup.webp",
  width: 1200,
  height: 900,
  alt: "Illustrative creative studio with an Ortix Digital sign",
});

const questions = [
  ["Can we hire Ortix Digital for just one service?", "Yes. You can discuss a focused project such as an SEO audit, a Google Ads campaign or a website update. We’ll explain if that work depends on another part of your marketing before you decide how to proceed."],
  ["What do you need from us before work begins?", "Tell us which services you want to promote, who you want to reach and what a useful enquiry looks like. Share your website, active channels and brand materials if you have them. We’ll confirm what access is needed once we agree on scope."],
  ["Can you work with our existing website or marketing team?", "Yes. We can review your current website or campaigns and coordinate with the people who manage them. We’ll agree who owns each change and who will approve it."],
  ["Who approves changes before they go live?", "We agree with you on who can approve the work and which changes need sign-off. That gives both teams a clear point of contact for reviewing copy, creative, website updates or campaign changes."],
  ["How will we review progress and agree on what’s next?", "We agree how to review progress and which measures matter for the project. Reviews cover what changed, what the available data and your team’s feedback tell us, and what to prioritise next."],
] as const;

export default function AboutPage() {
  return <div className="about-page">
    <JsonLd data={webPageSchema("/about/", pageName, description, { pageTypes: ["AboutPage"], questions })} />
    <InnerHero
      title={<>About Ortix Digital. <em>A clear plan for your business.</em></>}
      eyebrow="Our Approach"
      description="We’re a Bengaluru-based digital marketing agency working with businesses across Karnataka. We look at what you sell, how customers find you, and where enquiries stall to recommend where to start."
      current={{ label: "About Us", href: "/about/" }}
      visual={<Image className="about-hero-art" src="/brand/about-studio-mockup.webp" alt="Illustrative creative studio with an Ortix Digital sign on the wall" title="Ortix Digital studio concept" width={1200} height={900} sizes="(max-width: 767px) min(calc(100vw - 40px), 480px), (max-width: 1320px) calc(54vw - 23px), 686px" quality={50} preload />}
    >
      <div className="actions">
        <Link className="button" href="/contact/" data-cta="consultation">Talk About Your Business</Link>
        <Link className="button outline" href={servicesDirectoryPath}>Explore Our Services</Link>
      </div>
    </InnerHero>
    <section className="section about-purpose-section" id="vision-and-mission" aria-labelledby="about-purpose-title"><div className="shell">
      <p className="kicker">Vision &amp; Mission</p>
      <h2 className="section-title" id="about-purpose-title">What we work toward. <em>How we get there.</em></h2>
      <div className="about-purpose">
        <article className="about-purpose-card">
          <span className="about-purpose-icon"><Eye size={24} stroke="var(--burgundy)" aria-hidden="true" /></span>
          <h3>Our Vision</h3>
          <p className="copy">Help businesses across Bengaluru and Karnataka build an online presence that customers can find, understand and trust.</p>
        </article>
        <article className="about-purpose-card">
          <span className="about-purpose-icon"><Target size={24} stroke="var(--burgundy)" aria-hidden="true" /></span>
          <h3>Our Mission</h3>
          <p className="copy">Agree on clear marketing priorities, explain the work as it happens, and use campaign data and client feedback to decide what to improve next.</p>
        </article>
      </div>
    </div></section>
    <section className="section about-work" id="how-we-work" aria-labelledby="about-work-title"><div className="shell">
      <p className="kicker">How We Work</p>
      <h2 className="section-title" id="about-work-title">Know what’s happening. <em>Know what comes next.</em></h2>
      <WorkPrinciples />
    </div></section>
    <section className="section about-faq-section" id="faq" aria-labelledby="about-faq-title"><div className="shell split">
      <div>
        <p className="kicker brand-label">Working With Ortix Digital</p>
        <h2 id="about-faq-title">Before we work together, <em>here’s what to expect.</em></h2>
      </div>
      <div className="faq-list about-faq">
        {questions.map(([question, answer]) => <details key={question} name="ortix-about-faq">
          <summary>{question}<span className="about-faq-toggle" aria-hidden="true" /></summary>
          <p className="copy">{answer}</p>
        </details>)}
      </div>
    </div></section>
    <section className="section about-cta" id="talk-to-ortix" aria-labelledby="about-cta-title"><div className="shell cta-row dark">
      <div>
        <p className="kicker">Let’s Talk</p>
        <h2 id="about-cta-title">What would you like to <em>improve first?</em></h2>
        <p className="copy">Tell us where you need help, whether it’s reaching more customers, improving your website, or following up on enquiries. We’ll use that context to talk through where to start.</p>
      </div>
      <Link className="button" data-cta="consultation" href="/contact/">Talk About Your Business</Link>
    </div></section>
  </div>;
}
