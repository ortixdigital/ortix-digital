import Image from "next/image";
import type { Work } from "@/data/client-work";
import { siteConfig } from "@/lib/siteConfig";
import "./client-work.css";

export function workServiceName(service: Work["scope"][number]["service"]) {
  return service === "paid-ads" ? "Paid Advertising" : siteConfig.services.find(item => item.id === service)?.name;
}

export function WorkVisual({ work, sizes, preload = false }: { work: Work; sizes: string; preload?: boolean }) {
  return <figure className="work-visual">
    <Image src={`/brand/portfolio/${work.id}.webp`} alt={work.imageAlt} title={work.name} width={960} height={720} sizes={sizes} preload={preload} />
  </figure>;
}
