import { ArrowUpRight, FileDown } from "lucide-react";
import { contact, site } from "@/data/site";
import { isRealLink } from "@/lib/links";
import CopyButton from "./CopyButton";

export default function Contact() {
  const emailReal = isRealLink(contact.email);
  const mailto = `mailto:${contact.email}`;
  const links = [
    { label: "GitHub", href: contact.github },
    { label: "LinkedIn", href: contact.linkedin },
  ].filter((l) => isRealLink(l.href));

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div>
          <h2 id="contact-title" className="contact-title">
            {contact.heading}
          </h2>
          <p className="contact-lead">{contact.text}</p>

          {emailReal && (
            <div className="email-pill">
              <a href={mailto}>{contact.email}</a>
              <CopyButton value={contact.email} label="Copy" />
            </div>
          )}

          <div className="contact-links">
            {links.map((l) => (
              <a key={l.label} href={l.href} className="link-underline" target="_blank" rel="noopener noreferrer">
                {l.label} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}
            {isRealLink(contact.resume) && (
              <a href={contact.resume} className="link-underline" download>
                Download CV <FileDown size={16} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {emailReal && (
          <a href={mailto} className="cta-circle">
            <span>Email {site.shortName}</span>
            <ArrowUpRight size={28} aria-hidden="true" style={{ margin: "0 auto" }} />
          </a>
        )}
      </div>
    </section>
  );
}
