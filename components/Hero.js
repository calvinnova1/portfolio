import { MapPin } from "lucide-react";
import { site } from "@/data/site";
import Marquee from "./Marquee";

export default function Hero() {
  const hasPortrait = Boolean(site.portrait);

  return (
    <section id="top" className={`hero ${hasPortrait ? "has-portrait" : ""}`} aria-labelledby="hero-title">
      {hasPortrait && (
        <div className="hero-portrait">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={site.portrait} alt={`Portrait of ${site.name}`} fetchPriority="high" />
        </div>
      )}

      {site.location && (
        <p className="hero-location">
          <MapPin size={16} aria-hidden="true" />
          <span>{site.location}</span>
        </p>
      )}

      <div className="container hero-meta">
        <p className="hero-role">
          {site.role.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
      </div>

      <div className="hero-name">
        <h1 id="hero-title">
          <span className="sr-only">{site.name}</span>
          <span aria-hidden="true">
            <Marquee duration={45}>{site.name}</Marquee>
          </span>
        </h1>
      </div>
    </section>
  );
}
