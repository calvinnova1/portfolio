import Image from "next/image";
import { hero, intro, services, process, toolkit, faqs, site, about, contact } from "@/data/site";
import { getFeaturedProjects } from "@/lib/projects";
import { SplitText, Rich } from "@/components/Text";
import Button from "@/components/Button";
import WorkCard from "@/components/WorkCard";

export const revalidate = 300;

function Hero() {
  return (
    <section className="hero container" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div>
          <p className="hero-hello" data-reveal>
            <span className="live-dot" aria-hidden="true" />
            <span>{hero.hello}</span>
            <span className="sep" aria-hidden="true" />
            <span className="avail">{site.availability}</span>
          </p>
          <SplitText as="h1" id="hero-title" text={hero.headline} className="display" delay={0.1} />
        </div>
        <figure className="portrait" data-reveal="clip" style={{ "--d": "0.2s" }}>
          <Image
            src={site.portrait}
            alt={`Portrait of ${site.name}`}
            fill
            priority
            sizes="(max-width: 860px) 100vw, 40vw"
          />
          <div className="portrait-badge" aria-hidden="true">
            <svg viewBox="0 0 104 104">
              <defs>
                <path id="badge-circle" d="M52,52 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <text>
                <textPath href="#badge-circle">Statistician • ML Engineer • </textPath>
              </text>
            </svg>
            <span className="serif" style={{ fontSize: 26 }}>
              E.
            </span>
          </div>
          <figcaption className="portrait-tag">
            <span>
              <span className="mono">Based in</span>
              <strong>{site.location}</strong>
            </span>
            <span className="mono">Stats × ML</span>
          </figcaption>
        </figure>
      </div>

      <div className="hero-bottom">
        <div data-reveal style={{ "--d": "0.4s" }}>
          <p className="lead">{hero.intro}</p>
          <div className="hero-actions">
            <Button href="/work">See my work</Button>
            <Button href={`mailto:${contact.email}`} variant="ghost">
              Let&apos;s talk
            </Button>
          </div>
        </div>
        <div className="scroll-cue mono" aria-hidden="true">
          <span>Scroll</span>
          <span className="track" />
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = toolkit;
  const group = (hidden) => (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <span key={t} className="marquee-item">
          {t}
        </span>
      ))}
    </div>
  );
  return (
    <div className="marquee" role="region" aria-label="Toolkit">
      <div className="marquee-track">
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}

async function SelectedWork() {
  const projects = await getFeaturedProjects();
  return (
    <section className="section container" aria-labelledby="work-title">
      <div className="section-head">
        <div>
          <p className="eyebrow" data-reveal>
            Selected work
          </p>
          <SplitText as="h2" id="work-title" text="Models, dashboards *&* pipelines." className="h2" />
        </div>
        <div data-reveal>
          <Button href="/work" variant="ghost">
            View all work
          </Button>
        </div>
      </div>
      <div className="work-grid featured">
        {projects.map((p, i) => (
          <WorkCard key={p.slug} project={p} index={i} delay={(i % 2) * 0.12} />
        ))}
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="section-tight container" aria-labelledby="intro-title">
      <div className="duo">
        <div className="duo-media">
          <figure className="portrait" data-reveal="clip">
            <Image src={site.portrait} alt="" fill sizes="(max-width: 860px) 100vw, 36vw" />
          </figure>
        </div>
        <div className="duo-body">
          <p className="eyebrow" data-reveal>
            {intro.label}
          </p>
          <SplitText as="h2" id="intro-title" text={intro.heading} className="h2" />
          <div className="prose" data-reveal>
            {intro.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="facts">
            {about.highlights.map((h, i) => (
              <div key={h.label} className="fact" data-reveal style={{ "--d": `${i * 0.08}s` }}>
                <div className="fact-value">{h.value}</div>
                <p className="fact-label">{h.label}</p>
              </div>
            ))}
          </div>
          <div data-reveal style={{ marginTop: 40 }}>
            <Button href="/about">More about me</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="dark section" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow" data-reveal>
              What I do
            </p>
            <SplitText as="h2" id="services-title" text="Three ways I can *help.*" className="h2" />
          </div>
          <p className="lead" data-reveal>
            From the first question about the data to a model running in production.
          </p>
        </div>
        <div className="services">
          {services.map((s, i) => (
            <article key={s.title} className="service" data-reveal>
              <span className="service-num">({String(i + 1).padStart(2, "0")})</span>
              <h3>{s.title}</h3>
              <div>
                <p>{s.text}</p>
                <ul className="work-tags">
                  {s.tags.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <ol className="process" aria-label="How I work">
          {process.map((step, i) => (
            <li key={step.title} className="step" data-reveal style={{ "--d": `${i * 0.1}s` }}>
              <span className="mono">Step {String(i + 1).padStart(2, "0")}</span>
              <h4>{step.title}</h4>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="section container" aria-labelledby="faq-title">
      <div className="faq-grid">
        <div>
          <p className="eyebrow" data-reveal>
            Quick answers
          </p>
          <SplitText as="h2" id="faq-title" text="Good *questions.*" className="h2" />
        </div>
        <div className="faq-list" data-reveal>
          {faqs.map((f, i) => (
            <details key={f.q} className="faq" open={i === 0}>
              <summary>
                {f.q}
                <span className="plus" aria-hidden="true" />
              </summary>
              <p className="answer">
                <Rich text={f.a} />
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <SelectedWork />
      <Intro />
      <Services />
      <Faq />
    </>
  );
}
