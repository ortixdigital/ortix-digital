import { notFound } from "next/navigation";
import { hebbalContent, locationPath, serviceAreas } from "@/data/locations";
import { locationContent } from "@/data/location-content";
import { pageMetadata } from "@/lib/seo";
import { locationServiceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { LocationDetail } from "../location-detail";
import "./service-areas.css";
import "./whitefield.css";
import "./indiranagar.css";
import { HsrLaunchGuide } from "./hsr-launch-guide";
import "./electronic-city.css";
import "./manyata.css";
import { RepeatPurchase } from "./repeat-purchase";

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
        title={<>Digital Marketing Agency {preposition} <em>{area.name}</em></>}
        heroPanel={area.slug === "manyata-tech-park" ? (
          <aside className="manyata-brief" aria-label="Example corporate training brief">
            <span>Sample brief · Corporate training</span>
            <blockquote>“Can you train 60 new managers across two shifts near Manyata?”</blockquote>
            <ol>
              <li><strong>HR</strong> agrees on the learning goals.</li>
              <li><strong>Operations</strong> confirms the two time slots.</li>
              <li><strong>Procurement</strong> requests a price per batch.</li>
            </ol>
          </aside>
        ) : area.slug === "koramangala" ? <RepeatPurchase /> : area.slug === "electronic-city" ? (
          <aside className="ec-rfq" aria-label="Example request for quotation">
            <p>Sample request for quotation</p>
            <strong>Aluminium enclosures</strong>
            <dl>
              <div><dt>First order</dt><dd>10 prototypes</dd></div>
              <div><dt>Production</dt><dd>500 units after approval</dd></div>
              <div><dt>Delivery</dt><dd>Electronic City, Phase 2</dd></div>
            </dl>
            <blockquote>“Can you confirm the lead time and quote both quantities separately?”</blockquote>
          </aside>
        ) : area.slug === "hsr-layout" ? <HsrLaunchGuide /> : area.slug === "indiranagar" ? (
          <aside className="indiranagar-campaign" aria-label="Sample café campaign">
            <span>Sample campaign · Indiranagar</span>
            <p>Sunday brunch <em>on 12th Main</em></p>
            <dl>
              <div><dt>Show</dt><dd>A reel of the weekend menu</dd></div>
              <div><dt>Invite</dt><dd>Choose a table and time</dd></div>
              <div><dt>Measure</dt><dd>Reservations and guests seated</dd></div>
            </dl>
          </aside>
        ) : area.slug === "whitefield" ? (
          <aside className="whitefield-brief" aria-label="Example of a corporate enquiry">
            <p>Sample project enquiry</p>
            <blockquote>“We’re opening a 60-seat office near ITPL. Can you quote for a fit-out before July?”</blockquote>
            <dl>
              <div><dt>Buyer</dt><dd>Facilities manager</dd></div>
              <div><dt>Next step</dt><dd>Request a floor plan</dd></div>
              <div><dt>Track</dt><dd>Site survey → Proposal</dd></div>
            </dl>
          </aside>
        ) : area.slug === "hebbal" && (
          <aside className="hebbal-outcomes" aria-labelledby="hebbal-outcomes-title">
            <p id="hebbal-outcomes-title">The outcomes that matter to your business.</p>
            <dl>
              {hebbalContent.outcomes.map(([industry, action]) => (
                <div key={industry}><dt>{industry}</dt><dd>{action}</dd></div>
              ))}
            </dl>
          </aside>
        )}
        description={area.description}
        heading={area.heading}
        checklist={area.checklist}
        featured={area.featured}
        content={content}
      />
    </>
  );
}
