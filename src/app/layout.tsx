import { EnquiryProvider } from "@/components/forms/enquiry-provider";
import { localBusinessSchema, websiteSchema } from "@/lib/schema";
import type { Metadata } from "next";
import localFont from "next/font/local";
import Header from "@/components/layout/header";
import { HolidayOffer } from "@/components/layout/holiday-offer";
import { TrackingConsent } from "@/components/layout/tracking-consent";
import Footer from "@/components/layout/footer";
import { WhatsAppLink } from "@/components/layout/whatsapp-link";
import { Brand, logoAvailable } from "@/components/layout/brand";
import { JsonLd } from "@/components/JsonLd";
import { indexingEnabled } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import "./globals.css";
import "./brand-label.css";

const trackingEnabled = process.env.SITE_TRACKING_ENABLED === undefined
  ? indexingEnabled
  : process.env.SITE_TRACKING_ENABLED === "true";

const inter = localFont({
  src: "./fonts/inter.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  ...(!indexingEnabled && { robots: { index: false, follow: true } }),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={inter.variable}>
      <body id="top">
        <a className="skip-link" href="#main-content">Skip to content</a>
        {trackingEnabled && <TrackingConsent />}
        <HolidayOffer />
        <EnquiryProvider>
          <Header brand={<Brand />} />
          <main id="main-content" tabIndex={-1}>{children}</main>
        </EnquiryProvider>
        <Footer />
        <WhatsAppLink className="floating-whatsapp" floating />
        <JsonLd data={localBusinessSchema(logoAvailable)} />
        <JsonLd data={websiteSchema()} />
      </body>
    </html>
  );
}
