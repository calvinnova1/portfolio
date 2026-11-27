// A link is "real" only if it is non-empty and not an obvious placeholder.
export function isRealLink(url) {
  if (!url) return false;
  const placeholders = ["your-", "example.com", "your_", "yourname"];
  return !placeholders.some((p) => url.toLowerCase().includes(p));
}
