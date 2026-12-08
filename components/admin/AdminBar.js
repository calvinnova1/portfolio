import Link from "next/link";
import { signOut } from "@/app/admin/actions";

export default function AdminBar({ user }) {
  return (
    <header className="admin-bar">
      <div className="container">
        <Link href="/admin" className="wordmark">
          Dashboard<span className="dot">.</span>
        </Link>
        <nav aria-label="Dashboard">
          <Link href="/" className="chip" target="_blank">
            View site ↗
          </Link>
          {user && (
            <form action={signOut}>
              <button className="chip" type="submit" style={{ background: "transparent", cursor: "pointer" }} title={user.email}>
                Sign out
              </button>
            </form>
          )}
        </nav>
      </div>
    </header>
  );
}
