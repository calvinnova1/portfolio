import Link from "next/link";
import { contact, nav, site } from "@/data/site";
import { SplitText } from "./Text";
import Button from "./Button";
import CopyEmail from "./CopyEmail";
import ToTop from "./ToTop";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="contact" className="dark cta">
      <div className="container">
        <div className="cta-top">
          <div>
            <p className="eyebrow" data-reveal>
              Available for new roles
            </p>
            <SplitText text={contact.heading} className="h2" />
            <p className="lead" data-reveal style={{ "--d": "0.2s", marginTop: 28 }}>
              {contact.text}
            </p>
          </div>
          <div data-reveal style={{ "--d": "0.3s", display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Button href={contact.resume}>Download CV</Button>
          </div>
        </div>

        <div data-reveal>
          <a className="cta-mail" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          <CopyEmail email={contact.email} />
        </div>

        <div className="footer-grid">
          <div>
            <h4>Pages</h4>
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Elsewhere</h4>
            <ul>
              <li>
                <a href={contact.github} target="_blank" rel="noopener noreferrer">
                  GitHub ↗
                </a>
              </li>
              <li>
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a href={contact.resume} target="_blank" rel="noopener noreferrer">
                  Résumé (PDF) ↗
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4>Based in</h4>
            <p>{site.location}</p>
            <p style={{ color: "var(--night-ink-2)" }}>Working worldwide, remote</p>
          </div>
          <div>
            <h4>Navigate</h4>
            <ToTop />
          </div>
        </div>
      </div>

      <div className="container" aria-hidden="true">
        <div className="footer-mega">
          Emmanuel<em className="serif">.</em>
        </div>
      </div>
      <div className="container">
        <div className="footer-base">
          <span>
            © {year} {site.name}. All rights reserved.
          </span>
          <span>{site.role}</span>
        </div>
      </div>
    </footer>
  );
}
