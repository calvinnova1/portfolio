import { BarChart3, Cpu, Rocket } from "lucide-react";
import { about } from "@/data/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const focusIcons = [BarChart3, Cpu, Rocket];

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading index="01" label="About" title={about.heading} id="about-title" />

        <div className="about-layout">
          <Reveal className="about-copy">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>

          <ul className="focus-list">
            {about.focus.map((f, i) => {
              const Icon = focusIcons[i % focusIcons.length];
              return (
                <Reveal as="li" key={f.title} delay={i * 80} className="card focus-card">
                  <span className="icon-tile" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
