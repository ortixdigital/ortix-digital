"use client";

import { trend, sum, money, leads, spend, number } from "./campaign-sample";
import { useState } from "react";
import { ChartNoAxesCombined, Filter, Users } from "lucide-react";

const views = [
  { name: "Overview", icon: ChartNoAxesCombined },
  { name: "Lead quality", icon: Filter },
  { name: "Audience", icon: Users },
];
const clicks = sum(trend.Clicks);
const impressions = 200000;
const percent = (n: number, total: number) => Number((100 * n / total).toFixed(1)) + "%";
const stages = { Enquiries: leads, Qualified: 96, "Visits scheduled": 54, "Visits completed": 36, Bookings: 6 };
const segments = {
  Location: { "North Bangalore": 102, "East Bangalore": 66, "South Bangalore": 42, "Other areas": 30 },
  Age: { "25-34": 72, "35-44": 96, "45-54": 48, "55+": 24 },
  Device: { Mobile: 186, Desktop: 42, Tablet: 12 },
  Creative: { "Property walkthrough": 108, "Location map": 78, "Exterior image": 54 },
};

function Trend() {
  const [metric, setMetric] = useState<keyof typeof trend>("Enquiries");
  const [week, setWeek] = useState(5);
  const values = trend[metric];
  const format = metric === "Spend" ? money : number;
  const max = Math.max(...values);
  const points = values.map((value, i) => [i * 20, 95 - 85 * value / max]);
  const line = points.map(point => point.join(",")).join(" ");
  return <>
    <dl className="campaign-stats">
      {Object.entries({
        "Ad spend": money(spend), Enquiries: number(leads), "Cost per lead": money(spend / leads),
        Impressions: number(impressions), "Click-through rate": percent(clicks, impressions),
        "Click to enquiry": percent(leads, clicks),
      }).map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
    </dl>
    <div className="campaign-controls">
      <h3>Weekly performance</h3>
      <select aria-label="Weekly metric" value={metric} onChange={e => setMetric(e.target.value as keyof typeof trend)}>
        {Object.keys(trend).map(key => <option key={key}>{key}</option>)}
      </select>
    </div>
    <div className="campaign-plot" role="group" aria-label={metric + " by week"}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        <defs><linearGradient id="wine-fill" x2="0" y2="1">
          <stop stopColor="#8d1338" stopOpacity=".24" />
          <stop offset="1" stopColor="#8d1338" stopOpacity=".01" />
        </linearGradient></defs>
        <polygon points={"0,100 " + line + " 100,100"} fill="url(#wine-fill)" />
        <polyline points={line} fill="none" stroke="#780020" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
      </svg>
      {points.map(([x, y], i) => <button type="button" key={i} style={{ left: x + "%", top: y + "%" }}
        aria-label={"Week " + (i + 1) + ", " + metric + " " + format(values[i])} aria-pressed={week === i}
        onFocus={() => setWeek(i)} onMouseEnter={() => setWeek(i)} onClick={() => setWeek(i)}>
        {week === i && <span>{format(values[i])}</span>}
      </button>)}
    </div>
    <div className="campaign-weeks" aria-hidden>{values.map((_, i) => <span key={i}>W{i + 1}</span>)}</div>
    <p className="campaign-note">Select a point to inspect the weekly total. Each week represents seven days.</p>
  </>;
}

function Breakdown({ funnel }: { funnel: boolean }) {
  const [segment, setSegment] = useState<keyof typeof segments>("Location");
  const rows = Object.entries(funnel ? stages : segments[segment]);
  return <>
    <div className="campaign-controls">
      <h3>{funnel ? "From enquiry to booking" : "Enquiries by " + segment.toLowerCase()}</h3>
      {!funnel && <select aria-label="Breakdown" value={segment} onChange={e => setSegment(e.target.value as keyof typeof segments)}>
        {Object.keys(segments).map(key => <option key={key}>{key}</option>)}
      </select>}
    </div>
    <p className="campaign-note">Share of all {leads} sample enquiries</p>
    <dl className="campaign-bars">
      {rows.map(([label, value]) => <div key={label}>
        <dt>{label}</dt>
        <dd><strong>{value}</strong> {percent(value, leads)}</dd>
        <dd aria-hidden><span style={{ width: percent(value, leads) }} /></dd>
      </div>)}
    </dl>
    <p className="campaign-note">{funnel
      ? "In this example, 36 of 54 scheduled visits took place. Six of those visits led to bookings."
      : "These counts describe the sample enquiries. Comparing efficiency also requires spend for each group."}</p>
  </>;
}

export function CampaignPreview() {
  const [view, setView] = useState(0);
  return <section className="campaign-panel" id="campaign" aria-labelledby="campaign-title">
    <div className="campaign-head">
      <h2 id="campaign-title">Campaign <em>dashboard</em></h2>
      <strong>Sample data &middot; 6 weeks</strong>
    </div>
    <p>All figures are fictional and shown for design review. Actual campaign results are unverified.</p>
    <div className="campaign-nav" role="group" aria-label="Dashboard view">
      {views.map(({ name, icon: Icon }, i) => <button key={name} type="button" aria-pressed={view === i} onClick={() => setView(i)}>
        <Icon size={18} aria-hidden />{name}
      </button>)}
    </div>
    {view === 0 ? <Trend /> : <Breakdown funnel={view === 1} />}
  </section>;
}
