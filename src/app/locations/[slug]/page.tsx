import { notFound } from "next/navigation";
import { hebbalContent, locationPath, serviceAreas } from "@/data/locations";
import { locationContent } from "@/data/location-content";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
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

export async function generateMetadata({ params }: Props) {
  const area = await findArea(params);
  const content = area.slug === "hebbal" ? hebbalContent : locationContent[area.slug];
  const location = area.slug === "manyata-tech-park" ? "near Manyata Tech Park" : `in ${area.name}, Bangalore`;
  const brandedTitle = `Digital Marketing ${location} | ${siteConfig.siteName}`;
  return pageMetadata(brandedTitle.length <= 60 ? brandedTitle : content.title, area.description, locationPath(area.slug));
}

export default async function LocationPage({ params }: Props) {
  const area = await findArea(params);
  const content = area.slug === "hebbal" ? hebbalContent : locationContent[area.slug];
  return <LocationDetail area={area} title={content.title} description={area.description} heading={area.heading} checklist={area.checklist} featured={area.featured} content={content} />;
}
