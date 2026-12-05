import { locationPath, yelahanka } from "@/data/locations";
import { locationContent } from "@/data/location-content";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import { LocationDetail } from "../location-detail";

const path = locationPath(yelahanka.slug);
const content = locationContent.yelahanka;
const title = content.title;
const description = "Looking for a digital marketing agency in Yelahanka? Get help with local SEO, Google Ads and website enquiries, or meet us at our New Town office.";
export const metadata = pageMetadata(`Digital Marketing in Yelahanka, Bangalore | ${siteConfig.siteName}`, description, path);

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
