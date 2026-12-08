"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site, contact } from "@/data/site";
import Button from "./Button";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const btnRef = useRef(null);
  const menuRef = useRef(null);

  // Glass background once scrolled; hide while scrolling down, show on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setHidden(y > 300 && y > last + 2);
      if (y < last - 2) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    window.__lenis?.stop();
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector("a")?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.__lenis?.start();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isCurrent = (href) => (href === "/" ? pathname === "/" : !href.includes("#") && pathname.startsWith(href));
  const cls = ["header", scrolled && "is-scrolled", hidden && !open && "is-hidden", open && "menu-open"]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <header className={cls}>
        <div className="container">
          <div className="header-inner">
            <Link href="/" className="wordmark" aria-label={`${site.name}, home`}>
              {site.wordmark.replace(/\.$/, "")}
              <span className="dot">.</span>
            </Link>
            <nav className="nav" aria-label="Primary">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} aria-current={isCurrent(item.href) ? "page" : undefined}>
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="header-actions">
              <Button href={`mailto:${contact.email}`} size="sm" className="header-cta">
                Let&apos;s talk
              </Button>
              <button
                ref={btnRef}
                type="button"
                className="menu-btn"
                aria-expanded={open}
                aria-controls="site-menu"
                onClick={() => setOpen((o) => !o)}
              >
                <span>{open ? "Close" : "Menu"}</span>
                <span className="bars" aria-hidden="true">
                  <i />
                  <i />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        id="site-menu"
        ref={menuRef}
        className={`menu ${open ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
      >
        <nav className="menu-list" aria-label="Menu">
          {[...nav, { label: "Résumé", href: contact.resume }].map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              {...(item.href.endsWith(".pdf") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <small>{String(i + 1).padStart(2, "0")}</small>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="menu-foot">
          <a href={`mailto:${contact.email}`} tabIndex={open ? 0 : -1}>
            {contact.email}
          </a>
          <span style={{ display: "flex", gap: 20 }}>
            <a href={contact.github} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>
              GitHub
            </a>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>
              LinkedIn
            </a>
          </span>
        </div>
      </div>
    </>
  );
}
