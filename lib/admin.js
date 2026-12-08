import { redirect } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getAdmin } from "@/lib/supabase/server";

// For admin pages: returns { supabase, user } or redirects / reports why not.
export async function requireAdminPage() {
  if (!isSupabaseConfigured) return { state: "unconfigured" };
  const { supabase, user, isAdmin } = await getAdmin();
  if (!user) redirect("/admin/login");
  if (!isAdmin) return { state: "forbidden", user };
  return { state: "ok", supabase, user };
}

export const slugify = (s) =>
  String(s)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

// "- item" lines become a list; anything else stays as paragraphs.
export function parseRich(text) {
  const t = String(text ?? "").trim();
  if (!t) return "";
  const lines = t.split(/\r?\n/).filter((l) => l.trim());
  if (lines.length && lines.every((l) => /^\s*[-•]\s+/.test(l))) return lines.map((l) => l.replace(/^\s*[-•]\s+/, "").trim());
  return t.replace(/\r\n/g, "\n");
}
export function formatRich(value) {
  if (Array.isArray(value)) return value.map((v) => `- ${v}`).join("\n");
  return value ?? "";
}

// "Model | RMSE" per line; the first line is the header row.
export function parseTable(text) {
  const lines = String(text ?? "")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) return null;
  const split = (l) => l.split("|").map((c) => c.trim());
  return { columns: split(lines[0]), rows: lines.slice(1).map(split) };
}
export function formatTable(t) {
  if (!t?.columns?.length) return "";
  return [t.columns, ...(t.rows ?? [])].map((r) => r.join(" | ")).join("\n");
}
