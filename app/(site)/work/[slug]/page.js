import Link from "next/link";
import { notFound } from "next/navigation";
import { STATUS_LABELS } from "@/data/site";
import { getProject, getProjects } from "@/lib/projects";
import { isRealLink } from "@/lib/links";
import { SplitText } from "@/components/Text";
import Button from "@/components/Button";
import ProjectMedia from "@/components/ProjectMedia";
import { ArrowLeft, ArrowUpRight } from "@/components/Arrow";

export const revalidate = 300;

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const found = await getProject(slug);
  if (!found) return {};
  const { project } = found;
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/work/${slug}` },
    openGraph: project.thumbnail ? { images: [project.thumbnail] } : undefined,
  };
}

const hasContent = (v) => (Array.isArray(v) ? v.filter(Boolean).length > 0 : Boolean(v && String(v).trim()));

function Body({ value }) {
  if (Array.isArray(value)) {
    return (
      <ul>
        {value.filter(Boolean).map((v) => (
          <li key={v}>{v}</li>
        ))}
      </ul>
    );
  }
  return String(value)
    .split(/\n\s*\n/)
    .map((para) => <p key={para}>{para}</p>);
}

const SECTIONS = [
  { key: "problem", label: "The problem" },
  { key: "data", label: "The data" },
  { key: "approach", label: "Approach" },
  { key: "evaluation", label: "Evaluation" },
  { key: "next", label: "What's next" },
];

export default async function CaseStudy({ params }) {
  const { slug } = await params;
  const found = await getProject(slug);
  if (!found) notFound();
  const { project, index, projects } = found;
  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : null;
  const cs = project.case_study ?? {};
  const table = cs.results?.columns?.length && cs.results?.rows?.length ? cs.results : null;
  const shown = SECTIONS.filter((s) => hasContent(cs[s.key]) || (s.key === "evaluation" && table));
  const status = STATUS_LABELS[project.status] ?? project.status;

  return (
    <article>
      <header className="case-head container">
        <Link href="/work" className="case-back">
          <ArrowLeft size={16} /> All work
        </Link>
        <div className="case-metarow" data-reveal>
          <span className="chip">{project.year || "—"}</span>
          {project.category && <span className="chip">{project.category}</span>}
          <span className="chip">
            <span className={`status status-${project.status}`}>{status}</span>
          </span>
        </div>
        <SplitText as="h1" text={project.title} className="case-title" />

        <div className="case-intro">
          <div data-reveal style={{ "--d": "0.2s" }}>
            <p className="lead">{project.description}</p>
            {(isRealLink(project.github) || isRealLink(project.demo)) && (
              <div className="case-links">
                {isRealLink(project.demo) && <Button href={project.demo}>View live demo</Button>}
                {isRealLink(project.github) && (
                  <Button href={project.github} variant="ghost">
                    Code on GitHub
                  </Button>
                )}
              </div>
            )}
          </div>
          <dl className="case-dl" data-reveal style={{ "--d": "0.3s" }}>
            <div>
              <dt>Case study</dt>
              <dd>({String(index + 1).padStart(2, "0")})</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{status}</dd>
            </div>
            <div className="wide">
              <dt>Stack</dt>
              <dd>{project.tech.join(", ") || "—"}</dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="container">
        <div className="case-cover" data-reveal="clip">
          <ProjectMedia project={project} index={index} sizes="100vw" priority />
        </div>
      </div>

      <div className="case-body container">
        {shown.length > 0 ? (
          shown.map((s, i) => (
            <section key={s.key} className="case-section" data-reveal>
              <h2>
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                {s.label}
              </h2>
              <div className="case-prose">
                {hasContent(cs[s.key]) && <Body value={cs[s.key]} />}
                {s.key === "evaluation" && table && (
                  <div className="case-table-wrap">
                    <table className="case-table">
                      <thead>
                        <tr>
                          {table.columns.map((c) => (
                            <th key={c} scope="col">
                              {c}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {table.rows.map((row, r) => (
                          <tr key={r}>
                            {row.map((cell, c) => (
                              <td key={c}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </section>
          ))
        ) : (
          <div className="case-pending" data-reveal>
            <span className={`status status-${project.status}`}>{status}</span>
            <p>
              This project is {status.toLowerCase()}. The full write-up (problem, data, approach and evaluation) will
              be published here once the work is done and the results are measured.
            </p>
          </div>
        )}
      </div>

      {next && next.slug !== project.slug && (
        <div className="container">
          <Link href={`/work/${next.slug}`} className="next-project" data-cursor="Next">
            <span className="eyebrow">Next project</span>
            <span className="h2">
              {next.title}
              <span className="arrow" aria-hidden="true">
                <ArrowUpRight size={36} />
              </span>
            </span>
          </Link>
        </div>
      )}
    </article>
  );
}
