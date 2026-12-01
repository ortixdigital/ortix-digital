import { InnerHero } from "@/components/layout/inner-page";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

const title = "Offer Terms";
const description = "Check the status of Ortix Digital’s Christmas and New Year offer terms. Eligibility, dates and conditions are awaiting confirmation before the offer appears.";
const href = siteConfig.promo.termsHref;

export const metadata = pageMetadata("Christmas and New Year Offer Terms | ORTIX DIGITAL", description, href, true);

export default function OfferTermsPage() {
  // TODO_REPLACE: confirm terms
  return <>
    <InnerHero title={title} description={description} current={{ label: title, href }} />
    <section className="section">
      <div className="shell prose-site copy"><p>Offer terms are awaiting confirmation.</p></div>
    </section>
  </>;
}
