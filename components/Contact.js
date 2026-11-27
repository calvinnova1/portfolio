import { Mail, FileDown, ArrowUpRight } from "lucide-react";
import { contact } from "@/data/site";
import { isRealLink } from "@/lib/links";
import { GithubIcon, LinkedinIcon } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function ContactItem({ icon, label, value, href, external = true, download = false }) {
  const real = isRealLink(href);
  const inner = (
    <>
      <span className="icon-tile" aria-hidden="true">
        {icon}
      </span>
      <span className="contact-text">
        <span className="contact-label">{label}</span>
        <span className="contact-value">{value}</span>
      </span>
      {real && <ArrowUpRight size={18} className="contact-arrow" aria-hidden="true" />}
    </>
  );

  if (!real) {
    return (
      <span className="card contact-item is-disabled" aria-disabled="true" title="Placeholder: update in data/site.js">
        {inner}
      </span>
    );
  }
  return (
    <a
      className="card contact-item"
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download: true } : {})}
    >
      {inner}
    </a>
  );
}

export default function Contact() {
  const emailHref = `mailto:${contact.email}`;
  const stripScheme = (u) => u.replace(/^https?:\/\/(www\.)?/, "");

  return (
    <section id="contact" className="section section-alt" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading index="04" label="Contact" title={contact.heading} id="contact-title" />

        <Reveal>
          <p className="contact-lead">{contact.text}</p>
        </Reveal>

        <div className="contact-grid">
          <Reveal delay={0}>
            <ContactItem
              icon={<Mail size={20} />}
              label="Email"
              value={contact.email}
              href={emailHref}
              external={false}
            />
          </Reveal>
          <Reveal delay={60}>
            <ContactItem icon={<GithubIcon size={20} />} label="GitHub" value={stripScheme(contact.github)} href={contact.github} />
          </Reveal>
          <Reveal delay={120}>
            <ContactItem icon={<LinkedinIcon size={20} />} label="LinkedIn" value={stripScheme(contact.linkedin)} href={contact.linkedin} />
          </Reveal>
          <Reveal delay={180}>
            <ContactItem
              icon={<FileDown size={20} />}
              label="Resume"
              value="Download Resume (PDF)"
              href={contact.resume}
              external={false}
              download
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
