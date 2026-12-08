import { cache } from "react";
import { seedProjects } from "@/data/site";
import { getPublicClient } from "@/lib/supabase/public";

export const STATUSES = ["completed", "in-progress", "planned"];

export function normalizeProject(p) {
  return {
    id: p.id ?? p.slug,
    slug: p.slug,
    title: p.title ?? "",
    description: p.description ?? "",
    tech: Array.isArray(p.tech) ? p.tech : [],
    category: p.category ?? "",
    status: STATUSES.includes(p.status) ? p.status : "planned",
    year: p.year ?? "",
    thumbnail: p.thumbnail ?? "",
    github: p.github ?? "",
    demo: p.demo ?? "",
    featured: Boolean(p.featured),
    position: p.position ?? 0,
    case_study: p.case_study ?? {},
  };
}

const bySort = (a, b) => (a.position ?? 0) - (b.position ?? 0);

// Projects come from Supabase when it is configured, else from data/site.js.
export const getProjects = cache(async () => {
  const supabase = getPublicClient();
  if (!supabase) return seedProjects.map(normalizeProject).sort(bySort);
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("published", true)
    .order("position", { ascending: true })
    .order("created_at", { ascending: true });
  if (error) {
    console.error("[projects] Supabase read failed, using seed data:", error.message);
    return seedProjects.map(normalizeProject).sort(bySort);
  }
  return data.map(normalizeProject);
});

export async function getProject(slug) {
  const projects = await getProjects();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return null;
  return { project: projects[index], index, projects };
}

export async function getFeaturedProjects() {
  const projects = await getProjects();
  const featured = projects.filter((p) => p.featured);
  return (featured.length ? featured : projects).slice(0, 4);
}
