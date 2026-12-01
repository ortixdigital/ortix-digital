import { notFound } from "next/navigation";
import { locationPath, serviceAreas } from "@/data/locations";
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

export async function generateMetadata({ params }: Props) {
  const area = await findArea(params);
  const title = `Digital Marketing in ${area.name}, Bangalore | ORTIX DIGITAL`;
  return pageMetadata(title.length <= 60 ? title : `Digital Marketing in ${area.name} | ORTIX DIGITAL`, area.description, locationPath(area.slug));
}

export default async function LocationPage({ params }: Props) {
  const area = await findArea(params);
  return <LocationDetail area={area} title={"Digital Marketing in " + area.name} description={area.description} heading={area.heading} checklist={area.checklist} featured={area.featured} />;
}
