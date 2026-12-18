import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/inner-page";
import { Confirmation } from "./confirmation";
import "./thank-you.css";

export const metadata = {
  ...pageMetadata(
    "Thank You for Your Enquiry | Ortix Digital Bangalore",
    "Find out what happens after you send an enquiry to Ortix Digital, continue the conversation on WhatsApp or explore our website and marketing projects.",
    "/thank-you/",
  ),
  robots: { index: false, follow: true },
};

export default function ThankYouPage() {
  return <div className="thanks-page">
    <div className="shell">
      <Breadcrumbs current={{ label: "Thank you", href: "/thank-you/" }} />
    </div>
    <Confirmation />
  </div>;
}
