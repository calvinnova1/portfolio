import { ExternalLink, CheckCircle2 } from "lucide-react";
import { GithubIcon } from "./Icons";
import { isRealLink } from "@/lib/links";

const STATUS = {
  planned: "Planned",
  "in-progress": "In progress",
  completed: "Completed",
};

function ActionButton({ href, icon, label, primary }) {
  const real = isRealLink(href);
  const cls = `btn btn-sm ${primary ? "btn-secondary" : "btn-ghost"}`;
  if (real) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {icon} {label}
      </a>
    );
  }
  return (
    <span className={`${cls} is-disabled`} aria-disabled="true" title="Coming soon">
      {icon} {label}
    </span>
  );
}

export default function ProjectCard({ project, number }) {
  const { title, description, tech, status, github, demo, highlights = [] } = project;

  return (
    <article className="card project-card">
      <div className="project-top">
        <span className="project-number" aria-hidden="true">
          {String(number).padStart(2, "0")}
        </span>
        <span className={`status status-${status}`}>{STATUS[status] ?? status}</span>
      </div>

      <h3>{title}</h3>
      <p className="project-desc">{description}</p>

      {highlights.length > 0 && (
        <ul className="highlights">
          {highlights.map((h) => (
            <li key={h}>
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      )}

      <ul className="tags" aria-label="Technologies">
        {tech.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <div className="project-actions">
        <ActionButton href={github} icon={<GithubIcon size={16} />} label="GitHub Repository" primary />
        <ActionButton href={demo} icon={<ExternalLink size={16} aria-hidden="true" />} label="Live Demo" />
      </div>
    </article>
  );
}
