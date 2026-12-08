import { site } from "@/data/site";
import { getProjects } from "@/lib/projects";

export const revalidate = 3600;

export default async function sitemap() {
  const now = new Date();
  const projects = await getProjects();
  return [
    { url: site.url, lastModified: now },
    { url: `${site.url}/work`, lastModified: now },
    { url: `${site.url}/about`, lastModified: now },
    ...projects.map((p) => ({ url: `${site.url}/work/${p.slug}`, lastModified: now })),
  ];
}
