import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { servicePath } from "@/data/route-slugs";
import { locationPath, locations, locationsPath } from "@/data/locations";
import { serviceGroups, siteConfig } from "@/lib/siteConfig";
import { businessOpeningHours, officeAddress, officeDirectionsUrl } from "@/lib/business";
import { Brand } from "./brand";
import { BusinessLinks } from "./business-links";
import { BusinessProfiles } from "./business-profiles";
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
      <div className="shell footer-audit">
        <h2>Find out what’s holding back your enquiries</h2>
        <Link className="button" data-cta="audit" href="/audit/">
          Get a Free Marketing Audit <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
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
            <li><details>
              <summary>Areas we serve</summary>
              <ul className="mt-2 pl-3">
                <li><Link href={locationsPath}>Bangalore locations</Link></li>
                {locations.map(({ slug, name }) => <li key={slug}><Link href={locationPath(slug)} prefetch={false}>{name}</Link></li>)}
              </ul>
            </details></li>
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
          {officeAddress && <address className="not-italic">{officeAddress}</address>}
          {officeDirectionsUrl && <a className="footer-location" href={officeDirectionsUrl}>
            <MapPin size={18} aria-hidden="true" />
            <span>{siteConfig.address.neighborhood}, {siteConfig.address.locality}</span>
          </a>}
          {businessOpeningHours && <p className="footer-hours">Opening hours: {businessOpeningHours.label}</p>}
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
