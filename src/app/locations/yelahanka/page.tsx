import { locationPath, yelahanka } from "@/data/locations";
import { locationContent } from "@/data/location-content";
import { pageMetadata } from "@/lib/seo";
import { LocationDetail } from "../location-detail";

const path = locationPath(yelahanka.slug);
const content = locationContent.yelahanka;
const title = content.title;
const description = "Ortix Digital is a digital marketing company in Yelahanka New Town. Explore local SEO, paid ads and websites, and find our Bengaluru office details.";
export const metadata = pageMetadata("Digital Marketing Agency in Yelahanka | ORTIX DIGITAL", description, path);

const checklist = [
  ["Review how people discover you", "Look at which services customers can find in Google Search. If you have a Google Business Profile, include Maps visibility and listing details in the review."],
  ["Check where your ad budget goes", "If you already run ads, compare search terms and targeting with the calls, quotes and bookings you actually want."],
  ["Test what happens after a click", "Try calling, messaging or submitting a test enquiry from a phone. Check who receives it and what they need to follow up."],
] as const;

const featured = [
  ["seo", "Improve the service pages customers find in Google Search and review Maps visibility where it matters."],
  ["google-ads", "Reach people searching for services you offer and use enquiry quality to refine the campaign."],
  ["website-development", "Build clear mobile service pages with a direct path to a call, WhatsApp enquiry or booking."],
] as const;

export default function YelahankaPage() {
  return <LocationDetail area={yelahanka} title={title} description={description} heading="What we check in your free marketing audit" checklist={checklist} featured={featured} content={content} office />;
}
