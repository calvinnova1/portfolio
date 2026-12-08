"use client";

import { useMemo, useState } from "react";
import { STATUS_LABELS } from "@/data/site";

// Filter row + grid for /work. Cards are rendered on the server and passed in.
export default function WorkIndex({ items }) {
  const [filter, setFilter] = useState("all");

  const filters = useMemo(() => {
    const counts = new Map();
    items.forEach(({ category, status }) => {
      if (category) counts.set(`c:${category}`, (counts.get(`c:${category}`) ?? 0) + 1);
      counts.set(`s:${status}`, (counts.get(`s:${status}`) ?? 0) + 1);
    });
    const cats = [...counts].filter(([k]) => k.startsWith("c:")).map(([k, n]) => ({ key: k, label: k.slice(2), n }));
    const stats = ["completed", "in-progress", "planned"]
      .filter((s) => counts.has(`s:${s}`))
      .map((s) => ({ key: `s:${s}`, label: STATUS_LABELS[s], n: counts.get(`s:${s}`) }));
    return [{ key: "all", label: "All", n: items.length }, ...cats, ...stats];
  }, [items]);

  const visible = items.filter(
    (it) => filter === "all" || filter === `c:${it.category}` || filter === `s:${it.status}`
  );

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button key={f.key} type="button" className="filter" aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>
            {f.label}
            <sup>{String(f.n).padStart(2, "0")}</sup>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} project{visible.length === 1 ? "" : "s"}
      </p>
      <div className="work-grid">
        {visible.map((it) => (
          <div key={it.slug} className="work-item">
            {it.node}
          </div>
        ))}
      </div>
    </>
  );
}
