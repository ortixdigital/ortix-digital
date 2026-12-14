import { ServiceCards } from "@/components/home/service-cards";
import { InnerHero } from "@/components/layout/inner-page";
import { servicesDirectoryPath } from "@/data/navigation";
import { pageMetadata } from "@/lib/seo";

const description = "Explore Ortix Digital’s marketing services in Bangalore, from SEO and paid ads to website design, branding, WhatsApp automation and custom CRM development.";

export const metadata = pageMetadata(
  "Digital Marketing Services in Bangalore | ORTIX DIGITAL",
  description,
  servicesDirectoryPath,
);

export default function ServicesPage() {
  return <>
    <InnerHero
      title="Digital Marketing Services in Bangalore"
      description="Explore how Ortix Digital helps Bengaluru businesses reach customers, build a clearer online presence and follow up on enquiries."
      current={{ label: "Services", href: servicesDirectoryPath }}
    />
    <section className="section paper" aria-labelledby="services-directory-title">
      <div className="shell">
        <h2 className="section-title" id="services-directory-title">Explore Our Services</h2>
        <ServiceCards />
      </div>
    </section>
  </>;
}
