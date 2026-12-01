"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

/* ─────────────── Models (plain JS, no libraries) ─────────────── */

// Ordinary least squares for y = a + b·x, plus R².
function fitLinear(points) {
  const n = points.length;
  if (n < 2) return null;
  let mx = 0;
  let my = 0;
  for (const p of points) {
    mx += p.x;
    my += p.y;
  }
  mx /= n;
  my /= n;
  let sxx = 0;
  let sxy = 0;
  let syy = 0;
  for (const p of points) {
    const dx = p.x - mx;
    const dy = p.y - my;
    sxx += dx * dx;
    sxy += dx * dy;
    syy += dy * dy;
  }
  if (sxx === 0) return null; // vertical stack of points: slope undefined
  const slope = sxy / sxx;
  const intercept = my - slope * mx;
  let ssRes = 0;
  for (const p of points) {
    const r = p.y - (intercept + slope * p.x);
    ssRes += r * r;
  }
  const r2 = syy === 0 ? 1 : 1 - ssRes / syy;
  return { slope, intercept, r2, n };
}

// Small seeded PRNG so k-means runs are reproducible for the same points.
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const dist2 = (a, b) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2;

// Lloyd's algorithm with random initial centroids. Returns every iteration so it can be animated.
function kmeansHistory(points, k, seed = 18) {
  if (points.length < k) return [];
  const rand = mulberry32(seed + points.length * 31 + k);

  // Forgy initialisation: k distinct random points. Slower to converge than
  // k-means++, which makes the iterations visible.
  const idx = points.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  const centroids = idx.slice(0, k).map((i) => points[i]);

  let cs = centroids.map((c) => ({ ...c }));
  const history = [];
  for (let iter = 0; iter < 50; iter++) {
    const labels = points.map((p) => {
      let best = 0;
      let bestD = Infinity;
      cs.forEach((c, j) => {
        const dd = dist2(p, c);
        if (dd < bestD) {
          bestD = dd;
          best = j;
        }
      });
      return best;
    });
    const inertia = points.reduce((s, p, i) => s + dist2(p, cs[labels[i]]), 0);
    history.push({ centroids: cs, labels, inertia });

    const next = cs.map((c, j) => {
      let sx = 0;
      let sy = 0;
      let m = 0;
      points.forEach((p, i) => {
        if (labels[i] === j) {
          sx += p.x;
          sy += p.y;
          m++;
        }
      });
      return m ? { x: sx / m, y: sy / m } : c;
    });
    const moved = next.some((c, j) => dist2(c, cs[j]) > 1e-12);
    cs = next;
    if (!moved) break;
  }
  return history;
}

function samplePoints(mode) {
  const rand = mulberry32(mode === "regression" ? 11 : 23);
  const gauss = () => {
    const u = 1 - rand();
    const v = rand();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };
  const clamp = (v) => Math.min(0.97, Math.max(0.03, v));
  if (mode === "regression") {
    return Array.from({ length: 24 }, () => {
      const x = 0.08 + rand() * 0.84;
      return { x, y: clamp(0.15 + 0.65 * x + gauss() * 0.07) };
    });
  }
  const centres = [
    { x: 0.25, y: 0.7 },
    { x: 0.7, y: 0.72 },
    { x: 0.5, y: 0.25 },
  ];
  return centres.flatMap((c) =>
    Array.from({ length: 14 }, () => ({ x: clamp(c.x + gauss() * 0.07), y: clamp(c.y + gauss() * 0.08) }))
  );
}

/* ─────────────── Component ─────────────── */

const CLUSTER_COLORS = ["#FF5A1F", "#3B82F6", "#3FB950", "#D29922", "#A371F7"];
const PAD = 28;

function readTheme() {
  const s = getComputedStyle(document.documentElement);
  const v = (name) => s.getPropertyValue(name).trim();
  return { text: v("--text"), muted: v("--text-muted"), border: v("--border"), accent: v("--accent") };
}

export default function Playground() {
  const canvasRef = useRef(null);
  const [mode, setMode] = useState("regression");
  const [k, setK] = useState(3);
  const [seed, setSeed] = useState(18);
  const [points, setPoints] = useState(() => samplePoints("regression"));
  const [step, setStep] = useState(0);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [themeTick, setThemeTick] = useState(0);

  const fit = useMemo(() => (mode === "regression" ? fitLinear(points) : null), [mode, points]);
  const history = useMemo(() => (mode === "kmeans" ? kmeansHistory(points, k, seed) : []), [mode, points, k, seed]);
  const frame = history[Math.min(step, history.length - 1)];

  // Track canvas size.
  useEffect(() => {
    const el = canvasRef.current;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ w: width, h: height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Redraw when the theme changes.
  useEffect(() => {
    const mo = new MutationObserver(() => setThemeTick((t) => t + 1));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);

  // Animate k-means iterations one step at a time.
  useEffect(() => {
    if (mode !== "kmeans" || history.length === 0) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setStep(history.length - 1);
      return;
    }
    setStep(0);
    let i = 0;
    const id = setInterval(() => {
      i++;
      if (i >= history.length) return clearInterval(id);
      setStep(i);
    }, 450);
    return () => clearInterval(id);
  }, [mode, history]);

  const toPx = useCallback(
    (p) => ({ x: PAD + p.x * (size.w - 2 * PAD), y: size.h - PAD - p.y * (size.h - 2 * PAD) }),
    [size]
  );

  // Draw.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !size.w) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(size.w * dpr);
    canvas.height = Math.round(size.h * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size.w, size.h);
    const t = readTheme();

    // Grid
    ctx.strokeStyle = t.border;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 10; i++) {
      const gx = PAD + (i / 10) * (size.w - 2 * PAD);
      const gy = PAD + (i / 10) * (size.h - 2 * PAD);
      ctx.beginPath();
      ctx.moveTo(gx + 0.5, PAD);
      ctx.lineTo(gx + 0.5, size.h - PAD);
      ctx.moveTo(PAD, gy + 0.5);
      ctx.lineTo(size.w - PAD, gy + 0.5);
      ctx.stroke();
    }

    if (mode === "regression") {
      if (fit) {
        // Residuals
        ctx.strokeStyle = t.muted;
        ctx.globalAlpha = 0.5;
        ctx.setLineDash([3, 3]);
        for (const p of points) {
          const a = toPx(p);
          const b = toPx({ x: p.x, y: fit.intercept + fit.slope * p.x });
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
        ctx.setLineDash([]);
        ctx.globalAlpha = 1;
        // Fitted line, clipped to the plot area
        ctx.save();
        ctx.beginPath();
        ctx.rect(PAD, PAD, size.w - 2 * PAD, size.h - 2 * PAD);
        ctx.clip();
        const a = toPx({ x: 0, y: fit.intercept });
        const b = toPx({ x: 1, y: fit.intercept + fit.slope });
        ctx.strokeStyle = t.accent;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = t.text;
      for (const p of points) {
        const q = toPx(p);
        ctx.beginPath();
        ctx.arc(q.x, q.y, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      points.forEach((p, i) => {
        const q = toPx(p);
        ctx.fillStyle = frame ? CLUSTER_COLORS[frame.labels[i] % CLUSTER_COLORS.length] : t.text;
        ctx.beginPath();
        ctx.arc(q.x, q.y, 5, 0, Math.PI * 2);
        ctx.fill();
      });
      if (frame) {
        frame.centroids.forEach((c, j) => {
          const q = toPx(c);
          ctx.strokeStyle = t.text;
          ctx.fillStyle = CLUSTER_COLORS[j % CLUSTER_COLORS.length];
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(q.x, q.y, 10, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(q.x - 4, q.y);
          ctx.lineTo(q.x + 4, q.y);
          ctx.moveTo(q.x, q.y - 4);
          ctx.lineTo(q.x, q.y + 4);
          ctx.stroke();
        });
      }
    }
  }, [size, points, mode, fit, frame, toPx, themeTick]);

  const onPointerDown = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - PAD) / (rect.width - 2 * PAD);
    const y = 1 - (e.clientY - rect.top - PAD) / (rect.height - 2 * PAD);
    if (x < 0 || x > 1 || y < 0 || y > 1) return;
    setPoints((ps) => [...ps, { x, y }]);
  };

  const switchMode = (m) => {
    if (m === mode) return;
    setMode(m);
    setPoints(samplePoints(m));
  };

  const fmt = (v, d = 3) => (Number.isFinite(v) ? v.toFixed(d) : "–");

  let stats;
  if (mode === "regression") {
    stats = (
      <>
        <span>
          n = <strong>{points.length}</strong>
        </span>
        <span>
          ŷ = <strong>{fit ? `${fmt(fit.intercept, 2)} + ${fmt(fit.slope, 2)}x` : "–"}</strong>
        </span>
        <span>
          R² = <strong>{fit ? fmt(fit.r2) : "–"}</strong>
        </span>
      </>
    );
  } else {
    stats = (
      <>
        <span>
          n = <strong>{points.length}</strong>, k = <strong>{k}</strong>
        </span>
        <span>
          iteration <strong>{frame ? `${step + 1} / ${history.length}` : "–"}</strong>
        </span>
        <span>
          inertia <strong>{frame ? fmt(frame.inertia) : "–"}</strong>
        </span>
      </>
    );
  }

  const minPoints = mode === "regression" ? 2 : k;
  const summary =
    mode === "regression"
      ? fit
        ? `Linear regression on ${points.length} points: y = ${fmt(fit.intercept, 2)} + ${fmt(fit.slope, 2)}x, R² ${fmt(fit.r2)}.`
        : `Linear regression: add at least 2 points with different x values.`
      : frame
        ? `k-means with k = ${k} on ${points.length} points, iteration ${step + 1} of ${history.length}.`
        : `k-means: add at least ${k} points.`;

  return (
    <section id="playground" className="section" aria-labelledby="playground-label">
      <div className="container grid-12">
        <p className="label col-label" id="playground-label">
          Playground
        </p>
        <div className="col-content">
          <div className="playground-head">
            <h2>Click to add data. The model refits as you go.</h2>
            <div className="segmented" role="group" aria-label="Model">
              <button type="button" aria-pressed={mode === "regression"} onClick={() => switchMode("regression")}>
                Regression
              </button>
              <button type="button" aria-pressed={mode === "kmeans"} onClick={() => switchMode("kmeans")}>
                k-means
              </button>
            </div>
          </div>

          <div className="playground-frame">
            <canvas
              ref={canvasRef}
              className="playground-canvas"
              onPointerDown={onPointerDown}
              role="img"
              aria-label={summary}
            />
            {points.length < minPoints && (
              <p className="playground-empty">
                {points.length === 0 ? "Click anywhere to add a point" : `Add ${minPoints - points.length} more`}
              </p>
            )}
            <div className="playground-hud">
              <p className="playground-stats" aria-hidden="true">
                {stats}
              </p>
              <div className="playground-actions">
                {mode === "kmeans" && (
                  <label className="pill pill-sm playground-k">
                    <span>k</span>
                    <select
                      value={k}
                      onChange={(e) => setK(Number(e.target.value))}
                      style={{ background: "transparent", border: 0, color: "inherit", font: "inherit" }}
                    >
                      {[2, 3, 4, 5].map((v) => (
                        <option key={v} value={v}>
                          {v}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
                {mode === "kmeans" && (
                  <button type="button" className="pill pill-sm" onClick={() => setSeed((v) => v + 1)}>
                    Re-run
                  </button>
                )}
                <button type="button" className="pill pill-sm" onClick={() => setPoints(samplePoints(mode))}>
                  Sample data
                </button>
                <button
                  type="button"
                  className="pill pill-sm"
                  onClick={() => setPoints((ps) => ps.slice(0, -1))}
                  disabled={points.length === 0}
                >
                  Undo
                </button>
                <button type="button" className="pill pill-sm" onClick={() => setPoints([])} disabled={!points.length}>
                  Clear
                </button>
              </div>
            </div>
          </div>
          <p className="sr-only" aria-live="polite">
            {mode === "kmeans" && frame && step < history.length - 1 ? "" : summary}
          </p>
          <p className="playground-caption">
            {mode === "regression"
              ? "Ordinary least squares, fitted in your browser in plain JavaScript. Dashed lines are residuals."
              : "Lloyd's k-means from random starting centroids, run in your browser in plain JavaScript. Each step reassigns points and moves the centroids. Re-run tries new starting centroids."}
          </p>
        </div>
      </div>
    </section>
  );
}
