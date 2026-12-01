import { siteConfig } from "./siteConfig";

const configuredEmail = process.env.BUSINESS_EMAIL?.trim();
const configuredPhone = process.env.BUSINESS_PHONE?.trim();
const configuredWhatsAppPhone = process.env.BUSINESS_WHATSAPP_PHONE?.trim();
const internationalPhone = /^\+[1-9]\d{7,14}$/;

export const legalContactEmail = siteConfig.email;

export const businessEmail = configuredEmail && /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(configuredEmail) ? configuredEmail : legalContactEmail;
export const businessPhone = configuredPhone && internationalPhone.test(configuredPhone) ? configuredPhone : siteConfig.phone;
export const businessPhoneLabel = businessPhone.replace(/^\+91(\d{10})$/, "+91 $1");

const whatsappPhone = configuredWhatsAppPhone && internationalPhone.test(configuredWhatsAppPhone) ? configuredWhatsAppPhone : siteConfig.whatsAppPhone;
export const businessWhatsAppUrl = `https://wa.me/${whatsappPhone.slice(1)}`;

function fullGoogleProfile(value: string) {
  const href = value.trim();
  if (!URL.canParse(href)) return undefined;
  const url = new URL(href);
  const googleHost = /^(?:(?:www|maps)\.)?google\.(?:com|co\.in)$/.test(url.hostname);
  const listing = url.pathname.startsWith("/maps/place/") ||
    ["cid", "ludocid", "kgmid", "query_place_id"].some(key => url.searchParams.has(key));
  return googleHost && listing && url.protocol === "https:" && !url.username && !url.password ? url.href : undefined;
}

export const googleBusinessProfile = fullGoogleProfile(process.env.BUSINESS_GOOGLE_PROFILE_URL ?? "") ??
  fullGoogleProfile(siteConfig.social.googleBusinessProfile);

const profileSettings = [
  ["Google Business Profile", googleBusinessProfile],
  ["Instagram", process.env.BUSINESS_INSTAGRAM_URL ?? siteConfig.social.instagram],
  ["Facebook", process.env.BUSINESS_FACEBOOK_URL ?? siteConfig.social.facebook],
  ["LinkedIn", process.env.BUSINESS_LINKEDIN_URL ?? siteConfig.social.linkedin],
  ["YouTube", process.env.BUSINESS_YOUTUBE_URL ?? siteConfig.social.youtube],
] as const;

export const businessProfileLinks = profileSettings.flatMap(([label, value]) => {
  const href = value?.trim();
  if (!href || !URL.canParse(href)) return [];
  const url = new URL(href);
  return url.protocol === "https:" && !url.username && !url.password
    ? [{ label, href: url.href }]
    : [];
});

const { streetAddress, locality, region, postalCode, country } = siteConfig.address;
const addressFields = [streetAddress, locality, region, postalCode, country];
export const officeAddress = addressFields.every(value => value.trim() && !value.includes("TODO_REPLACE"))
  ? [streetAddress.replace(/\s*\n\s*/g, ", "), locality, `${region} ${postalCode}`, country].join(", ")
  : undefined;

export const officeDirectionsUrl = googleBusinessProfile;

const dayNames = { Mo: "Monday", Tu: "Tuesday", We: "Wednesday", Th: "Thursday", Fr: "Friday", Sa: "Saturday", Su: "Sunday" };
const clock = new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", hour: "numeric", minute: "2-digit", hour12: true });

function openingHours(hours: { days: string; opens: string; closes: string } | string) {
  if (typeof hours === "string" || Object.values(hours).some(value => !value || value.includes("TODO_REPLACE"))) return undefined;
  const [first, last] = hours.days.split("-") as (keyof typeof dayNames)[];
  const days = last ? `${dayNames[first]}–${dayNames[last]}` : dayNames[first];
  const format = (time: string) => clock.format(new Date(`2000-01-01T${time}:00Z`)).toUpperCase();
  return { ...hours, label: `${days}, ${format(hours.opens)}–${format(hours.closes)} IST` };
}

export const businessOpeningHours = openingHours(siteConfig.openingHours);
