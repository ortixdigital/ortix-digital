import { locationPath, yelahanka } from "@/data/locations";
import { locationContent } from "@/data/location-content";
import { pageMetadata } from "@/lib/seo";
import { LocationDetail } from "../location-detail";

const path = locationPath(yelahanka.slug);
const content = locationContent.yelahanka;
const title = content.title;
const description = "Ortix Digital helps Yelahanka businesses improve local search visibility, reach nearby customers with paid ads and make it easier for people to enquire online.";
export const metadata = pageMetadata(title + " | Ortix", description, path);

const checklist = [
  ["Check your Google listing", "If your business is eligible for a Google Business Profile, check that its phone number, opening hours and website match the information customers see on your site."],
  ["Make visits easy to plan", "Show directions and appointment details if customers visit you. If you travel to them, explain which parts of Yelahanka you cover and ask for a pin code before booking."],
  ["Test your enquiry flow", "Open your site on a phone and try calling or submitting a test enquiry. Check that your team receives it and can tell what service the customer needs."],
] as const;

const featured = [
  ["seo", "Improve how customers find your business and understand your services in local search."],
  ["google-ads", "Reach people actively searching for services in the areas your team can cover."],
  ["website-development", "Give nearby customers one place to check opening hours, get directions and request an appointment."],
] as const;

export default function YelahankaPage() {
  return <LocationDetail area={yelahanka} title={title} description={description} heading="Help nearby customers find you" checklist={checklist} featured={featured} content={content} office />;
}
