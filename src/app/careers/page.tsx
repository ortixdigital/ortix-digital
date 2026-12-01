import { Breadcrumbs } from "@/components/layout/inner-page";
import { ArrowDown, ArrowRight } from "lucide-react";
import Image from "next/image";
import { businessEmail } from "@/lib/business";
import { pageMetadata } from "@/lib/seo";
import "./careers.css";

const path = "/careers/";
const title = "Careers at Ortix Digital";
const description = "Explore entry-level careers at Ortix Digital in Bangalore. View SEO Specialist, Telecaller and Graphic Designer openings and learn how to apply by email.";
const openings = ["SEO Specialist", "Telecaller", "Graphic Designer"] as const;

export const metadata = pageMetadata("Digital Marketing Careers in Bangalore | ORTIX DIGITAL", description, path);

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
          width={1320}
          height={880}
          sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1320px) calc(50vw - 21px), 635px"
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
  </>;
}
