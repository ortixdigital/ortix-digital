"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { servicePath } from "@/data/route-slugs";

const routesWithConsultation = new Set(
  [servicePath("seo"), servicePath("google-ads"), servicePath("meta-ads")].map(path => path.replace(/\/$/, "")),
);

export function FooterAudit({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (routesWithConsultation.has(pathname.replace(/\/$/, ""))) return null;

  return <div className="shell footer-audit">{children}</div>;
}
