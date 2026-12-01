import { about } from "@/data/site";
import WordReveal from "./WordReveal";

export default function About() {
  const facts = about.facts.filter((f) => f.value);

  return (
    <section id="about" className="section" aria-labelledby="about-label">
      <div className="container grid-12">
        <p className="label col-label" id="about-label">
          About
        </p>
        <div className="col-content">
          <WordReveal text={about.statement} as="h2" className="statement" />

          <div className="about-body">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          {facts.length > 0 && (
            <dl className="facts" style={{ "--cols": facts.length }}>
              {facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}
