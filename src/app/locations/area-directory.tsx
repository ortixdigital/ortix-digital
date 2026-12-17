"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";

type Area = { name: string; href: string; summary: string; office: boolean; industries: string[] };

function normalise(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/[^a-z0-9]/g, "");
}

export function AreaDirectory({ areas }: { areas: Area[] }) {
  const [query, setQuery] = useState("");
  const search = useRef<HTMLInputElement>(null);
  const term = normalise(query);
  const results = areas.flatMap(area => {
    const match = term && area.industries.find(industry => normalise(industry).includes(term));
    const visible = [area.name, area.summary, area.office ? "Yelahanka New Town office" : ""]
      .some(value => normalise(value).includes(term));
    return visible || match ? [{ ...area, match }] : [];
  });

  return <>
    <div className="directory-tools">
      <h2 id="area-title">Find <em>your area.</em></h2>
      <label>
        <Search size={19} aria-hidden="true" />
        <input ref={search} type="search" value={query} aria-label="Search by area or business type"
          placeholder="Search by area or business type" onChange={event => setQuery(event.target.value)} />
      </label>
    </div>
    <p className="directory-count" role="status">{results.length} {results.length === 1 ? "area" : "areas"}{term && " found"}</p>
    {results.length ? <ul>
      {results.map(({ name, summary, href, office, match }) => <li key={href}>
        <Link href={href} prefetch={false}>
          <h3>{name}{office && <span>Our office</span>}</h3>
          <p>{match && <strong>{match} · </strong>}{summary}</p>
          <span className="directory-arrow"><ArrowRight size={20} aria-hidden="true" /></span>
        </Link>
      </li>)}
    </ul> : <p className="directory-empty">Try another area or business type, or <button onClick={() => { setQuery(""); search.current?.focus(); }}>show all areas</button>.</p>}
  </>;
}
