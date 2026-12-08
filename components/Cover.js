// Generated editorial cover for projects without an uploaded image.
// The motif follows the subject: networks, time series, matrices, pipelines.

const PALETTES = [
  { bg: "#a5632b", fg: "#f3eee6", soft: "rgba(243,238,230,0.28)" },
  { bg: "#17130f", fg: "#e7d3bd", soft: "rgba(231,211,189,0.22)" },
  { bg: "#d9ccb7", fg: "#17130f", soft: "rgba(23,19,15,0.2)" },
  { bg: "#4a4f3a", fg: "#efe8dc", soft: "rgba(239,232,220,0.24)" },
  { bg: "#8f3f2b", fg: "#f3eee6", soft: "rgba(243,238,230,0.26)" },
];

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return h >>> 0;
}
function rng(seed) {
  let s = seed || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function pickMotif(p) {
  const t = `${p.title} ${p.category} ${(p.tech || []).join(" ")}`.toLowerCase();
  if (/graph|network|phish|fraud|blockchain|ethereum/.test(t)) return "network";
  if (/stock|price|forecast|time series|sales|lstm/.test(t)) return "series";
  if (/recommend|matrix|collaborative/.test(t)) return "matrix";
  if (/pipeline|engineer|refinery|etl|redis|api/.test(t)) return "flow";
  return "scatter";
}

const W = 1000;
const H = 800;

function Series({ r, c }) {
  const pts = [];
  let y = 520;
  for (let i = 0; i <= 60; i++) {
    y += (r() - 0.47) * 46;
    y = Math.max(220, Math.min(640, y));
    pts.push([120 + i * 13, y]);
  }
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  const forecast = [];
  let fy = pts[pts.length - 1][1];
  for (let i = 0; i <= 12; i++) {
    forecast.push([pts[pts.length - 1][0] + i * 13, fy]);
    fy -= 6 + r() * 4;
  }
  const f = forecast.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  const band =
    forecast.map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1] - 10 - i * 5}`).join(" ") +
    " " +
    [...forecast].reverse().map((p, i) => `L${p[0]} ${p[1] + 10 + (12 - i) * 5}`).join(" ") +
    "Z";
  return (
    <g>
      {[260, 380, 500, 620].map((gy) => (
        <line key={gy} x1="120" x2="900" y1={gy} y2={gy} stroke={c.soft} strokeWidth="1" />
      ))}
      <path d={band} fill={c.soft} />
      <path d={line} fill="none" stroke={c.fg} strokeWidth="3" strokeLinejoin="round" />
      <path d={f} fill="none" stroke={c.fg} strokeWidth="3" strokeDasharray="8 8" />
      <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r="9" fill={c.fg} />
    </g>
  );
}

function Network({ r, c }) {
  const nodes = Array.from({ length: 34 }, () => [140 + r() * 720, 150 + r() * 520, r()]);
  const edges = [];
  nodes.forEach((a, i) => {
    nodes.forEach((b, j) => {
      if (j <= i) return;
      const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (d < 170) edges.push([a, b]);
    });
  });
  return (
    <g>
      {edges.map(([a, b], i) => (
        <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={c.soft} strokeWidth="1.5" />
      ))}
      {nodes.map(([x, y, k], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={k > 0.86 ? 16 : 5 + k * 6}
          fill={k > 0.86 ? "none" : c.fg}
          stroke={c.fg}
          strokeWidth={k > 0.86 ? 3 : 0}
        />
      ))}
    </g>
  );
}

function Matrix({ r, c }) {
  const cells = [];
  const cols = 14;
  const rows = 10;
  const s = 46;
  const x0 = (W - cols * s) / 2;
  const y0 = (H - rows * s) / 2;
  for (let i = 0; i < rows; i++)
    for (let j = 0; j < cols; j++) {
      const v = r();
      cells.push(
        <rect
          key={`${i}-${j}`}
          x={x0 + j * s + 4}
          y={y0 + i * s + 4}
          width={s - 8}
          height={s - 8}
          rx="6"
          fill={v > 0.55 ? c.fg : c.soft}
          opacity={v > 0.55 ? 0.35 + v * 0.65 : 1}
        />
      );
    }
  return <g>{cells}</g>;
}

function Flow({ r, c }) {
  const stages = [180, 400, 620, 840];
  return (
    <g>
      {stages.slice(0, -1).map((x, i) =>
        [0, 1, 2].map((k) => {
          const y1 = 300 + k * 100;
          const y2 = 300 + ((k + i + 1) % 3) * 100;
          return (
            <path
              key={`${i}-${k}`}
              d={`M${x + 50} ${y1} C ${x + 130} ${y1}, ${stages[i + 1] - 130} ${y2}, ${stages[i + 1] - 50} ${y2}`}
              fill="none"
              stroke={c.soft}
              strokeWidth="2.5"
            />
          );
        })
      )}
      {stages.map((x, i) =>
        [0, 1, 2].map((k) => (
          <rect
            key={`${i}-${k}`}
            x={x - 50}
            y={300 + k * 100 - 22}
            width="100"
            height="44"
            rx="22"
            fill={i === stages.length - 1 && k === 1 ? c.fg : "none"}
            stroke={c.fg}
            strokeWidth="2.5"
            opacity={0.55 + r() * 0.45}
          />
        ))
      )}
    </g>
  );
}

function Scatter({ r, c }) {
  const pts = Array.from({ length: 90 }, () => {
    const x = 160 + r() * 680;
    const y = 640 - (x - 160) * 0.55 + (r() - 0.5) * 220;
    return [x, Math.max(140, Math.min(680, y))];
  });
  return (
    <g>
      <line x1="160" y1="640" x2="840" y2="266" stroke={c.fg} strokeWidth="3" />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="6" fill={c.fg} opacity={0.35 + r() * 0.6} />
      ))}
    </g>
  );
}

const MOTIFS = { series: Series, network: Network, matrix: Matrix, flow: Flow, scatter: Scatter };
const LABELS = {
  series: "fig. — time series",
  network: "fig. — graph",
  matrix: "fig. — user × item",
  flow: "fig. — pipeline",
  scatter: "fig. — regression",
};

export default function Cover({ project, index = 0 }) {
  const seed = hash(project.slug || project.title || "x");
  const motif = pickMotif(project);
  const c = PALETTES[(index + (seed % 2)) % PALETTES.length];
  const Motif = MOTIFS[motif];
  return (
    <svg className="cover" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label={`${project.title} cover`}>
      <rect width={W} height={H} fill={c.bg} />
      <Motif r={rng(seed)} c={c} />
      <text x="40" y={H - 40} fill={c.fg} opacity="0.75">
        {LABELS[motif]}
      </text>
      <text x={W - 40} y={H - 40} fill={c.fg} opacity="0.75" textAnchor="end">
        {String(index + 1).padStart(2, "0")}
      </text>
    </svg>
  );
}
