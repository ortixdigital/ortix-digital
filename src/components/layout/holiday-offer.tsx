import { ArrowRight, Mail, Phone } from "lucide-react";
import Link from "next/link";
import { businessEmail, businessPhone, businessPhoneLabel } from "@/lib/business";
import { BusinessProfiles } from "./business-profiles";
import "./holiday-offer.css";

export function HolidayOffer() {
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
      <p className="sr-only">Christmas &amp; New Year Offer. 20% off.</p>
      <div className="holiday-offer-window" aria-hidden="true">
        <span className="holiday-offer-message">
          <span className="holiday-offer-full">Christmas &amp; New Year Offer</span>
          <span className="holiday-offer-short">Holiday Offer</span>
          <strong>20% Off</strong>
        </span>
      </div>
      <Link className="holiday-offer-link" href="/#contact">Claim Offer <ArrowRight size={16} aria-hidden="true" /></Link>
    </div>
  </div>;
}
