import { MessageCircle } from "lucide-react";
import { businessWhatsAppUrl } from "@/lib/business";
import "./whatsapp-link.css";
import Image from "next/image";

export function WhatsAppLink({ className = "", floating = false, branded = false, message }: { className?: string; floating?: boolean; branded?: boolean; message?: string }) {
  const href = message ? `${businessWhatsAppUrl}?text=${encodeURIComponent(message)}` : businessWhatsAppUrl;
  return <a aria-label={floating ? "Chat on WhatsApp" : undefined} className={className} href={href}>
    {floating ? <Image src="/brand/whatsapp.svg" width={48} height={48} alt="" /> : branded ? <>
      <Image src="/brand/whatsapp.svg" width={28} height={28} alt="" /><span>Chat on WhatsApp</span>
    </> : <>
      <MessageCircle size={22} aria-hidden="true" />Chat on WhatsApp
    </>}
  </a>;
}
