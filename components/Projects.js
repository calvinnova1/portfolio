"use client";

import { useState } from "react";
import { projects, STATUS_LABELS } from "@/data/site";
import ProjectCard from "./ProjectCard";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "completed", label: STATUS_LABELS.completed },
  { key: "in-progress", label: STATUS_LABELS["in-progress"] },
  { key: "planned", label: STATUS_LABELS.planned },
];

export default function Projects() {
  const [filter, setFilter] = useState("all");

  const count = (key) => (key === "all" ? projects.length : projects.filter((p) => p.status === key).length);
  // Keep the original numbering regardless of the active filter.
  const visible = projects
    .map((p, i) => ({ project: p, number: i + 1 }))
    .filter(({ project }) => filter === "all" || project.status === filter);

  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container">
        <div className="work-head">
          <h2 id="work-title" className="section-title">
            Selected work
          </h2>
          <p>End-to-end projects, from raw data to an evaluated model.</p>
        </div>

        <div className="filters" role="group" aria-label="Filter projects by status">
          {FILTERS.map((f) => {
            const n = count(f.key);
            return (
              <button
                key={f.key}
                type="button"
                className="filter"
                aria-pressed={filter === f.key}
                disabled={n === 0}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
                <span className="filter-count">{n}</span>
              </button>
            );
          })}
        </div>

        <ul className="work-list" aria-live="polite">
          {visible.map(({ project, number }) => (
            <ProjectCard key={project.slug} project={project} number={number} />
          ))}
        </ul>
        {visible.length === 0 && <p className="work-empty">No projects with this status yet.</p>}
      </div>
    </section>
  );
}
