"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { servicePath } from "@/data/route-slugs";

const routesWithConsultation = new Set(
  [servicePath("seo"), servicePath("google-ads"), servicePath("meta-ads"), servicePath("social-media-marketing"), servicePath("email-marketing"), servicePath("whatsapp-marketing"), servicePath("website-development"), servicePath("branding-design"), servicePath("whatsapp-automation"), servicePath("custom-crm")].map(path => path.replace(/\/$/, "")),
);

export function FooterAudit({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname.replace(/\/$/, "") === "/thank-you") return null;
  if (routesWithConsultation.has(pathname.replace(/\/$/, ""))) return null;

  return <div className="shell footer-audit">{children}</div>;
}
