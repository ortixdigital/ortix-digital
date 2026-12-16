import { MapPin } from "lucide-react";
import Link from "next/link";
import { InnerHero } from "@/components/layout/inner-page";
import { locationPath, locations, locationsPath } from "@/data/locations";
import { pageMetadata } from "@/lib/seo";

const description = "Explore ORTIX DIGITAL's digital marketing service areas across Bangalore, from local SEO and advertising to websites, social media and branding.";
export const metadata = pageMetadata("Bangalore Digital Marketing Service Areas | ORTIX DIGITAL", description, locationsPath);

const areaSummaries: Record<string, string> = {
  "yelahanka": "Local SEO, digital advertising and websites for businesses near our Yelahanka New Town office.",
  "hebbal": "Lead generation, local SEO and appointment-focused campaigns for Hebbal businesses.",
  "whitefield": "B2B visibility, professional websites and sales-oriented lead tracking in Whitefield.",
  "indiranagar": "Creative branding, social media and campaigns for Indiranagar lifestyle businesses.",
  "hsr-layout": "Startup launch strategy, creative testing and growth-ready websites in HSR Layout.",
  "electronic-city": "Technical SEO, industrial lead generation and professional websites for Electronic City.",
  "koramangala": "Customer acquisition, creative marketing and retention for Koramangala brands.",
  "manyata-tech-park": "Corporate lead generation, professional websites and CRM workflows near Manyata Tech Park."
};

export default function LocationsPage() {
  return <>
    <InnerHero title="Digital Marketing Across Bangalore" description="Choose an area to explore digital marketing solutions tailored to the needs of businesses across Bengaluru." current={{ label: "Locations", href: locationsPath }} />
    <section className="section location-directory"><div className="shell">
      <p className="kicker">Bengaluru service areas</p>
      <h2 className="section-title">Local expertise, digital growth.</h2>
      <p className="copy mb-6">Discover relevant marketing strategies, recommended services and business opportunities across the areas we serve.</p>
      <div className="cards">{locations.map(({ slug, name }) => <article className="service-card location-card" key={slug}>
        <span className="location-card-pin"><MapPin size={22} aria-hidden="true" /></span>
        <h3>{name}</h3>
        <p className="copy">{areaSummaries[slug] ?? `Explore digital marketing for businesses in ${name}.`}</p>
        <Link className="text-link" href={locationPath(slug)}>Digital marketing {slug === "manyata-tech-park" ? "near" : "in"} {name}</Link>
      </article>)}</div>
    </div></section>
  </>;
}
