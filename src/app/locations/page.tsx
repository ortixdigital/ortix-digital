import { ArrowUpRight, MapPin } from "lucide-react";
import Link from "next/link";
import { InnerHero } from "@/components/layout/inner-page";
import { JsonLd } from "@/components/JsonLd";
import { hebbalContent, locationPath, locations, locationsPath, yelahanka } from "@/data/locations";
import { locationContent } from "@/data/location-content";
import { businessOpeningHours, officeAddress, officeDirectionsUrl } from "@/lib/business";
import { pageMetadata } from "@/lib/seo";
import { AreaDirectory } from "./area-directory";
import { itemListSchema, schemaEntityRef, webPageSchema } from "@/lib/schema";

const description = "Explore Ortix Digital’s marketing services across eight Bangalore areas. Find local SEO, advertising and website support or visit our Yelahanka New Town office.";
const pageName = "Bangalore Digital Marketing Service Areas | Ortix Digital";
const locationItems = locations.map(({ slug, name }) => ({
  name,
  path: locationPath(slug),
  fragment: "location-service",
}));
export const metadata = pageMetadata(pageName, description, locationsPath);

const summaries = {
  "electronic-city": "Help industrial buyers find technical specifications and request a quote from your manufacturing or engineering team.",
  hebbal: "Turn calls and ad clicks into clinic appointments, consultations and property site visits.",
  "hsr-layout": "Test a startup launch, compare campaign offers and see which free trials become paid accounts.",
  indiranagar: "Connect social campaigns to restaurant reservations, salon appointments and boutique visits.",
  koramangala: "Bring first-time buyers back to your café or online store with timely follow-ups and repeat orders.",
  "manyata-tech-park": "Reach corporate teams near the park and follow B2B enquiries from the first brief to a proposal.",
  whitefield: "Show software and IT buyers how your solution works, then track demo requests and sales conversations.",
  yelahanka: "Help nearby customers find your business on Google Maps, check your hours and get in touch.",
} satisfies Record<typeof locations[number]["slug"], string>;

const areas = locations.map(({ slug, name }) => {
  const content = slug === "hebbal" ? hebbalContent : locationContent[slug];
  return {
    name, href: locationPath(slug), summary: summaries[slug], office: slug === yelahanka.slug,
    industries: content.industries.map(([industry]) => industry),
  };
}).sort((a, b) => a.name.localeCompare(b.name, "en"));

export default function LocationsPage() {
  return <div className="location-directory">
    <JsonLd data={webPageSchema(locationsPath, pageName, description, {
      pageTypes: ["CollectionPage"],
      mainEntity: schemaEntityRef(locationsPath, "itemlist"),
    })} />
    <JsonLd data={itemListSchema(locationsPath, locationItems)} />
    <InnerHero
      title={<>Digital marketing <em>across Bangalore</em></>}
      description="Explore how businesses across Bengaluru attract customers, from a café’s first reservation to a software company’s next demo."
      current={{ label: "Locations", href: locationsPath }}
      visual={<aside className="directory-office" aria-label="Office information">
        <p><MapPin size={18} aria-hidden="true" /> Our office</p>
        <strong>Yelahanka New Town</strong>
        {officeAddress && <address>{officeAddress}</address>}
        {businessOpeningHours && <span>{businessOpeningHours.label}</span>}
        {officeDirectionsUrl && <a href={officeDirectionsUrl}>Open in Google Maps <ArrowUpRight size={17} aria-hidden="true" /></a>}
      </aside>}
    />
    <section className="shell directory-list" aria-labelledby="area-title">
      <AreaDirectory areas={areas} />
      <div className="directory-contact">
        <div>
          <h2>Outside these areas?</h2>
          <p>Tell us where you work and which customers you want to reach.</p>
        </div>
        <Link href="/contact/#enquiry-title" className="button">Discuss your business <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </div>
    </section>
  </div>;
}
