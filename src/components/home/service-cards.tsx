"use client";

import { useState } from "react";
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

const serviceCategories = {
  seo: "marketing",
  "google-ads": "marketing",
  "meta-ads": "marketing",
  "social-media-marketing": "marketing",
  "email-marketing": "marketing",
  "whatsapp-marketing": "marketing",
  "website-development": "web",
  "branding-design": "web",
  "whatsapp-automation": "automation",
  "custom-crm": "automation",
} as const satisfies Record<(typeof services)[number]["slug"], string>;

const filters = [
  { id: "all", label: "All Services" },
  { id: "marketing", label: "Marketing" },
  { id: "web", label: "Web & Branding" },
  { id: "automation", label: "Automation & CRM" },
] as const;

export function ServiceCards({ variant = "default" }: { variant?: "default" | "signal" }) {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");

  return <>
    {variant === "signal" && (
      <div className="signal-service-filters" role="group" aria-label="Filter services by category">
        {filters.map(({ id, label }) => (
          <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>
            {label}
          </button>
        ))}
      </div>
    )}
    <div className={variant === "signal" ? "signal-service-grid" : "cards"}>{services.map((service) => {
    if (variant === "signal") {
      return <Link
        className="signal-service-card"
        href={servicePath(service.slug)}
        key={service.slug}
        hidden={filter !== "all" && serviceCategories[service.slug] !== filter}
      >
        <span className="signal-service-icons">
          <SignalServiceIcon service={service.slug} />
          <span className="signal-service-arrow"><ArrowRight size={20} aria-hidden="true" /></span>
        </span>
        <h3>{service.title}</h3>
        <p className="copy">{service.shortDescription}</p>
      </Link>;
    }
    const Icon = icons[service.slug];
    return <article className="service-card" key={service.slug}>
      <div className="service-icon"><Icon aria-hidden="true" /></div>
      <h3>{service.title}</h3><p className="copy">{service.description}</p>
      <Link className="text-link" href={servicePath(service.slug)} aria-label={`Learn more about ${service.title}`}>Learn more</Link>
    </article>;
    })}</div>
  </>;
}
