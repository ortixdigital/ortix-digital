import { WhatsAppLink } from "./whatsapp-link";
import { Mail, Phone } from "lucide-react";
import { businessEmail, businessPhone, businessPhoneLabel } from "@/lib/business";

export function BusinessLinks({ showWhatsApp = true }: { showWhatsApp?: boolean } = {}) {
  return <ul className="business-links">
    <li><a href={`tel:${businessPhone}`}><Phone size={18} aria-hidden="true" /><span>{businessPhoneLabel}</span></a></li>
    <li><a href={`mailto:${businessEmail}`}><Mail size={18} aria-hidden="true" /><span>{businessEmail}</span></a></li>
    {showWhatsApp && <li><WhatsAppLink /></li>}
  </ul>;
}
