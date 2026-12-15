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
  "social-media-marketing": {
    emphasis: "social media content?",
    descriptions: {
      "meta-ads": "Put a specific offer in front of more people on Facebook and Instagram with a paid campaign.",
      "branding-design": "Give your posts and carousels a consistent look with brand guidelines and reusable templates.",
    },
  },
  "email-marketing": {
    emphasis: "email campaigns?",
    descriptions: {
      "website-development": "Give readers a clear place to subscribe, book or enquire after they click.",
      "whatsapp-marketing": "Use WhatsApp for timely updates when customers have opted in to that channel.",
      "custom-crm": "Connect campaign enquiries to your team’s lead records and follow-up tasks.",
    },
  },
  "whatsapp-marketing": {
    emphasis: "WhatsApp campaigns?",
    descriptions: {
      "whatsapp-automation": "Route incoming campaign replies and hand conversations to the right person.",
      "email-marketing": "Use email for longer updates when subscribers have opted in to hear from you there.",
      "meta-ads": "Reach new audiences on Facebook and Instagram and invite interested people to start a chat.",
    },
  },
  "website-development": {
    emphasis: "new website?",
    descriptions: {
      seo: "Help customers find your service pages through organic search after launch.",
      "branding-design": "Give your website, social posts and marketing materials a consistent visual identity.",
      "google-ads": "Send people already searching for your services to a page that matches the offer.",
    },
  },
  "branding-design": {
    emphasis: "visual identity?",
    descriptions: {
      "website-development": "Apply your new identity to the pages customers use to compare services and get in touch.",
      "social-media-marketing": "Use your templates in a content plan your team can keep publishing.",
      "meta-ads": "Test campaign artwork on Facebook and Instagram to see which messages earn relevant enquiries.",
    },
  },
  "whatsapp-automation": {
    emphasis: "WhatsApp workflow?",
    descriptions: {
      "whatsapp-marketing": "Plan offers and updates for customers who’ve opted in to WhatsApp campaigns.",
      "custom-crm": "Record enquiries, assign an owner and give staff a place to track follow-up.",
      "website-development": "Make it easy for visitors to start the right conversation from the relevant service page.",
    },
  },
  "custom-crm": {
    emphasis: "CRM workflow?",
    descriptions: {
      "whatsapp-automation": "Collect the details your team needs before handing a WhatsApp enquiry to a lead owner.",
      "website-development": "Give visitors a clear enquiry form that can feed the CRM once the connection is agreed.",
      "email-marketing": "Plan follow-up emails for opted-in contacts at the right point in their customer journey.",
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
