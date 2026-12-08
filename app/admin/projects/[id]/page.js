import { notFound } from "next/navigation";
import { requireAdminPage, formatRich, formatTable } from "@/lib/admin";
import AdminBar from "@/components/admin/AdminBar";
import Gate from "@/components/admin/Gate";
import ProjectForm from "@/components/admin/ProjectForm";

export const dynamic = "force-dynamic";
export const metadata = { title: "Edit project" };

export default async function EditProject({ params }) {
  const auth = await requireAdminPage();
  if (auth.state !== "ok") return <Gate state={auth.state} user={auth.user} />;
  const { id } = await params;
  const { data: p } = await auth.supabase.from("projects").select("*").eq("id", id).maybeSingle();
  if (!p) notFound();
  const cs = p.case_study ?? {};
  const initial = {
    ...p,
    tech: (p.tech ?? []).join(", "),
    cs_problem: formatRich(cs.problem),
    cs_data: formatRich(cs.data),
    cs_approach: formatRich(cs.approach),
    cs_evaluation: formatRich(cs.evaluation),
    cs_results: formatTable(cs.results),
    cs_next: formatRich(cs.next),
  };
  return (
    <>
      <AdminBar user={auth.user} />
      <main className="admin-main container">
        <ProjectForm initial={initial} />
      </main>
    </>
  );
}
