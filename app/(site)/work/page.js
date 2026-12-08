import { getProjects } from "@/lib/projects";
import { SplitText } from "@/components/Text";
import WorkCard from "@/components/WorkCard";
import WorkIndex from "@/components/WorkIndex";

export const revalidate = 300;

export const metadata = {
  title: "Work",
  description: "Machine learning, statistics and data engineering projects by Emmanuel Nwankwo.",
  alternates: { canonical: "/work" },
};

export default async function WorkPage() {
  const projects = await getProjects();
  const items = projects.map((p, i) => ({
    slug: p.slug,
    category: p.category,
    status: p.status,
    node: <WorkCard project={p} index={i} reveal={false} />,
  }));

  return (
    <>
      <section className="page-head container">
        <p className="eyebrow" data-reveal>
          Work · {String(projects.length).padStart(2, "0")} projects
        </p>
        <SplitText as="h1" text="Showcasing models *and* the work behind them." className="display" />
        <p className="lead" data-reveal style={{ "--d": "0.3s" }}>
          Each project has a case study covering the problem, the data, the approach and how it was evaluated.
          Planned work is marked as planned.
        </p>
      </section>
      <section className="container" style={{ paddingBottom: "clamp(96px, 12vw, 180px)" }} aria-label="Projects">
        <div data-reveal>
          <WorkIndex items={items} />
        </div>
      </section>
    </>
  );
}
