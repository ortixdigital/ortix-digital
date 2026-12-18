import { trend, money, leads, spend } from "./campaign-sample";

export function CampaignCard() {
  const data = trend.Enquiries;
  const max = Math.max(...data);
  const points = data.map((value, index) => [8 + 344 * index / (data.length - 1), 106 - 94 * value / max]);
  const line = points.map(point => point.join(",")).join(" ");
  return <div className="campaign-tile">
    <figure>
      <figcaption>Paid advertising <span>Sample data</span></figcaption>
      <dl>
        <div><dt>Ad spend</dt><dd>{money(spend)}</dd></div>
        <div><dt>Enquiries</dt><dd>{leads}</dd></div>
        <div><dt>Cost per lead</dt><dd>{money(spend / leads)}</dd></div>
      </dl>
      <p>Weekly enquiries</p>
      <svg viewBox="0 0 360 118" aria-hidden="true">
        {[12, 43, 74, 105].map(y => <path key={y} d={"M8 " + y + "h344"} stroke="#e9daca" />)}
        <polygon points={"8,105 " + line + " 352,105"} fill="#850626" opacity=".09" />
        <polyline points={line} stroke="#75001e" strokeWidth="3" strokeLinejoin="round" fill="none" />
        {points.map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" fill="#fff" stroke="#75001e" strokeWidth="2" />)}
      </svg>
      <div className="campaign-axis">{data.map((value, i) => <span key={i}>W{i + 1}<span className="sr-only"> {value} enquiries</span></span>)}</div>
    </figure>
  </div>;
}
