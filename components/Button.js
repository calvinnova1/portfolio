import Link from "next/link";
import { ArrowUpRight } from "./Arrow";

// Pill button with an arrow disc; renders a Next link, an <a> or a <button>.
export default function Button({ href, children, variant = "", size = "", external = false, icon = true, className = "", ...rest }) {
  const cls = ["btn", className, variant && `btn-${variant}`, size && `btn-${size}`, !icon && "btn-plain"].filter(Boolean).join(" ");
  const inner = (
    <>
      <span>{children}</span>
      {icon && (
        <span className="btn-icon">
          <ArrowUpRight size={size === "sm" ? 15 : 17} />
        </span>
      )}
    </>
  );
  if (!href) {
    return (
      <button className={cls} {...rest}>
        {inner}
      </button>
    );
  }
  if (external || /^(https?:|mailto:)/.test(href) || href.endsWith(".pdf")) {
    return (
      <a className={cls} href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer" {...rest}>
        {inner}
      </a>
    );
  }
  return (
    <Link className={cls} href={href} {...rest}>
      {inner}
    </Link>
  );
}
