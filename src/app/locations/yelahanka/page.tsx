import { locationPath, yelahanka, type AreaChecklist, type AreaService } from "@/data/locations";
import { locationContent } from "@/data/location-content";
import { pageMetadata } from "@/lib/seo";
import { locationServiceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { LocationDetail } from "../location-detail";
import { ArrowUpRight, MapPin } from "lucide-react";
import { officeAddress, businessOpeningHours, googleBusinessProfile } from "@/lib/business";
import "./yelahanka.css";

const path = locationPath(yelahanka.slug);
const content = locationContent.yelahanka;
const heroDescription = "Based in Yelahanka New Town, Bengaluru, we help local businesses get discovered on Google, attract relevant customers and turn website visits into enquiries.";
const description = "ORTIX DIGITAL in Yelahanka New Town offers SEO, Google Ads, Meta Ads, social media, website development and branding. Get a free marketing audit.";
export const metadata = pageMetadata("Digital Marketing Agency in Yelahanka | ORTIX DIGITAL", description, path);

const checklist = [
  [
    "Google Search and Maps",
    "We check how your business appears in local searches and whether your listing shows accurate hours, services and contact details."
  ],
  [
    "Website and enquiries",
    "We follow the steps a customer takes on a phone to call, send a WhatsApp message or book an appointment."
  ],
  [
    "Active ad campaigns",
    "If you share campaign data, we check which searches bring people to your site and whether you can track enquiries."
  ]
] as const satisfies readonly AreaChecklist[];

const featured = [
  [
    "seo",
    "We review your Google Business Profile and improve the pages customers find when they search for your services in Yelahanka.",
    "Get found nearby"
  ],
  [
    "google-ads",
    "We target searches in the areas you serve and track which ads lead to calls, forms and WhatsApp clicks.",
    "Reach people ready to enquire"
  ],
  [
    "website-development",
    "We build mobile-friendly service pages where visitors can compare options, check availability and request a booking.",
    "Make booking easier"
  ]
] as const satisfies readonly (readonly [...AreaService, goal: string])[];

export default function YelahankaPage() {
  return (
    <>
      <JsonLd data={locationServiceSchema(path, yelahanka.name, heroDescription)} />
      <LocationDetail
        area={yelahanka}
        title={<>Digital Marketing Agency in <em>Yelahanka</em></>}
        description={heroDescription}
        heading={<>Know what to <em>improve first.</em></>}
        checklist={checklist}
        featured={featured}
        content={content}
        office
        officePanel={
          <aside className="yelahanka-office" aria-label="Office location">
            <p><MapPin size={18} aria-hidden="true" /> Ortix Digital office</p>
            <strong>Yelahanka New Town</strong>
            {officeAddress && <address>{officeAddress}</address>}
            {businessOpeningHours && <span>{businessOpeningHours.label}</span>}
            {officeAddress && <a href={googleBusinessProfile ?? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(officeAddress)}`}>
              View on Google Maps <ArrowUpRight size={17} aria-hidden="true" />
            </a>}
          </aside>
        }
      />
    </>
  );
}
