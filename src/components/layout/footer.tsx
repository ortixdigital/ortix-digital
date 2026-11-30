import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { servicePath } from "@/data/route-slugs";
import { serviceGroups } from "@/data/services";
import { officeDirectionsUrl } from "@/lib/business";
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
        <Link className="button" href="/audit/">
          Get a Free Audit <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
      <div className="shell footer-grid">
        <div className="footer-brand">
          <Brand />
          <p>Digital marketing, websites and automation for Bengaluru businesses.</p>
          <BusinessProfiles className="footer-profiles" />
        </div>

        <nav aria-label="Explore Ortix Digital">
          <h2>Explore</h2>
          <ul>{explore.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
        </nav>

        <nav aria-label="Ortix Digital services" className="footer-services">
          <h2>Services</h2>
          <div className="footer-service-groups">
            {serviceGroups.map(({ title, entries }) => (
              <div key={title}>
                <h3>{title}</h3>
                <ul>{entries.map(({ slug, title: name }) => <li key={slug}><Link href={servicePath(slug)}>{name}</Link></li>)}</ul>
              </div>
            ))}
          </div>
        </nav>

        <div className="footer-contact">
          <h2>Contact</h2>
          <BusinessLinks />
          <a className="footer-location" href={officeDirectionsUrl}>
            <MapPin size={18} aria-hidden="true" />
            <span>Yelahanka, Bengaluru</span>
          </a>
        </div>
      </div>
      <div className="shell footer-bottom">
        <p>© {new Date().getFullYear()} ORTIX DIGITAL</p>
        <nav aria-label="Legal">
          <Link href="/privacy-policy/">Privacy Policy</Link>
          <Link href="/terms-and-conditions/">Terms &amp; Conditions</Link>
        </nav>
      </div>
    </footer>
  );
}
