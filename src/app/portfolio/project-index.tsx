"use client";

import { useState } from "react";
import { clientWork } from "@/data/client-work";
import { ProjectCard } from "./project-card";

const filters = [
  ["all", "All work"],
  ["website-development", "Websites"],
  ["paid-ads", "Paid ads"],
  ["social-media-marketing", "Social media"],
  ["custom-crm", "CRM"],
] as const;

export function ProjectIndex() {
  const [filter, setFilter] = useState<typeof filters[number][0]>("all");
  const projects = clientWork.filter(work => filter === "all" || work.scope.some(item => item.service === filter));
  return <section id="case-studies" aria-labelledby="projects-heading">
    <h2 className="sr-only" id="projects-heading">Website and digital marketing case studies</h2>
    <div className="folio-tabs" role="group" aria-label="Filter projects by service">
      {filters.map(([id, label]) => <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>)}
      <span role="status">{projects.length} {projects.length === 1 ? "project" : "projects"}</span>
    </div>
    <div className="folio-grid" id="concept-showcase">
      {projects.map(work => <ProjectCard key={work.id} work={work} />)}
    </div>
  </section>;
}
