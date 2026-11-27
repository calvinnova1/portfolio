import { projects } from "@/data/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="section section-alt" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading index="02" label="Featured Projects" title="Things I'm building." id="projects-title" />

        <div className="project-grid">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={(i % 2) * 90} className="project-slot">
              <ProjectCard project={project} number={i + 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
