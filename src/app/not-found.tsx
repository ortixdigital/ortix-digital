import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Compass } from "lucide-react";
import { servicesDirectoryPath } from "@/data/navigation";
import "./not-found.css";

export const metadata = { title: "404 | Page Not Found | Ortix Digital" };

const shortcuts = [
  { label: "Services", href: servicesDirectoryPath },
  { label: "Portfolio", href: "/portfolio/" },
  { label: "Blog", href: "/blog/" },
  { label: "Contact", href: "/contact/" },
];

export default function NotFound() {
  return <section className="missing-page" aria-labelledby="missing-title">
    <div className="shell">
      <div className="missing-number" aria-hidden="true">
        4<Compass strokeWidth={1.1} />4
      </div>
      <h1 id="missing-title"><span className="sr-only">404. </span>Page <em>not found.</em></h1>
      <p>The link may be out of date, or the address may be incorrect.</p>
      <Link className="button" href="/"><ArrowLeft size={18} aria-hidden="true" />Back to homepage</Link>
      <nav aria-label="Other places to go">
        {shortcuts.map(({ href, label }) => <Link key={href} href={href}>
          {label}<ArrowUpRight size={17} aria-hidden="true" />
        </Link>)}
      </nav>
    </div>
  </section>;
}
