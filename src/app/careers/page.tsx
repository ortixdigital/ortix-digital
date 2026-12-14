import { Breadcrumbs } from "@/components/layout/inner-page";
import { ArrowDown, ArrowRight } from "lucide-react";
import Image from "next/image";
import { businessEmail } from "@/lib/business";
import { pageMetadata } from "@/lib/seo";
import "./careers.css";

const path = "/careers/";
const title = "Careers at Ortix Digital";
const description = "Explore career opportunities at Ortix Digital in Bangalore, including SEO, telecalling and graphic design. View listed roles and application details.";
const openings = ["SEO Specialist", "Telecaller", "Graphic Designer"] as const;

export const metadata = pageMetadata("Digital Marketing Careers in Bangalore | ORTIX DIGITAL", description, path, false, {
  src: "/brand/careers-studio.webp",
  width: 1320,
  height: 880,
  alt: "Illustration of colleagues reviewing design work in a studio",
});

export default function CareersPage() {
  return <>
    <section className="careers-hero" aria-labelledby="careers-title">
      <div className="shell careers-hero-grid">
        <div className="careers-hero-copy">
          <Breadcrumbs current={{ label: "Careers", href: path }} />
          <h1 id="careers-title">{title}</h1>
          <p className="copy">Explore entry-level roles in SEO, client communication, and graphic design.</p>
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
    <section className="section careers-listing" aria-labelledby="current-openings">
      <div className="shell">
        <h2 id="current-openings">Current Openings</h2>
        <table aria-labelledby="current-openings">
          <thead>
            <tr><th scope="col">Job Title</th><th scope="col">Experience</th><th scope="col">Apply</th></tr>
          </thead>
          <tbody>
            {openings.map(role => (
              <tr key={role}>
                <th scope="row">{role}</th>
                <td>Fresher</td>
                <td>
                  <a
                    className="button outline"
                    href={`mailto:${businessEmail}?subject=${encodeURIComponent(`Application for ${role}`)}`}
                    aria-label={`Apply for ${role} by email`}
                  >
                    Apply Now <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
    <section className="section paper" aria-labelledby="careers-apply-title">
      <div className="shell split">
        <h2 id="careers-apply-title">How to apply</h2>
        <div className="prose-site copy">
          <p>Choose a role and select <strong>Apply Now</strong>. The button opens an email with the role in the subject line. Attach your CV and add a short note about why the role interests you.</p>
          <p>Class projects, freelance work or personal practice can help show what you can do. If you have a relevant sample, include a link and briefly explain your part in the work.</p>
          <ul>
            <li><strong>SEO Specialist:</strong> A keyword plan, page review or short audit.</li>
            <li><strong>Telecaller:</strong> A short introduction or an example of how you’d follow up on an enquiry.</li>
            <li><strong>Graphic Designer:</strong> A portfolio link or a few designs you can discuss.</li>
          </ul>
          <p className="mt-4">If the button doesn’t open your email app, send your application to <a className="underline" href={`mailto:${businessEmail}`}>{businessEmail}</a> and include the role in the subject line.</p>
        </div>
      </div>
    </section>
  </>;
}
