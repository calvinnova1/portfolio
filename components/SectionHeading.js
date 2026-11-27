import Reveal from "./Reveal";

export default function SectionHeading({ index, label, title, id }) {
  return (
    <Reveal className="section-heading">
      <p className="eyebrow">
        <span className="eyebrow-index">{index}</span>
        <span>{label}</span>
      </p>
      <h2 id={id}>{title}</h2>
    </Reveal>
  );
}
