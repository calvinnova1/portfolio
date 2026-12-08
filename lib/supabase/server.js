import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config";

// Session-aware client for the admin area (server components and actions).
export async function getServerClient() {
  const cookieStore = await cookies();
  return createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (toSet) => {
        try {
          toSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Called from a Server Component: the proxy refreshes the session instead.
        }
      },
    },
  });
}

// Returns the signed-in user only if they are listed in the `admins` table.
export async function getAdmin() {
  const supabase = await getServerClient();
  const { data } = await supabase.auth.getUser();
  const user = data?.user;
  if (!user) return { supabase, user: null, isAdmin: false };
  const { data: row } = await supabase.from("admins").select("email").eq("email", user.email).maybeSingle();
  return { supabase, user, isAdmin: Boolean(row) };
}
