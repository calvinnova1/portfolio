import { site } from "@/data/site";

// Intro curtain. Runs purely on CSS timing so it always clears,
// and is skipped after the first page view of a session (see layout script).
export default function Loader() {
  return (
    <div className="loader" aria-hidden="true">
      <div className="loader-top mono">
        <span>Portfolio ©{new Date().getFullYear()}</span>
        <span>{site.location}</span>
      </div>
      <div>
        <div className="loader-name">
          <span>
            {site.firstName} <em className="serif">Nwankwo</em>
          </span>
        </div>
        <div className="loader-bar">
          <i />
        </div>
      </div>
    </div>
  );
}
