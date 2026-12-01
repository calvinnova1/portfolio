// Pure-CSS horizontal marquee. Two identical tracks loop seamlessly;
// the second is hidden from assistive tech. Stops under prefers-reduced-motion.
export default function Marquee({ children, repeat = 3, duration = 40, className = "" }) {
  const items = Array.from({ length: repeat }, (_, i) => (
    <span className="marquee-item" key={i}>
      {children}
    </span>
  ));

  return (
    <div className={`marquee ${className}`} style={{ "--marquee-duration": `${duration}s` }}>
      <div className="marquee-track">{items}</div>
      <div className="marquee-track" aria-hidden="true">
        {items}
      </div>
    </div>
  );
}
