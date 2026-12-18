import { BriefcaseBusiness, CalendarDays, CircleCheck, Users, Building2, LayoutDashboard, ClipboardList, ChartColumn } from "lucide-react";
import "./crm-visual.css";

const metrics = [
  [BriefcaseBusiness, "Open vacancies", 12],
  [CalendarDays, "Interviews", 5],
  [CircleCheck, "Joined placements", 3],
  [Users, "Total candidates", 84],
  [Building2, "Total clients", 4],
] as const;

export function CrmVisual() {
  return <figure className="crm-visual">
    <div className="crm-window" aria-hidden="true">
      <div className="crm-menu">
        <strong>TEAMMATES<small>HR SOLUTIONS</small></strong>
        <span><LayoutDashboard />Dashboard</span>
        <span><Building2 />Clients</span>
        <span><Users />Meta Leads</span>
        <span><Users />Candidates</span>
        <span><BriefcaseBusiness />Jobs</span>
        <span><ClipboardList />Applications</span>
        <span><CircleCheck />Placements</span>
        <span><ChartColumn />Reports</span>
      </div>
      <div className="crm-main">
        <div className="crm-top">Recruitment workspace <b>TA</b></div>
        <div className="crm-title">Recruitment dashboard <span>+ Add job</span></div>
        <div className="crm-metrics">
          {metrics.map(([Icon, label, value]) => <div key={label}><Icon />{label}<strong>{value}</strong></div>)}
        </div>
        <div className="crm-panels">
          <div><strong>Follow-up tasks</strong>
            <span><ClipboardList />My follow-ups <b>2</b></span>
            <span><Users />Team follow-ups <b>4</b></span>
          </div>
          <div><strong>Today &amp; Upcoming</strong>
            <span><CalendarDays />Interviews <b>5</b></span>
            <span><ClipboardList />Awaiting feedback <b>3</b></span>
          </div>
        </div>
      </div>
    </div>
    <figcaption>Recruitment dashboard &middot; Sample data</figcaption>
  </figure>;
}
