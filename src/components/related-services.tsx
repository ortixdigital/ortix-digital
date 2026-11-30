import Link from "next/link";
import { SignalServiceIcon } from "@/components/home/signal-service-icon";
import { servicePath } from "@/data/route-slugs";
import { siteConfig, type ServiceId } from "@/lib/siteConfig";
import "./related-services.css";

export function RelatedServices({ serviceIds }: { serviceIds: readonly ServiceId[] }) {
  const services = siteConfig.services.filter(({ id }) => serviceIds.includes(id));
  if (!services.length) return null;

  return <section className="section paper" aria-labelledby="related-services-heading">
    <div className="shell">
      <h2 className="section-title" id="related-services-heading">Explore Related Services</h2>
      <ul className="related-services-grid">
        {services.map(({ id, name, description }) => <li key={id}>
          <Link className="related-service-card" href={servicePath(id)}>
            <div className="related-service-icon"><SignalServiceIcon service={id} /></div>
            <h3>{name}</h3>
            <p>{description}</p>
            <span className="button related-service-action" aria-hidden="true">Explore service</span>
          </Link>
        </li>)}
      </ul>
    </div>
  </section>;
}
