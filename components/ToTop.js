"use client";

export default function ToTop() {
  return (
    <button
      type="button"
      className="to-top"
      onClick={() => (window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }))}
    >
      Back to top ↑
    </button>
  );
}
