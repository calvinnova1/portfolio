import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects, STATUS_LABELS } from "@/data/site";
import { isRealLink } from "@/lib/links";
import { GithubIcon } from "@/components/Icons";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Thumb from "@/components/Thumb";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/work/${slug}` },
  };
}

function Body({ value }) {
  if (Array.isArray(value)) {
    return (
      <ul>
        {value.map((v) => (
          <li key={v}>{v}</li>
        ))}
      </ul>
    );
  }
  return value
    .split(/\n\s*\n/)
    .map((para) => <p key={para}>{para}</p>);
}

function CaseSection({ label, children }) {
  return (
    <section className="case-section">
      <div className="container grid-12">
        <h2 className="label col-label">{label}</h2>
        <div className="col-content case-body">{children}</div>
      </div>
    </section>
  );
}

const hasContent = (v) => (Array.isArray(v) ? v.length > 0 : Boolean(v && String(v).trim()));

export default async function CaseStudy({ params }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const cs = project.caseStudy ?? {};
  const num = String(index + 1).padStart(2, "0");

  const sections = [
    { key: "problem", label: "Problem" },
    { key: "data", label: "Data" },
    { key: "approach", label: "Approach" },
    { key: "evaluation", label: "Evaluation" },
    { key: "next", label: "What I would do next" },
  ];
  const hasTable = cs.results?.columns?.length && cs.results?.rows?.length;
  const anyContent = sections.some((s) => hasContent(cs[s.key])) || hasTable;

  return (
    <>
      <Navbar />
      <main id="main">
        <article id="top" className="case">
          <header className="container">
            <Link href="/#work" className="case-back">
              <ArrowLeft size={16} aria-hidden="true" /> All work
            </Link>
            <p className="label">Case study ({num})</p>
            <h1 className="case-title" style={{ marginTop: 16 }}>
              {project.title}
            </h1>
            <p className="case-lead">{project.description}</p>

            <dl className="case-meta">
              <div>
                <dt>Status</dt>
                <dd>
                  <span className={`status status-${project.status}`}>
                    {STATUS_LABELS[project.status] ?? project.status}
                  </span>
                </dd>
              </div>
              <div>
                <dt>Year</dt>
                <dd>{project.year || "–"}</dd>
              </div>
              <div style={{ gridColumn: "span 2" }}>
                <dt>Tech</dt>
                <dd>{project.tech.join(", ")}</dd>
              </div>
            </dl>

            {(isRealLink(project.github) || isRealLink(project.demo)) && (
              <div className="case-links">
                {isRealLink(project.github) && (
                  <a href={project.github} className="pill" target="_blank" rel="noopener noreferrer">
                    <GithubIcon size={16} /> Code on GitHub
                  </a>
                )}
                {isRealLink(project.demo) && (
                  <a href={project.demo} className="pill pill-solid" target="_blank" rel="noopener noreferrer">
                    Live demo <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
              </div>
            )}

            {project.thumbnail && (
              <div className="case-hero-thumb">
                <Thumb src={project.thumbnail} alt={`${project.title} preview`} priority />
              </div>
            )}
          </header>

          <div style={{ marginTop: "clamp(48px, 7vw, 96px)" }}>
            {anyContent ? (
              sections.map((s) => {
                const showTable = s.key === "evaluation" && hasTable;
                if (!hasContent(cs[s.key]) && !showTable) return null;
                return (
                  <CaseSection key={s.key} label={s.label}>
                    {hasContent(cs[s.key]) && <Body value={cs[s.key]} />}
                    {showTable && (
                      <div className="case-table-wrap">
                        <table className="case-table">
                          <thead>
                            <tr>
                              {cs.results.columns.map((c) => (
                                <th key={c} scope="col">
                                  {c}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {cs.results.rows.map((row, i) => (
                              <tr key={i}>
                                {row.map((cell, j) => (
                                  <td key={j}>{cell}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </CaseSection>
                );
              })
            ) : (
              <div className="case-pending">
                <div className="container grid-12">
                  <p className="label col-label">Write-up</p>
                  <p className="col-content" style={{ maxWidth: "60ch" }}>
                    This project is {STATUS_LABELS[project.status]?.toLowerCase() ?? project.status}. The write-up
                    (problem, data, approach and evaluation) will go here once the work is done and the results are
                    measured.
                  </p>
                </div>
              </div>
            )}
          </div>

          {next && next.slug !== project.slug && (
            <div className="container">
              <Link href={`/work/${next.slug}`} className="case-next">
                <span className="label">Next project</span>
                <span className="case-next-title">
                  {next.title}
                  <ArrowUpRight size={48} aria-hidden="true" style={{ flexShrink: 0 }} />
                </span>
              </Link>
            </div>
          )}
        </article>
      </main>
      <Footer />
    </>
  );
}
