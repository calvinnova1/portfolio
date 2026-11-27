import { Code2, Database, BrainCircuit, Wrench, Server } from "lucide-react";
import { skills } from "@/data/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const icons = {
  code: Code2,
  database: Database,
  brain: BrainCircuit,
  wrench: Wrench,
  server: Server,
};

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading index="03" label="Technical Skills" title="Tools and techniques I work with." id="skills-title" />

        <div className="skills-grid">
          {skills.map((group, i) => {
            const Icon = icons[group.icon] ?? Code2;
            return (
              <Reveal key={group.category} delay={(i % 3) * 80} className="card skill-card">
                <div className="skill-head">
                  <span className="icon-tile" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <h3>{group.category}</h3>
                </div>
                <ul className="tags">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
