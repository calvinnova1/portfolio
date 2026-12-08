import Link from "next/link";
import { STATUS_LABELS } from "@/data/site";
import ProjectMedia from "./ProjectMedia";
import { ArrowUpRight } from "./Arrow";

export default function WorkCard({ project, index, delay = 0, reveal = true }) {
  return (
    <article data-reveal={reveal ? "" : undefined} style={{ "--d": `${delay}s` }}>
      <Link href={`/work/${project.slug}`} className="work-card" data-cursor="View">
        <div className="work-media">
          <ProjectMedia project={project} index={index} />
          <span className={`work-status status status-${project.status}`}>
            {STATUS_LABELS[project.status] ?? project.status}
          </span>
        </div>
        <div className="work-meta mono muted">
          <span>{project.category || "Project"}</span>
          <span>{project.year}</span>
        </div>
        <h3 className="work-title" style={{ marginTop: 10 }}>
          <span>{project.title}</span>
          <span className="arrow" aria-hidden="true">
            <ArrowUpRight />
          </span>
        </h3>
        <p className="work-desc">{project.description}</p>
        {project.tech.length > 0 && (
          <ul className="work-tags" aria-label="Tech used">
            {project.tech.slice(0, 4).map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
        )}
      </Link>
    </article>
  );
}
