import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { auditContactPath, servicePath } from "@/data/route-slugs";
import { serviceGroups, siteConfig } from "@/lib/siteConfig";
import { businessOpeningHours, officeAddress, officeDirectionsUrl } from "@/lib/business";
import { Brand } from "./brand";
import { BusinessLinks } from "./business-links";
import { BusinessProfiles } from "./business-profiles";
import { FooterAudit } from "./footer-audit";
import "./footer.css";

const explore = [
  ["About", "/about/"],
  ["Portfolio", "/portfolio/"],
  ["Blog Insights", "/blog/"],
  ["Pricing", "/pricing/"],
  ["Contact", "/contact/"],
] as const;

export default function Footer() {
  return (
    <footer className="site-footer">
      <FooterAudit>
        <h2>Find out what’s holding back your enquiries</h2>
        <Link className="button" data-cta="audit" href={auditContactPath}>
          Get a Free Marketing Audit <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </FooterAudit>
      <div className="shell footer-grid">
        <div className="footer-brand">
          <Brand />
          <p>Digital marketing, websites and automation for Bengaluru businesses.</p>
          <BusinessProfiles className="footer-profiles" />
        </div>

        <nav aria-label={`Explore ${siteConfig.displayName}`}>
          <h2>Explore</h2>
          <ul>
            {explore.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}
          </ul>
        </nav>

        <nav aria-label={`${siteConfig.displayName} services`} className="footer-services">
          <h2>Services</h2>
          <div className="footer-service-groups">
            {serviceGroups.map(({ title, entries }) => (
              <div key={title}>
                <h3>{title}</h3>
                <ul>{entries.map(({ id, name }) => <li key={id}><Link href={servicePath(id)}>{name}</Link></li>)}</ul>
              </div>
            ))}
          </div>
        </nav>

        <div className="footer-contact">
          <h2>Contact</h2>
          <BusinessLinks />
          {officeAddress && <address className="footer-location">
            <MapPin size={18} aria-hidden="true" />
            {officeDirectionsUrl ? <a href={officeDirectionsUrl}>{officeAddress}</a> : <span>{officeAddress}</span>}
          </address>}
          {businessOpeningHours && <p className="footer-hours">
            <Clock size={18} aria-hidden="true" />
            <span>Opening hours: {businessOpeningHours.label}</span>
          </p>}
        </div>
      </div>
      <div className="shell footer-bottom">
        <p>© {new Date().getFullYear()} {siteConfig.siteName}</p>
        <nav aria-label="Legal">
          <Link href="/privacy-policy/">Privacy Policy</Link>
          <Link href="/terms-and-conditions/">Terms &amp; Conditions</Link>
        </nav>
      </div>
    </footer>
  );
}
