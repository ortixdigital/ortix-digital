import { Breadcrumbs } from "@/components/layout/inner-page";
import { JsonLd } from "@/components/JsonLd";
import { ArrowDown, ArrowRight, Headset, PenTool, Search } from "lucide-react";
import Image from "next/image";
import { businessEmail } from "@/lib/business";
import { pageMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";
import "./careers.css";

const path = "/careers/";
const description = "Explore career opportunities at Ortix Digital in Bangalore, including SEO, telecalling and graphic design. View listed roles and application details.";
const pageName = "Digital Marketing Careers in Bangalore | Ortix Digital";
const openings = [
  { title: "SEO Specialist", Icon: Search },
  { title: "Telecaller", Icon: Headset },
  { title: "Graphic Designer", Icon: PenTool },
] as const;

const applicationSteps = [
  { title: "Pick a role", description: "Select Apply Now beside the opening. It starts an email draft with the job title in the subject." },
  { title: "Introduce yourself", description: "Attach your CV and add a short note about why you’re interested in the role." },
  { title: "Share a sample if you have one", description: "A class project, freelance example, or personal project is fine. Include a link and briefly explain what you did." },
] as const;

export const metadata = pageMetadata(pageName, description, path, false, {
  src: "/brand/careers-studio.webp",
  width: 1320,
  height: 880,
  alt: "Illustration of colleagues reviewing design work in a studio",
});

export default function CareersPage() {
  return <>
    <JsonLd data={webPageSchema(path, pageName, description)} />
    <section className="careers-hero" aria-labelledby="careers-title">
      <div className="shell careers-hero-grid">
        <div className="careers-hero-copy">
          <Breadcrumbs current={{ label: "Careers", href: path }} />
          <p className="kicker brand-label">Careers at Ortix Digital</p>
          <h1 id="careers-title">Start your career with <em>Ortix Digital in Bangalore.</em></h1>
          <p className="copy">Explore entry-level openings in SEO, telecalling and graphic design. Choose a role to see how to apply and what you can share with your CV.</p>
          <a className="button" href="#current-openings">
            View Open Roles <ArrowDown size={18} aria-hidden="true" />
          </a>
        </div>
        <Image
          className="careers-hero-image"
          src="/brand/careers-studio.webp"
          alt="Illustrative scene of three colleagues reviewing design work in a studio"
          title="Design team reviewing creative work"
          width={1320}
          height={880}
          sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1320px) calc(50vw - 21px), 635px"
          quality={65}
          preload
        />
      </div>
    </section>
    <section className="section careers-listing" id="current-openings" aria-labelledby="careers-openings-title">
      <div className="shell">
        <p className="kicker">Current Openings</p>
        <h2 className="section-title" id="careers-openings-title">Find your <em>first role.</em></h2>
        <ul className="careers-openings" role="list">
          {openings.map(({ title, Icon }) => (
            <li className="careers-opening" key={title}>
              <span className="careers-role-icon"><Icon size={23} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p className="careers-experience">Open to Freshers</p>
              <a
                className="button outline"
                href={`mailto:${businessEmail}?subject=${encodeURIComponent(`Application for ${title}`)}`}
                aria-label={`Apply for ${title} by email`}
              >
                Apply Now <ArrowRight size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
    <section className="section careers-apply" id="how-to-apply" aria-labelledby="careers-apply-title">
      <div className="shell">
        <p className="kicker">How to Apply</p>
        <h2 className="section-title" id="careers-apply-title">Send your CV. <em>Show us what you can do.</em></h2>
        <div className="careers-apply-grid">
          <ol className="careers-apply-steps" role="list">
            {applicationSteps.map(({ title, description }, index) => (
              <li key={title}>
                <span className="careers-step-number" aria-hidden="true">0{index + 1}</span>
                <div><h3>{title}</h3><p className="copy">{description}</p></div>
              </li>
            ))}
          </ol>
          <div className="careers-apply-samples">
            <h3>What to share</h3>
            <dl>
              <div><dt>SEO Specialist</dt><dd>A keyword plan or a page review.</dd></div>
              <div><dt>Telecaller</dt><dd>An example of how you’d follow up on an enquiry.</dd></div>
              <div><dt>Graphic Designer</dt><dd>A portfolio link or a few designs you can discuss.</dd></div>
            </dl>
            <p className="copy">If your email app doesn’t open, send your CV to <a href={`mailto:${businessEmail}`}>{businessEmail}</a> with the role in the subject line.</p>
          </div>
        </div>
      </div>
    </section>
  </>;
}
