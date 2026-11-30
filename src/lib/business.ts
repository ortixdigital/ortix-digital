const configuredEmail = process.env.BUSINESS_EMAIL?.trim();
const configuredPhone = process.env.BUSINESS_PHONE?.trim();
const configuredWhatsAppPhone = process.env.BUSINESS_WHATSAPP_PHONE?.trim();
const internationalPhone = /^\+[1-9]\d{7,14}$/;

export const legalContactEmail = "info@ortixdigital.com";

export const businessEmail = configuredEmail && /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(configuredEmail) ? configuredEmail : legalContactEmail;
export const businessPhone = configuredPhone && internationalPhone.test(configuredPhone) ? configuredPhone : "+917892182255";
export const businessPhoneLabel = businessPhone.replace(/^\+91(\d{10})$/, "+91 $1");

const whatsappPhone = configuredWhatsAppPhone && internationalPhone.test(configuredWhatsAppPhone) ? configuredWhatsAppPhone : "+917892182255";
export const businessWhatsAppUrl = `https://wa.me/${whatsappPhone.slice(1)}`;

const profileSettings = [
  ["Google Business Profile", process.env.BUSINESS_GOOGLE_PROFILE_URL ?? "https://share.google/w9BEU7HAIn3olrOks"],
  ["Instagram", process.env.BUSINESS_INSTAGRAM_URL ?? "https://www.instagram.com/ortixdigital/"],
  ["Facebook", process.env.BUSINESS_FACEBOOK_URL ?? "https://www.facebook.com/ortixdigital"],
  ["LinkedIn", process.env.BUSINESS_LINKEDIN_URL],
] as const;

export const businessProfileLinks = profileSettings.flatMap(([label, value]) => {
  const href = value?.trim();
  if (!href || !URL.canParse(href)) return [];
  const url = new URL(href);
  return url.protocol === "https:" && !url.username && !url.password
    ? [{ label, href: url.href }]
    : [];
});

export const officeAddress = [
  "#2065, 3rd Stage, 16th B Cross",
  "Mother Dairy Cross, Yelahanka New Town",
  "Bengaluru, Karnataka 560064",
];

export const officeMapDestination = encodeURIComponent("Teammates HR Solutions, " + officeAddress.join(", ") + ", India");
export const officeDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${officeMapDestination}`;
