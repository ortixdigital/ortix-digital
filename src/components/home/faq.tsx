import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { auditContactPath } from "@/data/route-slugs";
import { serviceNames } from "@/lib/siteConfig";

const questions = [
  ["What happens in the free marketing audit?", "We discuss your goals and review the website or marketing channels you share. We look at how customers find you and get in touch, then suggest what to prioritise.", auditContactPath],
  ["What digital marketing services does Ortix Digital offer?", `We offer ${serviceNames}.`],
  ["Does Ortix Digital work with businesses across Bengaluru?", "Yes. We work with businesses across Bengaluru and elsewhere in Karnataka."],
  ["Should I start with SEO or Google Ads?", "Start with SEO if your priority is improving organic visibility over time. Google Ads can reach customers who are searching now if you have a clear offer, a suitable landing page and a budget to test."],
  ["How do you recommend a budget for Google or Meta Ads?", "We base the initial budget on your service area, campaign goal and what a qualified enquiry is worth to your business. Campaign data and feedback on lead quality help us decide whether to adjust it."],
  ["How long does SEO take to show results?", "Meaningful changes often take several months. Timing depends on the condition of your site, competition, and how quickly improvements can be implemented."],
  ["Can you improve my existing website?", "Yes. We can review your mobile layout, service pages, page speed and enquiry forms, then recommend which improvements to make on your current site."],
  ["Can you help my team follow up on enquiries?", "Yes. WhatsApp automation can collect the first details or route enquiries. A custom CRM can help your team assign each lead and track the next follow-up."],
] satisfies readonly [question: string, answer: string, href?: string][];

const midpoint = Math.ceil(questions.length / 2);
const columns = [questions.slice(0, midpoint), questions.slice(midpoint)];

export function FAQ() {
  return <section className="section" id="faq" aria-labelledby="home-faq-title"><div className="shell">
    <p className="kicker">Frequently Asked Questions</p>
    <h2 className="section-title" id="home-faq-title">Before you start, <em>here’s what to know.</em></h2>
    <div className="home-faq-columns">
      {columns.map((column) => <div className="faq-list" key={column[0][0]}>
        {column.map(([question, answer, href]) => <details key={question} name="ortix-faq">
          <summary>{question}<ChevronDown size={19} aria-hidden="true" /></summary>
          <p className="copy">{answer}</p>
          {href && <Link className="text-link mb-4" data-cta="audit" href={href}>Get a Free Marketing Audit</Link>}
        </details>)}
      </div>)}
    </div>
    <JsonLd data={faqSchema("/", questions)} />
  </div></section>;
}
