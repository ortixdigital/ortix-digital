import { Mail, Phone } from "lucide-react";
import { businessEmail, businessPhone, businessPhoneLabel } from "@/lib/business";
import { siteConfig } from "@/lib/siteConfig";
import { BusinessProfiles } from "./business-profiles";
import { PromoMessage } from "./promo-message";
import "./holiday-offer.css";

export function HolidayOffer() {
  const promo = siteConfig.promo;
  const start = Date.parse(promo.startsAt);
  const end = Date.parse(promo.endsAt);
  return <div className="holiday-offer">
    <div className="shell">
      <div className="holiday-offer-business">
        <BusinessProfiles className="holiday-offer-profiles" />
        <div className="holiday-offer-contact">
          <a href={`tel:${businessPhone}`} aria-label={`Call ${businessPhoneLabel}`}>
            <Phone size={15} aria-hidden="true" />
            <span>{businessPhoneLabel}</span>
          </a>
          <a href={`mailto:${businessEmail}`} aria-label={`Email ${businessEmail}`}>
            <Mail size={16} aria-hidden="true" />
            <span>{businessEmail}</span>
          </a>
        </div>
      </div>
      {promo.enabled && Number.isFinite(start) && Number.isFinite(end) && end > start &&
        <PromoMessage promo={promo} start={start} end={end} />}
    </div>
  </div>;
}
