"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Smooth scrolling, scroll reveals and the "View" cursor, for the public site.
export default function SiteEffects() {
  const pathname = usePathname();
  const cursorRef = useRef(null);

  // Lenis smooth scroll
  useEffect(() => {
    if (reduced()) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    window.__lenis = lenis;
    let id;
    const raf = (t) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  // After the intro has played, later route changes animate without the boot delay.
  useEffect(() => {
    const t = setTimeout(() => document.documentElement.classList.add("seen"), 2600);
    return () => clearTimeout(t);
  }, []);

  // Back to top on navigation
  useEffect(() => {
    window.__lenis?.scrollTo(0, { immediate: true });
  }, [pathname]);

  // Reveal on scroll (re-scanned on every route change)
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]:not(.is-in), .split:not(.is-in), .portrait:not(.is-in)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // Cursor label over [data-cursor] elements
  useEffect(() => {
    const el = cursorRef.current;
    if (!el || !window.matchMedia("(hover: hover)").matches) return;
    const move = (e) => {
      el.style.setProperty("--x", `${e.clientX}px`);
      el.style.setProperty("--y", `${e.clientY}px`);
      const target = e.target.closest?.("[data-cursor]");
      if (target) {
        el.textContent = target.getAttribute("data-cursor");
        el.classList.add("is-on");
      } else {
        el.classList.remove("is-on");
      }
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return <div ref={cursorRef} className="cursor" aria-hidden="true" />;
}
