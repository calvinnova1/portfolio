import { site, projects } from "@/data/site";

export default function sitemap() {
  const now = new Date();
  return [
    { url: site.url, lastModified: now },
    ...projects.map((p) => ({ url: `${site.url}/work/${p.slug}`, lastModified: now })),
  ];
}
