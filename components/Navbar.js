"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { nav, site, contact } from "@/data/site";
import { isRealLink } from "@/lib/links";
import ThemeToggle from "./ThemeToggle";

function CvLink({ className }) {
  if (!isRealLink(contact.resume)) return null;
  return (
    <a href={contact.resume} className={className} target="_blank" rel="noopener noreferrer">
      CV <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const openBtn = useRef(null);
  const closeBtn = useRef(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      closeBtn.current?.focus();
    } else {
      document.body.style.overflow = "";
      if (wasOpen.current) openBtn.current?.focus();
    }
    wasOpen.current = open;

    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="/#top" className="pill">
          © {site.shortName}
        </a>

        <div className="nav-right">
          <nav className="nav-links" aria-label="Primary">
            {nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <span className="nav-desktop-only">
            <ThemeToggle />
          </span>
          <span className="nav-desktop-only">
            <CvLink className="pill pill-solid" />
          </span>
          <button
            ref={openBtn}
            type="button"
            className="nav-menu-btn"
            aria-expanded={open}
            aria-controls="menu-overlay"
            onClick={() => setOpen(true)}
          >
            Menu
          </button>
        </div>
      </div>

      <div
        id="menu-overlay"
        className={`menu-overlay ${open ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        inert={!open}
      >
        <div className="menu-overlay-top">
          <a href="/#top" className="pill" onClick={close}>
            © {site.shortName}
          </a>
          <button ref={closeBtn} type="button" className="nav-menu-btn" aria-label="Close menu" onClick={close}>
            <X size={22} aria-hidden="true" style={{ margin: "auto" }} />
          </button>
        </div>
        <nav aria-label="Mobile">
          <ul>
            {nav.map((item, i) => (
              <li key={item.href}>
                <a href={item.href} onClick={close}>
                  <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu-overlay-bottom">
          <ThemeToggle />
          <CvLink className="pill pill-solid" />
        </div>
      </div>
    </header>
  );
}
