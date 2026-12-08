import Button from "@/components/Button";

export default function NotFound() {
  return (
    <section className="page-head container" style={{ minHeight: "70vh" }}>
      <p className="eyebrow">Error 404</p>
      <h1 className="display">
        Off the <em className="serif">distribution.</em>
      </h1>
      <p className="lead">This page doesn&apos;t exist, or it has moved.</p>
      <div className="hero-actions">
        <Button href="/">Back home</Button>
        <Button href="/work" variant="ghost">
          See the work
        </Button>
      </div>
    </section>
  );
}
