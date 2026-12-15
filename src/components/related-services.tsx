import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SignalServiceIcon } from "@/components/home/signal-service-icon";
import { servicePath } from "@/data/route-slugs";
import { siteConfig, type ServiceId } from "@/lib/siteConfig";
import "./related-services.css";

const campaignContent = {
  seo: {
    emphasis: "SEO strategy?",
    descriptions: {
      "google-ads": "Reach people already searching for your services while your organic visibility builds.",
      "website-development": "Improve the pages people land on when your current site makes it hard to find information or enquire.",
    },
  },
  "google-ads": {
    emphasis: "Google Ads campaigns?",
    descriptions: {
      seo: "Build organic visibility for the service pages you promote through paid search.",
      "website-development": "Build or improve the pages visitors land on after an ad click, with a clear next step on mobile.",
      "meta-ads": "Use Facebook and Instagram ads to introduce your offer to people who may not be actively searching for it yet.",
    },
  },
  "meta-ads": {
    emphasis: "Meta Ads campaigns?",
    descriptions: {
      "social-media-marketing": "Keep your Facebook and Instagram profiles useful for people who visit after seeing an ad.",
      "google-ads": "Reach people who are already searching on Google for the service you promote on social media.",
      "website-development": "Give ad visitors a mobile-friendly page that explains the offer and makes it easy to enquire.",
    },
  },
} satisfies Record<string, { emphasis: string; descriptions: Partial<Record<ServiceId, string>> }>;

type RelatedServicesProps = {
  serviceIds: readonly ServiceId[];
  campaign?: keyof typeof campaignContent;
};

export function RelatedServices({ serviceIds, campaign }: RelatedServicesProps) {
  const services = siteConfig.services.filter(({ id }) => serviceIds.includes(id));
  if (!services.length) return null;
  const content = campaign ? campaignContent[campaign] : undefined;
  const descriptions: Partial<Record<ServiceId, string>> | undefined = content?.descriptions;

  return <section className={content ? "section campaign-related-services" : "section paper"} aria-labelledby="related-services-heading">
    <div className="shell">
      <h2 className="section-title" id="related-services-heading">{content ? <>What can support your <em>{content.emphasis}</em></> : "Explore Related Services"}</h2>
      <ul className={content ? "campaign-related-services-list" : "related-services-grid"}>
        {services.map(({ id, name, description }) => <li key={id}>
          {content ? <Link className="campaign-related-service-row" href={servicePath(id)}>
            <h3>{name}</h3>
            <p>{descriptions?.[id] ?? description}</p>
            <span className="campaign-related-service-arrow"><ArrowRight size={20} aria-hidden="true" /></span>
          </Link> : <Link className="related-service-card" href={servicePath(id)}>
            <div className="related-service-icon"><SignalServiceIcon service={id} /></div>
            <h3>{name}</h3>
            <p>{description}</p>
            <span className="button related-service-action" aria-hidden="true">Explore service</span>
          </Link>}
        </li>)}
      </ul>
    </div>
  </section>;
}
