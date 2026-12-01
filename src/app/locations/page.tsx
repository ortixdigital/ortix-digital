import { MapPin } from "lucide-react";
import Link from "next/link";
import { InnerHero } from "@/components/layout/inner-page";
import { locationPath, locations, locationsPath } from "@/data/locations";
import { pageMetadata } from "@/lib/seo";

const description = "Explore digital marketing guidance for Bangalore neighbourhoods. See how Ortix Digital approaches local search, advertising and enquiry paths across the city.";
export const metadata = pageMetadata("Digital Marketing Locations in Bangalore | ORTIX DIGITAL", description, locationsPath);

export default function LocationsPage() {
  return <>
    <InnerHero title="Digital Marketing Across Bangalore" description={description.replace("Bangalore", "Bengaluru")} current={{ label: "Locations", href: locationsPath }} />
    <section className="section location-directory"><div className="shell">
      <h2 className="section-title">Find your area</h2>
      <div className="cards">{locations.map(({ slug, name, description }) => <article className="service-card location-card" key={slug}>
        <span className="location-card-pin"><MapPin size={22} aria-hidden="true" /></span>
        <h3>{name}</h3>
        <p className="copy">{description}</p>
        <Link className="text-link" href={locationPath(slug)}>Digital marketing in {name}</Link>
      </article>)}</div>
    </div></section>
  </>;
}
