import { ArrowRight, Mail } from "lucide-react";
import { hero, contact } from "@/data/site";
import { GithubIcon } from "./Icons";
import { isRealLink } from "@/lib/links";

export default function Hero() {
  const githubReal = isRealLink(contact.github);

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="container hero-inner">
        <p className="badge fade-in" style={{ animationDelay: "0ms" }}>
          <span className="badge-dot" aria-hidden="true" />
          {hero.badge}
        </p>

        <h1 id="hero-title" className="fade-in" style={{ animationDelay: "100ms" }}>
          {hero.headline}
        </h1>

        <p className="hero-sub fade-in" style={{ animationDelay: "200ms" }}>
          {hero.subheadline}
        </p>

        <p className="hero-intro fade-in" style={{ animationDelay: "300ms" }}>
          {hero.intro}
        </p>

        <div className="hero-actions fade-in" style={{ animationDelay: "400ms" }}>
          <a href="#projects" className="btn btn-primary">
            View Projects <ArrowRight size={18} aria-hidden="true" />
          </a>
          {githubReal ? (
            <a href={contact.github} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
              <GithubIcon /> GitHub
            </a>
          ) : (
            <span className="btn btn-secondary is-disabled" aria-disabled="true">
              <GithubIcon /> GitHub
            </span>
          )}
          <a href="#contact" className="btn btn-ghost">
            <Mail size={18} aria-hidden="true" /> Contact Me
          </a>
        </div>

        <ul className="role-chips fade-in" style={{ animationDelay: "500ms" }} aria-label="Roles">
          {hero.roles.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
