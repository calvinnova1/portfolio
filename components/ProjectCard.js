import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { STATUS_LABELS } from "@/data/site";
import Thumb from "./Thumb";

// One full-width numbered row in the Work list.
export default function ProjectCard({ project, number }) {
  const { slug, title, description, tech, status, thumbnail } = project;
  const num = String(number).padStart(2, "0");

  return (
    <li className="work-row">
      <Link href={`/work/${slug}`} className="work-link">
        <span className="work-num mono">({num})</span>
        <div className="work-main">
          <div className="work-title-line">
            <h3 className="work-title">{title}</h3>
            <span className={`status status-${status}`}>{STATUS_LABELS[status] ?? status}</span>
          </div>
          <p className="work-tags mono">{tech.join(" / ")}</p>
          <p className="work-desc">{description}</p>
          <span className="work-cta">
            Read the case study <ArrowUpRight size={16} aria-hidden="true" />
          </span>
        </div>
        <Thumb src={thumbnail} alt={`${title} preview`} label={`(${num}) ${title}`} />
      </Link>
    </li>
  );
}
