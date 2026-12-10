import { notFound } from "next/navigation";
import { hebbalContent, locationPath, serviceAreas } from "@/data/locations";
import { locationContent } from "@/data/location-content";
import { pageMetadata } from "@/lib/seo";
import { LocationDetail } from "../location-detail";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceAreas.map(({ slug }) => ({ slug }));
}

async function findArea(params: Props["params"]) {
  const { slug } = await params;
  return serviceAreas.find(area => area.slug === slug) ?? notFound();
}

const searchMetadata: Record<string, readonly [title: string, description: string]> = {
  "/locations/hebbal/": [
    "Digital Marketing Agency in Hebbal | ORTIX DIGITAL",
    "Get local SEO, Google Ads and website support for your Hebbal business. Help customers find you, request an appointment or arrange a local site visit.",
  ],
  "/locations/whitefield/": [
    "Digital Marketing Agency in Whitefield | ORTIX DIGITAL",
    "Reach office and residential customers in Whitefield with targeted ads, quote pages and lead routing that sends each enquiry to the right team.",
  ],
  "/locations/indiranagar/": [
    "Digital Marketing Agency in Indiranagar | ORTIX DIGITAL",
    "Help customers in Indiranagar find current offers, book appointments or plan a visit with social media campaigns and mobile-friendly booking pages.",
  ],
  "/locations/hsr-layout/": [
    "Digital Marketing Agency in HSR Layout | ORTIX DIGITAL",
    "Reach customers in the HSR Layout sectors you serve. Use paid ads, enquiry forms and WhatsApp automation to check coverage by sector or PIN code.",
  ],
  "/locations/electronic-city/": [
    "Digital Marketing in Electronic City | ORTIX DIGITAL",
    "Run ads for the Electronic City phases you serve and use enquiry pages that explain availability and collect the details your team needs to book work.",
  ],
  "/locations/koramangala/": [
    "Digital Marketing Agency in Koramangala | ORTIX DIGITAL",
    "Help Koramangala customers choose the right branch for bookings, orders or pickup. Explore local SEO, targeted ads and branch-specific enquiry flows.",
  ],
  "/locations/manyata-tech-park/": [
    "Digital Marketing Near Manyata Tech Park | ORTIX DIGITAL",
    "Reach businesses near Manyata Tech Park with Google Ads, quote pages and CRM workflows that capture onsite contacts and access details for visits.",
  ],
};

export async function generateMetadata({ params }: Props) {
  const area = await findArea(params);
  const path = locationPath(area.slug);
  const [title, description] = searchMetadata[path];
  return pageMetadata(title, description, path);
}

export default async function LocationPage({ params }: Props) {
  const area = await findArea(params);
  const content = area.slug === "hebbal" ? hebbalContent : locationContent[area.slug];
  return <LocationDetail area={area} title={content.title} description={area.description} heading={area.heading} checklist={area.checklist} featured={area.featured} content={content} />;
}
