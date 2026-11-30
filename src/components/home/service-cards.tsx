import { servicePath } from "@/data/route-slugs";
import Link from "next/link";
import { ArrowRight, Search, Target, PanelsTopLeft, Megaphone, CodeXml, Palette, Mail, MessageCircle, Workflow, Database } from "lucide-react";
import { services } from "@/data/services";
import { SignalServiceIcon } from "./signal-service-icon";

const icons = {
  seo: Search,
  "google-ads": Target,
  "meta-ads": PanelsTopLeft,
  "social-media-marketing": Megaphone,
  "website-development": CodeXml,
  "branding-design": Palette,
  "email-marketing": Mail,
  "whatsapp-marketing": MessageCircle,
  "whatsapp-automation": Workflow,
  "custom-crm": Database,
};

const shortDescriptions: Record<(typeof services)[number]["slug"], string> = {
  seo: "Improve your visibility in search.",
  "google-ads": "Reach people actively searching.",
  "meta-ads": "Run campaigns on Facebook and Instagram.",
  "social-media-marketing": "Plan and publish consistent content.",
  "website-development": "Build a site that makes it easy to enquire.",
  "branding-design": "Create a consistent visual identity.",
  "email-marketing": "Send newsletters and follow-ups.",
  "whatsapp-marketing": "Share offers with opted-in customers.",
  "whatsapp-automation": "Automate replies and route enquiries.",
  "custom-crm": "Track leads and follow-ups in one place.",
};

export function ServiceCards({ variant = "default" }: { variant?: "default" | "signal" }) {
  return <div className={variant === "signal" ? "signal-service-grid" : "cards"}>{services.map((service) => {
    if (variant === "signal") {
      return <Link
        className="signal-service-card"
        href={servicePath(service.slug)}
        key={service.slug}
      >
        <span className="signal-service-icons">
          <SignalServiceIcon service={service.slug} />
          <span className="signal-service-arrow"><ArrowRight size={20} aria-hidden="true" /></span>
        </span>
        <h3>{service.title}</h3>
        <p className="copy">{shortDescriptions[service.slug]}</p>
      </Link>;
    }
    const Icon = icons[service.slug];
    return <article className="service-card" key={service.slug}>
      <div className="service-icon"><Icon aria-hidden="true" /></div>
      <h3>{service.title}</h3><p className="copy">{service.description}</p>
      <Link className="text-link" href={servicePath(service.slug)} aria-label={`Learn more about ${service.title}`}>Learn more</Link>
    </article>;
  })}</div>;
}
