"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getAdmin, getServerClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { parseRich, parseTable, slugify } from "@/lib/admin";

const STATUSES = ["planned", "in-progress", "completed"];

async function assertAdmin() {
  if (!isSupabaseConfigured) throw new Error("Supabase is not configured.");
  const { supabase, isAdmin } = await getAdmin();
  if (!isAdmin) throw new Error("Not authorised.");
  return supabase;
}

function refreshSite(slug) {
  revalidatePath("/", "layout");
  if (slug) revalidatePath(`/work/${slug}`);
}

export async function signIn(_prev, formData) {
  if (!isSupabaseConfigured) return { error: "Supabase is not configured yet." };
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Enter your email and password." };
  const supabase = await getServerClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "Those details didn't work. Check them and try again." };
  redirect("/admin");
}

export async function signOut() {
  const supabase = await getServerClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function saveProject(_prev, formData) {
  let supabase;
  try {
    supabase = await assertAdmin();
  } catch (e) {
    return { error: e.message };
  }

  const id = String(formData.get("id") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const slug = slugify(formData.get("slug") || title);
  const status = String(formData.get("status") ?? "planned");
  const urlOk = (u) => !u || /^https?:\/\//i.test(u);
  const github = String(formData.get("github") ?? "").trim();
  const demo = String(formData.get("demo") ?? "").trim();
  const thumbnail = String(formData.get("thumbnail") ?? "").trim();

  if (!title) return { error: "Give the project a title." };
  if (!slug) return { error: "The URL slug can't be empty." };
  if (!STATUSES.includes(status)) return { error: "Pick a valid status." };
  if (!urlOk(github) || !urlOk(demo) || !urlOk(thumbnail))
    return { error: "Links must start with http:// or https://." };

  const record = {
    title,
    slug,
    description: String(formData.get("description") ?? "").trim(),
    tech: String(formData.get("tech") ?? "")
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean),
    category: String(formData.get("category") ?? "").trim(),
    status,
    year: String(formData.get("year") ?? "").trim(),
    thumbnail,
    github,
    demo,
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on",
    position: Number.parseInt(formData.get("position"), 10) || 0,
    case_study: {
      problem: parseRich(formData.get("cs_problem")),
      data: parseRich(formData.get("cs_data")),
      approach: parseRich(formData.get("cs_approach")),
      evaluation: parseRich(formData.get("cs_evaluation")),
      results: parseTable(formData.get("cs_results")),
      next: parseRich(formData.get("cs_next")),
    },
  };

  let previousSlug = null;
  if (id) {
    const { data: prev } = await supabase.from("projects").select("slug").eq("id", id).maybeSingle();
    previousSlug = prev?.slug ?? null;
  }

  const { error } = id
    ? await supabase.from("projects").update(record).eq("id", id)
    : await supabase.from("projects").insert(record);

  if (error) {
    if (error.code === "23505") return { error: `Another project already uses the URL "/work/${slug}".` };
    return { error: `Couldn't save: ${error.message}` };
  }

  refreshSite(slug);
  if (previousSlug && previousSlug !== slug) refreshSite(previousSlug);
  redirect(`/admin?saved=${encodeURIComponent(title)}`);
}

export async function deleteProject(formData) {
  const supabase = await assertAdmin();
  const id = String(formData.get("id") ?? "");
  const { data: row } = await supabase.from("projects").select("slug, thumbnail").eq("id", id).maybeSingle();
  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) throw new Error(error.message);

  // Remove the uploaded image too, if it lives in our bucket.
  const marker = "/storage/v1/object/public/project-images/";
  if (row?.thumbnail?.includes(marker)) {
    await supabase.storage.from("project-images").remove([row.thumbnail.split(marker)[1]]);
  }
  refreshSite(row?.slug);
  redirect("/admin?deleted=1");
}

export async function toggleField(formData) {
  const supabase = await assertAdmin();
  const id = String(formData.get("id") ?? "");
  const field = String(formData.get("field") ?? "");
  if (!["featured", "published"].includes(field)) return;
  const value = formData.get("value") === "true";
  const { data } = await supabase.from("projects").update({ [field]: value }).eq("id", id).select("slug").maybeSingle();
  refreshSite(data?.slug);
  revalidatePath("/admin");
}

export async function setStatus(formData) {
  const supabase = await assertAdmin();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!STATUSES.includes(status)) return;
  const { data } = await supabase.from("projects").update({ status }).eq("id", id).select("slug").maybeSingle();
  refreshSite(data?.slug);
  revalidatePath("/admin");
}
