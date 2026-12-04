import { MapPin } from "lucide-react";
import Link from "next/link";
import { InnerHero } from "@/components/layout/inner-page";
import { locationPath, locations, locationsPath } from "@/data/locations";
import { pageMetadata } from "@/lib/seo";

const description = "Explore digital marketing services across Bangalore. Find local SEO, paid ads and website advice for Yelahanka, Hebbal, Whitefield and other areas.";
export const metadata = pageMetadata("Digital Marketing Locations in Bangalore | ORTIX DIGITAL", description, locationsPath);

const areaSummaries = {
  yelahanka: "Help nearby customers find you, check what you offer and get in touch.",
  hebbal: "Turn more calls and messages into booked appointments or site visits.",
  whitefield: "Send office and home enquiries to the teams that can handle them.",
  indiranagar: "Help people see your latest offer, book a slot or plan a visit.",
  "hsr-layout": "Check the sector and PIN code before your team accepts a job.",
  "electronic-city": "Show where your team works and when it can visit each phase.",
  koramangala: "Send orders and bookings to the right branch.",
  "manyata-tech-park": "Get the details you need to quote for workplace jobs and arrange site access.",
} as const;

export default function LocationsPage() {
  return <>
    <InnerHero title="Digital Marketing Across Bangalore" description="Choose an area to see how Ortix Digital can help people find, contact and book with your business in Bengaluru." current={{ label: "Locations", href: locationsPath }} />
    <section className="section location-directory"><div className="shell">
      <h2 className="section-title">Find your area</h2>
      <div className="cards">{locations.map(({ slug, name }) => <article className="service-card location-card" key={slug}>
        <span className="location-card-pin"><MapPin size={22} aria-hidden="true" /></span>
        <h3>{name}</h3>
        <p className="copy">{areaSummaries[slug]}</p>
        <Link className="text-link" href={locationPath(slug)}>Digital marketing in {name}</Link>
      </article>)}</div>
    </div></section>
  </>;
}
