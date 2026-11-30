import Link from "next/link";
import { serviceResults } from "@/data/service-results";
import type { ServiceId } from "@/lib/siteConfig";

export function ResultsSnapshot({ service }: { service: ServiceId }) {
  const result = serviceResults[service];
  if (!result?.summary.trim() || result.summary.trim().startsWith("TODO_REPLACE:")) return null;

  return <section className="section" aria-labelledby="service-results-heading">
    <div className="shell service-split">
      <h2 id="service-results-heading">Results Snapshot</h2>
      <div>
        <p className="copy">{result.summary}</p>
        {result.caseStudyHref && <Link className="text-link mt-4" href={result.caseStudyHref}>Read the case study</Link>}
      </div>
    </div>
  </section>;
}
