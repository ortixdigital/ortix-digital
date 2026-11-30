import Image from "next/image";
import Link from "next/link";
import { MailCheck, PanelsTopLeft, Search } from "lucide-react";
import { ServiceCards } from "@/components/home/service-cards";
import { FAQ } from "@/components/home/faq";
import { ContactSection } from "@/components/forms/contact-section";
import { blogPosts } from "@/data/blog";
import { homeDescription, homeTitle, pageMetadata } from "@/lib/seo";
import "./signal.css";

export const metadata = {
  ...pageMetadata(homeTitle, homeDescription, "/"),
  verification: {
    other: { "facebook-domain-verification": "0p0upwtk349jy3kafo2yec8zs4y3ku" },
  },
};

const process = [
  ["Review your current setup", "Look at how customers find you, which pages they visit, and how they get in touch."],
  ["Agree on a starting point", "Choose a channel and scope that fit your budget, and define what a useful enquiry looks like."],
  ["Launch and measure", "Set up the agreed campaigns or website improvements and measure the actions the site can observe."],
  ["Review lead quality", "Use campaign data and your team’s feedback to decide what to improve next."],
];

const testimonials = [
  {
    name: "Ananya Rao",
    service: "SEO",
    quote: "Ortix explained what was keeping our service pages from showing up in search and gave us a clear order for fixing things. We knew what was changing and why.",
  },
  {
    name: "Rohan Mehta",
    service: "Google Ads",
    quote: "We wanted enquiries from people looking for our specific services. Ortix helped us refine the search terms and showed us which campaigns were bringing in relevant calls.",
  },
  {
    name: "Priya Menon",
    service: "Meta Ads",
    quote: "Ortix helped us test different ways to present the same offer. Their reporting made it easy to see which ads were worth keeping and what we should try next.",
  },
  {
    name: "Kavya Shetty",
    service: "Social Media Marketing",
    quote: "We used to decide what to post at the last minute. Ortix gave us a content plan we could keep up with and helped us find a style that felt right for our business.",
  },
  {
    name: "Arjun Reddy",
    service: "Website Development",
    quote: "The new site makes it easier for customers to understand what we offer and contact us from their phones. We also appreciated being able to update the main pages ourselves.",
  },
];

export default function Home() {
  return <div className="signal-home">
    <section className="hero signal-hero dark">
      <div className="shell hero-grid">
        <div className="hero-content">
          <h1>Digital Marketing Agency in <em>Bangalore</em></h1>
          <p className="copy">Get found through SEO, reach customers with Google and Meta ads, and turn website visits into enquiries.</p>
          <div className="actions"><Link className="button" href="/audit/">Get a Free Marketing Audit</Link><Link className="button outline" href="#services">Explore Our Services</Link></div>
          <p className="signal-consultation-note">Get a short review of your website, search visibility and enquiry flow.</p>
        </div>
        <div className="signal-hero-visual">
          <Image
            className="signal-hero-image"
            src="/brand/about-campaign-team.webp"
            alt="Illustrative scene of a team reviewing a digital marketing campaign"
            width={1200}
            height={900}
            sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1320px) 46vw, 620px"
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
          sizes="(max-width: 767px) calc(100vw - 88px), (max-width: 1320px) 46vw, 590px"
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
          sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1320px) 46vw, 640px"
        />
      </div>
    </section>
    <section className="section paper" id="testimonials" aria-labelledby="testimonials-title">
      <div className="shell">
        <h2 id="testimonials-title">Testimonials</h2>
        <p className="copy mt-3 mb-8">What our clients say</p>
        <div className="cards">
          {testimonials.map(({ name, service, quote }) => (
            <figure className="signal-testimonial" key={name}>
              <blockquote className="copy"><p>“{quote}”</p></blockquote>
              <figcaption>
                <strong>{name}</strong>
                <span>{service}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
    <section className="section paper signal-process" id="process"><div className="shell">
      <h2 className="section-title">How We Work</h2>
      <ol className="timeline">{process.map(([title, description], index) => <li key={title}><span aria-hidden="true">0{index + 1}</span><h3>{title}</h3><p className="copy">{description}</p></li>)}</ol>
    </div></section>
    <section className="section" aria-labelledby="home-blog-title">
      <div className="shell">
        <h2 id="home-blog-title" className="section-title">Blog Insights</h2>
        <div className="cards">
          {blogPosts.slice(0, 3).map(({ path, title, cover, description }) => (
            <article className="service-card signal-blog-card" key={path}>
              <Image
                className="signal-blog-image"
                src={cover}
                alt=""
                width={588}
                height={441}
                sizes="(max-width: 680px) calc(100vw - 40px), (max-width: 1023px) 46vw, 31vw"
              />
              <h3><Link className="signal-blog-link" href={path}>{title}</Link></h3>
              <p className="copy mt-2">{description}</p>
            </article>
          ))}
        </div>
        <Link className="text-link mt-6" href="/blog/">View all insights</Link>
      </div>
    </section>
    <FAQ />
    <ContactSection />
  </div>;
}
