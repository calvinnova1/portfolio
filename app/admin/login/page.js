import { redirect } from "next/navigation";
import Image from "next/image";
import { site } from "@/data/site";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getAdmin } from "@/lib/supabase/server";
import LoginForm from "@/components/admin/LoginForm";
import Gate from "@/components/admin/Gate";

export const dynamic = "force-dynamic";
export const metadata = { title: "Sign in" };

export default async function LoginPage() {
  if (!isSupabaseConfigured) return <Gate state="unconfigured" />;
  const { user } = await getAdmin();
  if (user) redirect("/admin");

  return (
    <div className="auth-shell">
      <div className="auth-art">
        <Image src={site.portrait} alt="" fill priority sizes="50vw" />
        <div className="copy">
          <p className="mono" style={{ opacity: 0.8 }}>
            Portfolio dashboard
          </p>
          <p className="h3" style={{ marginTop: 10 }}>
            Add, edit and publish projects <em className="serif">without touching code.</em>
          </p>
        </div>
      </div>
      <div className="auth-form">
        <LoginForm />
      </div>
    </div>
  );
}
