import AdminBar from "./AdminBar";
import { signOut } from "@/app/admin/actions";

// Shown when Supabase isn't connected yet, or the signed-in user isn't an admin.
export default function Gate({ state, user }) {
  return (
    <>
      <AdminBar user={user} />
      <main className="admin-main container">
        {state === "unconfigured" ? (
          <div className="setup form-panel">
            <p className="eyebrow">Setup needed</p>
            <h1 className="h3">Connect Supabase to start managing projects</h1>
            <p className="muted">
              The public site is showing the built-in projects from <code>data/site.js</code>. To manage them from
              here:
            </p>
            <ol>
              <li>
                Create a free project at <code>supabase.com</code>.
              </li>
              <li>
                In the SQL editor, run <code>supabase/schema.sql</code>, then <code>supabase/seed.sql</code>.
              </li>
              <li>
                Under Authentication → Users, add a user with your email and a password. Under Authentication →
                Sign In / Providers, turn off &ldquo;Allow new users to sign up&rdquo;.
              </li>
              <li>
                In the SQL editor run <code>insert into admins (email) values (&apos;you@example.com&apos;);</code>{" "}
                with that email.
              </li>
              <li>
                Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> (Project
                Settings → API) to <code>.env.local</code> and to your Vercel project, then redeploy.
              </li>
            </ol>
          </div>
        ) : (
          <div className="setup form-panel">
            <p className="eyebrow">Not authorised</p>
            <h1 className="h3">This account can&apos;t manage the portfolio</h1>
            <p className="muted">
              {user?.email} is signed in but isn&apos;t listed in the <code>admins</code> table.
            </p>
            <form action={signOut}>
              <button className="btn btn-plain btn-sm" type="submit">
                Sign out
              </button>
            </form>
          </div>
        )}
      </main>
    </>
  );
}
