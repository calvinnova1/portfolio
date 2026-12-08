import { Fragment } from "react";

// Parses "*emphasis*" into segments: [{ text, em }]
function segments(text) {
  return String(text)
    .split(/(\*[^*]+\*)/g)
    .filter(Boolean)
    .map((s) => (s.startsWith("*") && s.endsWith("*") ? { text: s.slice(1, -1), em: true } : { text: s, em: false }));
}

// Renders "*word*" as the italic serif accent.
export function Rich({ text }) {
  return segments(text).map((seg, i) =>
    seg.em ? (
      <em key={i} className="serif">
        {seg.text}
      </em>
    ) : (
      <Fragment key={i}>{seg.text}</Fragment>
    )
  );
}

// Headline that rises word by word when scrolled into view.
export function SplitText({ text, as: Tag = "h2", className = "", delay = 0, id }) {
  let i = 0;
  const plain = segments(text)
    .map((s) => s.text)
    .join("");
  return (
    <Tag id={id} className={`split ${className}`} style={{ "--d": `${delay}s` }} aria-label={plain}>
      {segments(text).map((seg, si) => {
        const words = seg.text.split(/(\s+)/);
        return words.map((w, wi) => {
          if (!w) return null;
          if (/^\s+$/.test(w)) return " ";
          const inner = (
            <span className="word" key={`${si}-${wi}`} aria-hidden="true">
              <span style={{ "--i": i++ }}>{w}</span>
            </span>
          );
          return seg.em ? (
            <em className="serif" key={`${si}-${wi}`}>
              {inner}
            </em>
          ) : (
            inner
          );
        });
      })}
    </Tag>
  );
}
