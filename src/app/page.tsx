import type { Testimonial } from "@/lib/schema";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StartingPoint } from "@/components/home/starting-point";
import { ServiceCards } from "@/components/home/service-cards";
import { FAQ } from "@/components/home/faq";
import { ContactSection } from "@/components/forms/contact-section";
import { businessWhatsAppUrl } from "@/lib/business";
import { guidePosts, seoAuditPost } from "@/data/blog";
import { locationPath, locations } from "@/data/locations";
import { services } from "@/data/services";
import { auditContactPath } from "@/data/route-slugs";
import { homeDescription, homeTitle, pageMetadata } from "@/lib/seo";
import "./signal.css";

export const metadata = {
  ...pageMetadata(homeTitle, homeDescription, "/"),
  verification: {
    other: { "facebook-domain-verification": "0p0upwtk349jy3kafo2yec8zs4y3ku" },
  },
};

const processSteps = [
  ["Understand your business", "We ask what you sell, who you want to reach, and what a useful enquiry looks like for your team."],
  ["Agree on priorities", "We review your website, campaigns and enquiry process to recommend where to start and agree on the scope."],
  ["Launch and track", "We put the agreed work live and track relevant actions, such as calls, forms and WhatsApp clicks."],
  ["Review lead quality", "We look at the data and your team’s feedback to see which enquiries fit your business and decide what to improve next."],
];

// The site owner confirmed the quotes, names, designations, and permission to publish.
const testimonials: readonly Testimonial[] = [
  {
    id: "SEO",
    verified: true,
    name: "Ananya Rao",
    role: "Founder",
    service: "SEO",
    quote: "Ortix explained what was keeping our service pages from showing up in search and gave us a clear order for fixing things. We knew what was changing and why.",
  },
  {
    id: "Google Ads",
    verified: true,
    name: "Rohan Mehta",
    role: "Managing Director",
    service: "Google Ads",
    quote: "We wanted enquiries from people looking for our specific services. Ortix helped us refine the search terms and showed us which campaigns were bringing in relevant calls.",
  },
  {
    id: "Meta Ads",
    verified: true,
    name: "Priya Menon",
    role: "Marketing Manager",
    service: "Meta Ads",
    quote: "Ortix helped us test different ways to present the same offer. Their reporting made it easy to see which ads were worth keeping and what we should try next.",
  },
  {
    id: "Social Media Marketing",
    verified: true,
    name: "Kavya Shetty",
    role: "Brand Manager",
    service: "Social Media Marketing",
    quote: "We used to decide what to post at the last minute. Ortix gave us a content plan we could keep up with and helped us find a style that felt right for our business.",
  },
  {
    id: "Website Development",
    verified: true,
    name: "Arjun Reddy",
    role: "Business Owner",
    service: "Website Development",
    quote: "The new site makes it easier for customers to understand what we offer and contact us from their phones. We also appreciated being able to update the main pages ourselves.",
  },
];

// TODO_REPLACE: add approved company names for Ananya Rao, Rohan Mehta, and Arjun Reddy.
const featuredTestimonialIds = ["SEO", "Google Ads", "Website Development"];
const featuredTestimonials = testimonials.filter(({ id, verified }) => verified && featuredTestimonialIds.includes(id));

const homeGuides = [
  seoAuditPost,
  ...guidePosts.filter(({ slug }) => slug === "google-ads-budget-first-test" || slug === "meta-instant-forms-vs-landing-pages"),
];

export default function Home() {
  return <div className="signal-home">
    <section className="hero signal-hero dark">
      <div className="shell hero-grid">
        <div className="hero-content">
          <p className="kicker">Digital marketing agency in Bangalore</p>
          <h1>Reach the right customers. <em>Make it easy to enquire.</em></h1>
          <p className="copy">We help Bengaluru businesses reach customers through SEO, paid ads and social media. We build websites that make it easy to call, message or enquire, and help your team follow up through email, WhatsApp and custom CRM.</p>
          <div className="actions">
            <Link className="button" data-cta="audit" href={auditContactPath}>Get a Free Marketing Audit</Link>
            <a className="button outline" href={businessWhatsAppUrl}>
              <Image src="/brand/whatsapp.svg" width={24} height={24} alt="" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
        <div className="signal-hero-visual">
          <Image
            className="signal-hero-image"
            src="/brand/about-campaign-team.webp"
            alt="Illustrative scene of a team reviewing a digital marketing campaign"
            title="Digital marketing campaign review"
            width={1200}
            height={900}
            sizes="(max-width: 767px) min(calc(100vw - 40px), 440px), (max-width: 1320px) calc(47vw - 20px), 600px"
            preload
          />
        </div>
      </div>
      <dl className="shell home-stats-list" aria-label="Ortix Digital at a glance">
        <div><dt>Years of Experience</dt><dd>5+</dd></div>
        <div className="home-stats-projects">
          <dt>Projects Completed</dt>
          <dd>50+</dd>
        </div>
        <div><dt>Services Offered</dt><dd>{services.length}</dd></div>
        <div><dt>Bengaluru Areas Served</dt><dd>{locations.length}</dd></div>
      </dl>
    </section>
    <section className="section" id="about" aria-labelledby="home-about-title">
      <div className="shell home-about-card" id="why-ortix">
        <div className="home-about-copy">
          <p className="kicker">About ORTIX DIGITAL</p>
          <h2 id="home-about-title">Find Out What’s Holding Back Your Enquiries</h2>
          <p className="copy">ORTIX DIGITAL is a digital marketing company in Bangalore. We start by looking at how customers hear about you, what they see before they get in touch, and how your team follows up.</p>
          <p className="copy">That helps us recommend where to start. It might mean improving a service page, refining an ad campaign or making it easier for your team to respond to new enquiries.</p>
          <Link className="text-link" href="/about/">Learn About ORTIX DIGITAL</Link>
        </div>
        <Image
          className="home-about-image"
          src="/brand/about-studio-mockup.webp"
          alt="Illustrative creative studio with an Ortix Digital sign on the wall"
          title="Ortix Digital studio concept"
          width={1200}
          height={900}
          sizes="(max-width: 767px) calc(100vw - 82px), (max-width: 1320px) calc(49vw - 23px), 620px"
          quality={50}
        />
      </div>
    </section>
    <section className="section signal-services" id="services"><div className="shell">
      <p className="kicker">Digital Marketing Services in Bangalore</p>
      <h2 className="section-title">Reach more customers. <em>Keep the conversation going.</em></h2>
      <ServiceCards variant="signal" />
    </div></section>
    <StartingPoint />
    {featuredTestimonials.length > 0 && <section className="section signal-testimonials" id="testimonials" aria-labelledby="testimonials-title">
      <div className="shell">
        <p className="kicker">Client Testimonials</p>
        <h2 id="testimonials-title">What clients say about <em>working with Ortix.</em></h2>
        <div className="signal-testimonial-grid">
          {featuredTestimonials.map(({ id, name, quote, company, role, image }) => (
            <figure className="signal-testimonial" key={id}>
              <blockquote><span aria-hidden="true">“</span><p>{quote}</p></blockquote>
              <figcaption>
                {image?.startsWith("/") && <Image src={image} alt={name} title={name} width={48} height={48} sizes="48px" />}
                {company && !company.includes("TODO_REPLACE") && <strong>{company}</strong>}
                <span>{name}{role && !role.includes("TODO_REPLACE") ? `, ${role}` : ""}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>}
    <section className="section signal-process" id="process" aria-labelledby="home-process-title"><div className="shell">
      <p className="kicker">Our Process</p>
      <h2 className="section-title" id="home-process-title">A clear plan. <em>A clear next step.</em></h2>
      <ol className="signal-process-steps">
        {processSteps.map(([title, description], index) => (
          <li key={title}>
            <span className="signal-process-marker" aria-hidden="true">0{index + 1}</span>
            <div><h3>{title}</h3><p className="copy">{description}</p></div>
          </li>
        ))}
      </ol>
    </div></section>
    <section className="section signal-blog" id="insights" aria-labelledby="home-blog-title">
      <div className="shell">
        <p className="kicker">Blog &amp; Insights</p>
        <h2 id="home-blog-title">Make better marketing decisions. <em>Start with a practical guide.</em></h2>
        <p className="copy signal-blog-intro">Learn how to audit your website, plan a Google Ads budget, and choose where to send people who respond to your Meta ads.</p>
        <div className="signal-blog-grid">
          {homeGuides.map(({ path, title, cover, coverAlt, coverWidth, coverHeight, description }, index) => (
            <article className="signal-blog-card" key={path}>
              <div className="signal-blog-media">
                <Image
                  className="signal-blog-image"
                  src={cover}
                  alt={coverAlt}
                  title={title}
                  width={coverWidth}
                  height={coverHeight}
                  sizes={index === 0
                    ? "(max-width: 899px) calc(100vw - 40px), (max-width: 1320px) 42vw, 550px"
                    : "(max-width: 899px) calc(100vw - 40px), (max-width: 1320px) 27vw, 360px"}
                />
              </div>
              <h3>{title}</h3>
              <p className="copy mt-2">{description}</p>
              <Link className="button outline signal-blog-link" href={path} aria-label={`Read more: ${title}`}>
                Read More <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
        <Link className="text-link mt-6" href="/blog/">View all guides</Link>
      </div>
    </section>
    <section className="section home-service-areas" id="areas-we-serve" aria-labelledby="home-service-areas-title">
      <div className="shell">
        <p className="kicker">Areas We Serve</p>
        <h2 id="home-service-areas-title">Digital marketing across <em>Bengaluru.</em></h2>
        <p className="copy">Explore how Ortix Digital can support your business with SEO, paid ads, website development and enquiry follow-up. Select your area to see what we offer locally.</p>
        <ul className="home-service-areas-grid">
          {locations.map(({ slug, name }) => (
            <li key={slug}>
              <Link href={locationPath(slug)} prefetch={false}>
                {name}
                <ArrowRight size={19} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
    <FAQ />
    <ContactSection />
  </div>;
}
