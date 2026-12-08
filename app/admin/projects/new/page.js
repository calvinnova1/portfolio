import { requireAdminPage } from "@/lib/admin";
import AdminBar from "@/components/admin/AdminBar";
import Gate from "@/components/admin/Gate";
import ProjectForm from "@/components/admin/ProjectForm";

export const dynamic = "force-dynamic";
export const metadata = { title: "New project" };

export default async function NewProject() {
  const auth = await requireAdminPage();
  if (auth.state !== "ok") return <Gate state={auth.state} user={auth.user} />;
  const { count } = await auth.supabase.from("projects").select("id", { count: "exact", head: true });
  return (
    <>
      <AdminBar user={auth.user} />
      <main className="admin-main container">
        <ProjectForm initial={{ position: (count ?? 0) + 1, year: String(new Date().getFullYear()) }} />
      </main>
    </>
  );
}
