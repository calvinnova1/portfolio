import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          {site.name} · © {new Date().getFullYear()}
        </p>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
