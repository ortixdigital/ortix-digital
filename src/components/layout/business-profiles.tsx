import { SquarePlay, Store } from "lucide-react";
import { businessProfileLinks } from "@/lib/business";
import { siteConfig } from "@/lib/siteConfig";

const profileIcons = {
  YouTube: <SquarePlay size={19} aria-hidden="true" />,
  "Google Business Profile": <Store size={19} aria-hidden="true" />,
  Instagram: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  Facebook: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M14 21v-8h2.8l.5-3H14V8.2c0-.9.3-1.5 1.6-1.5h1.8V4a19 19 0 0 0-2.6-.2C12.2 3.8 11 5.4 11 8v2H8v3h3v8z" />
    </svg>
  ),
  LinkedIn: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M5 9h3v10H5zm1.5-5a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4ZM10 9h3v1.3a3.7 3.7 0 0 1 3-1.5c2.8 0 3.5 1.8 3.5 4.2v6h-3v-5.3c0-1.3-.2-2.4-1.7-2.4-1.5 0-1.8 1.1-1.8 2.4V19h-3z" />
    </svg>
  ),
};

export function BusinessProfiles({ className }: { className: string }) {
  if (!businessProfileLinks.length) return null;

  return <nav aria-label={`${siteConfig.displayName} profiles`} className={className}>
    <ul>
      {businessProfileLinks.map(({ label, href }) => (
        <li key={label}>
          <a href={href} aria-label={label} title={label}>{profileIcons[label]}</a>
        </li>
      ))}
    </ul>
  </nav>;
}
