import { JsonLd } from "@/components/JsonLd";
import { localBusinessSchema, reviewSchemas, type Testimonial } from "@/lib/schema";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MailCheck, PanelsTopLeft, Search } from "lucide-react";
import { ServiceCards } from "@/components/home/service-cards";
import { FAQ } from "@/components/home/faq";
import { ContactSection } from "@/components/forms/contact-section";
import { blogPosts } from "@/data/blog";
import { locationPath, locations } from "@/data/locations";
import { homeDescription, homeTitle, pageMetadata } from "@/lib/seo";
import "./signal.css";

export const metadata = {
  ...pageMetadata(homeTitle, homeDescription, "/"),
  verification: {
    other: { "facebook-domain-verification": "0p0upwtk349jy3kafo2yec8zs4y3ku" },
  },
};

const processSteps = [
  ["Review your current setup", "Look at how customers find you, which pages they visit, and how they get in touch."],
  ["Agree on a starting point", "Choose a channel and scope that fit your budget, and define what a useful enquiry looks like."],
  ["Launch and measure", "Set up the agreed campaigns or website improvements and measure the actions the site can observe."],
  ["Review lead quality", "Use campaign data and your team’s feedback to decide what to improve next."],
];

// TODO_REPLACE: verify each quote and suggested designation, confirm the company, and record publication permission.
const testimonials: readonly Testimonial[] = [
  {
    id: "SEO",
    verified: false,
    name: "Ananya Rao",
    role: "Founder",
    service: "SEO",
    quote: "Ortix explained what was keeping our service pages from showing up in search and gave us a clear order for fixing things. We knew what was changing and why.",
  },
  {
    id: "Google Ads",
    verified: false,
    name: "Rohan Mehta",
    role: "Managing Director",
    service: "Google Ads",
    quote: "We wanted enquiries from people looking for our specific services. Ortix helped us refine the search terms and showed us which campaigns were bringing in relevant calls.",
  },
  {
    id: "Meta Ads",
    verified: false,
    name: "Priya Menon",
    role: "Marketing Manager",
    service: "Meta Ads",
    quote: "Ortix helped us test different ways to present the same offer. Their reporting made it easy to see which ads were worth keeping and what we should try next.",
  },
  {
    id: "Social Media Marketing",
    verified: false,
    name: "Kavya Shetty",
    role: "Brand Manager",
    service: "Social Media Marketing",
    quote: "We used to decide what to post at the last minute. Ortix gave us a content plan we could keep up with and helped us find a style that felt right for our business.",
  },
  {
    id: "Website Development",
    verified: false,
    name: "Arjun Reddy",
    role: "Business Owner",
    service: "Website Development",
    quote: "The new site makes it easier for customers to understand what we offer and contact us from their phones. We also appreciated being able to update the main pages ourselves.",
  },
];

const verifiedTestimonials = testimonials.filter(({ verified }) => verified);
const showTestimonialPreview = process.env.NODE_ENV === "development";
const visibleTestimonials = showTestimonialPreview ? testimonials : verifiedTestimonials;

export default function Home() {
  return <div className="signal-home">
    <section className="hero signal-hero dark">
      <div className="shell hero-grid">
        <div className="hero-content">
          <h1>Digital Marketing Agency in <em>Bangalore</em></h1>
          <p className="copy">We help businesses in Bengaluru get found through search and ads, build clearer websites, and turn visits into enquiries.</p>
          <div className="actions"><Link className="button" data-cta="audit" href="/audit/">Get a Free Marketing Audit</Link><Link className="button outline" href="#services">Explore Our Services</Link></div>
          <p className="signal-consultation-note">Get a short review of your website, search visibility and enquiry flow.</p>
        </div>
        <div className="signal-hero-visual">
          <Image
            className="signal-hero-image"
            src="/brand/about-campaign-team.webp"
            alt="Illustrative scene of a team reviewing a digital marketing campaign"
            width={1200}
            height={900}
            sizes="(max-width: 767px) min(calc(100vw - 40px), 440px), (max-width: 1320px) calc(47vw - 20px), 600px"
            preload
          />
          <ol className="signal-journey" aria-label="How customers find and contact you">
            <li><Search aria-hidden="true" /><span>Search</span></li>
            <li><PanelsTopLeft aria-hidden="true" /><span>Website</span></li>
            <li><MailCheck aria-hidden="true" /><span>Enquiry</span></li>
          </ol>
        </div>
      </div>
    </section>
    <section className="section" id="about" aria-labelledby="home-about-title">
      <div className="shell home-about-card" id="why-ortix">
        <div className="home-about-copy">
          <p className="kicker">About ORTIX DIGITAL</p>
          <h2 id="home-about-title">Find the Right Place to Start</h2>
          <p className="copy">If customers struggle to find you, we look at search visibility and ads. If visitors reach your site but rarely get in touch, we look at the service pages and enquiry process. The work starts where it can best support your goal.</p>
          <Link className="text-link" href="/about/">About ORTIX DIGITAL</Link>
        </div>
        <Image
          className="home-about-image"
          src="/brand/about-campaign-planning.webp"
          alt="A campaign planning workbook showing search, advertising and landing-page ideas"
          width={1200}
          height={900}
          sizes="(max-width: 767px) calc(100vw - 82px), (max-width: 1320px) calc(49vw - 23px), 620px"
        />
      </div>
    </section>
    <section className="section paper signal-services" id="services"><div className="shell">
      <h2 className="section-title">Digital Marketing <span>Services</span></h2>
      <ServiceCards variant="signal" />
    </div></section>
    <section className="section" id="featured-work" aria-labelledby="featured-work-title">
      <div className="shell split signal-featured-work">
        <div>
          <p className="kicker">In-house case study</p>
          <h2 id="featured-work-title">How We Built the Ortix Digital Website</h2>
          <p className="copy mt-4">We built dedicated service pages, linked them to practical guides, and added a WhatsApp enquiry flow so visitors can compare services and get in touch from their phones.</p>
          <div className="actions">
            <Link className="text-link" href="/portfolio/#case-studies">Read the case study</Link>
            <Link className="button outline" href="/portfolio/#concept-showcase">See design concepts</Link>
          </div>
        </div>
        <Image
          className="signal-featured-image"
          src="/brand/portfolio/ortix-website-case-study.webp"
          alt="The Ortix Digital homepage shown on desktop and mobile"
          width={1280}
          height={720}
          sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1320px) calc(57vw - 24px), 730px"
        />
      </div>
    </section>
    {visibleTestimonials.length > 0 && <section className="section paper" id="testimonials" aria-labelledby="testimonials-title">
      <div className="shell">
        <h2 id="testimonials-title">{showTestimonialPreview ? "Testimonial preview" : "Testimonials"}</h2>
        {!showTestimonialPreview && <p className="copy mt-3">What our clients say</p>}
        <div className="cards mt-8">
          {visibleTestimonials.map(({ id, name, service, quote, company, role, image }) => (
            <figure className="signal-testimonial" key={id}>
              <blockquote className="copy"><p>“{quote}”</p></blockquote>
              <figcaption>
                {image?.startsWith("/") && <Image src={image} alt={company ?? name} width={48} height={48} sizes="48px" />}
                <strong>{name}</strong>
                {(role || company) && <span>{[role, company].filter(value => value && !value.includes("TODO_REPLACE")).join(", ")}</span>}
                <span>{service}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>}
    <section className="section paper signal-process" id="process"><div className="shell">
      <h2 className="section-title">How We Work</h2>
      <ol className="timeline">{processSteps.map(([title, description], index) => <li key={title}><span aria-hidden="true">0{index + 1}</span><h3>{title}</h3><p className="copy">{description}</p></li>)}</ol>
    </div></section>
    <section className="section" aria-labelledby="home-blog-title">
      <div className="shell">
        <h2 id="home-blog-title" className="section-title">Blog Insights</h2>
        <div className="cards">
          {blogPosts.slice(0, 3).map(({ path, title, cover, coverAlt, coverWidth, coverHeight, description }) => (
            <article className="service-card signal-blog-card" key={path}>
              <Image
                className="signal-blog-image"
                src={cover}
                alt={coverAlt}
                width={coverWidth}
                height={coverHeight}
                sizes="(max-width: 680px) calc(100vw - 80px), (max-width: 1023px) calc(50vw - 48px), (max-width: 1320px) calc(33vw - 44px), 376px"
              />
              <h3><Link className="signal-blog-link" href={path}>{title}</Link></h3>
              <p className="copy mt-2">{description}</p>
            </article>
          ))}
        </div>
        <Link className="text-link mt-6" href="/blog/">View all insights</Link>
      </div>
    </section>
    <section className="section home-service-areas" aria-labelledby="home-service-areas-title">
      <div className="shell">
        <h2 id="home-service-areas-title">Areas We Serve Across Bengaluru</h2>
        <p className="copy">Explore digital marketing guidance for your area.</p>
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
    <JsonLd data={localBusinessSchema()} />
    {reviewSchemas(verifiedTestimonials).map(review => <JsonLd key={review["@id"]} data={review} />)}
    <ContactSection />
  </div>;
}
