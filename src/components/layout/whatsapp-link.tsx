import { MessageCircle } from "lucide-react";
import { businessWhatsAppUrl } from "@/lib/business";
import "./whatsapp-link.css";

export function WhatsAppLink({ className = "", floating = false, message }: { className?: string; floating?: boolean; message?: string }) {
  const href = message ? `${businessWhatsAppUrl}?text=${encodeURIComponent(message)}` : businessWhatsAppUrl;
  return <a aria-label={floating ? "Chat on WhatsApp" : undefined} className={className} href={href}>
    <MessageCircle size={22} aria-hidden="true" />{!floating && "Chat on WhatsApp"}
  </a>;
}
