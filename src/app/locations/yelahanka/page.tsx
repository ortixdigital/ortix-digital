import { locationPath, yelahanka, type AreaChecklist, type AreaService } from "@/data/locations";
import { locationContent } from "@/data/location-content";
import { pageMetadata } from "@/lib/seo";
import { locationServiceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { LocationDetail } from "../location-detail";

const path = locationPath(yelahanka.slug);
const content = locationContent.yelahanka;
const heroDescription = yelahanka.description;
const description = "ORTIX DIGITAL in Yelahanka offers SEO, Google Ads, Meta Ads, social media, website development and branding. Get a free marketing audit.";
export const metadata = pageMetadata("Digital Marketing Agency in Yelahanka | ORTIX DIGITAL", description, path);

const checklist = [
  [
    "Understand your business",
    "Discuss your products, customers and objectives to identify the digital growth opportunities that matter."
  ],
  [
    "Review your digital presence",
    "Assess your website, search visibility, business listing, social profiles and existing campaigns where access is available."
  ],
  [
    "Recommend a growth strategy",
    "Identify priority improvements and suitable channels based on your goals, competition and budget."
  ]
] as const satisfies readonly AreaChecklist[];

const featured = [
  [
    "seo",
    "Improve relevant search visibility through technical SEO, useful service pages and local optimization for your genuine business presence."
  ],
  [
    "google-ads",
    "Reach people actively looking for your services using targeted search campaigns, optimized landing pages and conversion tracking."
  ],
  [
    "website-development",
    "Build a responsive, search-friendly website that explains your value and makes it easy to enquire, call or book."
  ]
] as const satisfies readonly AreaService[];

export default function YelahankaPage() {
  return (
    <>
      <JsonLd data={locationServiceSchema(path, yelahanka.name, heroDescription)} />
      <LocationDetail
        area={yelahanka}
        title={<>Digital Marketing Agency in <em>Yelahanka, Bangalore</em></>}
        description={heroDescription}
        heading="Your growth starts with the right strategy."
        checklist={checklist}
        featured={featured}
        content={content}
        office
      />
    </>
  );
}
