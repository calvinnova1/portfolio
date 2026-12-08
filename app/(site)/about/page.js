import Image from "next/image";
import { about, contact, faqs, site } from "@/data/site";
import { SplitText } from "@/components/Text";
import Button from "@/components/Button";

export const metadata = {
  title: "About",
  description: `${site.name}: statistician and machine learning engineer based in ${site.location}. Education, skills and certifications.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="page-head container">
        <div className="about-hero">
          <div>
            <p className="eyebrow" data-reveal>
              {site.name}
            </p>
            <SplitText as="h1" text="my *profile.*" className="display" />
            <p className="lead" data-reveal style={{ "--d": "0.25s" }}>
              {about.summary}
            </p>
            <div className="hero-actions" data-reveal style={{ "--d": "0.35s" }}>
              <Button href="/work">View my work</Button>
              <Button href={contact.resume} variant="ghost">
                Download CV
              </Button>
            </div>
          </div>
          <figure className="portrait" data-reveal="clip" style={{ "--d": "0.15s" }}>
            <Image src={site.portrait} alt={`Portrait of ${site.name}`} fill priority sizes="(max-width: 860px) 100vw, 34vw" />
            <figcaption className="portrait-tag">
              <span>
                <span className="mono">Based in</span>
                <strong>{site.location}</strong>
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section-tight container" aria-labelledby="highlights">
        <p className="eyebrow" data-reveal id="highlights">
          At a glance
        </p>
        <div className="facts" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
          {about.highlights.map((h, i) => (
            <div key={h.label} className="fact" data-reveal style={{ "--d": `${i * 0.08}s`, borderRight: 0 }}>
              <div className="fact-value">{h.value}</div>
              <p className="fact-label">{h.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-tight container" aria-labelledby="stack-title">
        <div className="section-head">
          <div>
            <p className="eyebrow" data-reveal>
              Toolkit
            </p>
            <SplitText as="h2" id="stack-title" text="What I work *with.*" className="h2" />
          </div>
        </div>
        <div className="stack-grid">
          {about.stack.map((g, i) => (
            <div key={g.group} className="stack-col" data-reveal style={{ "--d": `${i * 0.08}s` }}>
              <h3>{g.group}</h3>
              <ul className="work-tags">
                {g.items.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section-tight container" aria-labelledby="edu-title">
        <div className="section-head">
          <div>
            <p className="eyebrow" data-reveal>
              Education & training
            </p>
            <SplitText as="h2" id="edu-title" text="Where I *learned.*" className="h2" />
          </div>
        </div>
        <div className="timeline">
          {[...about.education, ...about.certifications].map((e, i) => (
            <div key={e.title} className="timeline-row" data-reveal>
              <span className="mono muted">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3>{e.title}</h3>
                <p className="org">{e.org}</p>
              </div>
              <p className="muted">{e.note || (i === 0 ? "" : "Certification")}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section container" aria-labelledby="about-faq">
        <div className="faq-grid">
          <div>
            <p className="eyebrow" data-reveal>
              FAQ
            </p>
            <SplitText as="h2" id="about-faq" text="Before you *ask.*" className="h2" />
          </div>
          <div className="faq-list" data-reveal>
            {faqs.map((f) => (
              <details key={f.q} className="faq">
                <summary>
                  {f.q}
                  <span className="plus" aria-hidden="true" />
                </summary>
                <p className="answer">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
