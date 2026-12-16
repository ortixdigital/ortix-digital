import { notFound } from "next/navigation";
import { hebbalContent, locationPath, serviceAreas } from "@/data/locations";
import { locationContent } from "@/data/location-content";
import { pageMetadata } from "@/lib/seo";
import { locationServiceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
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
  "hebbal": [
    "Digital Marketing Agency in Hebbal | ORTIX DIGITAL",
    "Grow your business in Hebbal with ORTIX DIGITAL's local SEO, Google Ads, Meta Ads and lead-generation strategies. Request a free marketing audit."
  ],
  "whitefield": [
    "Digital Marketing Agency in Whitefield | ORTIX DIGITAL",
    "ORTIX DIGITAL offers SEO, B2B digital marketing, website development and lead-generation solutions for growing businesses in Whitefield, Bengaluru."
  ],
  "indiranagar": [
    "Digital Marketing Agency in Indiranagar | ORTIX DIGITAL",
    "Grow your Indiranagar brand with ORTIX DIGITAL's social media marketing, Meta Ads, branding, creative design and digital marketing services."
  ],
  "hsr-layout": [
    "Digital Marketing Agency in HSR Layout | ORTIX DIGITAL",
    "Grow your startup in HSR Layout with ORTIX DIGITAL's performance marketing, SEO, branding and website development services. Request a free audit."
  ],
  "electronic-city": [
    "Digital Marketing Agency in Electronic City | ORTIX DIGITAL",
    "Digital marketing for technology and industrial businesses in Electronic City. Explore ORTIX DIGITAL's SEO, Google Ads and website services."
  ],
  "koramangala": [
    "Digital Marketing Agency in Koramangala | ORTIX DIGITAL",
    "ORTIX DIGITAL helps Koramangala businesses grow through performance marketing, social media, Meta Ads, branding and customer acquisition strategies."
  ],
  "manyata-tech-park": [
    "Digital Marketing near Manyata Tech Park | ORTIX DIGITAL",
    "Reach corporate customers near Manyata Tech Park with ORTIX DIGITAL's B2B digital marketing, Google Ads, website development and CRM solutions."
  ]
};

export async function generateMetadata({ params }: Props) {
  const area = await findArea(params);
  const path = locationPath(area.slug);
  const preposition = area.slug === "manyata-tech-park" ? "near" : "in";
  const [title, description] = searchMetadata[area.slug] ?? [
    `Digital Marketing Agency ${preposition} ${area.name} | ORTIX DIGITAL`,
    area.description,
  ];
  return pageMetadata(title, description, path);
}

export default async function LocationPage({ params }: Props) {
  const area = await findArea(params);
  const content = area.slug === "hebbal" ? hebbalContent : locationContent[area.slug];
  const preposition = area.slug === "manyata-tech-park" ? "near" : "in";
  return (
    <>
      <JsonLd data={locationServiceSchema(locationPath(area.slug), area.name, area.description)} />
      <LocationDetail
        area={area}
        title={<>Digital Marketing Agency {preposition} <em>{area.name}, Bangalore</em></>}
        description={area.description}
        heading={area.heading}
        checklist={area.checklist}
        featured={area.featured}
        content={content}
      />
    </>
  );
}
