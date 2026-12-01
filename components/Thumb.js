// 16:10 project thumbnail with a flat placeholder when no image is set.
export default function Thumb({ src, alt = "", label, priority = false }) {
  return (
    <div className="thumb">
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} />
      ) : (
        <span className="thumb-placeholder" aria-hidden="true">
          {label}
        </span>
      )}
    </div>
  );
}
