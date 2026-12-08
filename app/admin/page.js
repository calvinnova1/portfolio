import Link from "next/link";
import Image from "next/image";
import { STATUS_LABELS } from "@/data/site";
import { requireAdminPage } from "@/lib/admin";
import { toggleField, setStatus } from "./actions";
import AdminBar from "@/components/admin/AdminBar";
import Gate from "@/components/admin/Gate";
import DeleteButton from "@/components/admin/DeleteButton";
import Cover from "@/components/Cover";

export const dynamic = "force-dynamic";

function Toggle({ id, field, value, label }) {
  return (
    <form action={toggleField}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="field" value={field} />
      <input type="hidden" name="value" value={String(!value)} />
      <button
        type="submit"
        className={`chip ${value ? "chip-solid" : ""}`}
        style={{ cursor: "pointer", background: value ? undefined : "transparent" }}
        aria-pressed={value}
        title={`${value ? "Unset" : "Set"} ${label.toLowerCase()}`}
      >
        {label}
      </button>
    </form>
  );
}

export default async function AdminHome({ searchParams }) {
  const auth = await requireAdminPage();
  if (auth.state !== "ok") return <Gate state={auth.state} user={auth.user} />;

  const { supabase, user } = auth;
  const sp = await searchParams;
  const { data: projects, error } = await supabase
    .from("projects")
    .select("*")
    .order("position", { ascending: true })
    .order("created_at", { ascending: true });

  const list = projects ?? [];
  const count = (s) => list.filter((p) => p.status === s).length;

  return (
    <>
      <AdminBar user={user} />
      <main className="admin-main container">
        <div className="admin-title">
          <div>
            <p className="eyebrow">Signed in as {user.email}</p>
            <h1 style={{ marginTop: 14 }}>
              Your <em className="serif">projects</em>
            </h1>
          </div>
          <Link href="/admin/projects/new" className="btn">
            <span>Add project</span>
            <span className="btn-icon" aria-hidden="true">
              +
            </span>
          </Link>
        </div>

        {sp?.saved && (
          <p className="notice success" role="status" style={{ marginBottom: 20 }}>
            Saved &ldquo;{sp.saved}&rdquo;. It&apos;s live on the site.
          </p>
        )}
        {sp?.deleted && (
          <p className="notice" role="status" style={{ marginBottom: 20 }}>
            Project deleted.
          </p>
        )}
        {error && (
          <p className="notice error" role="alert" style={{ marginBottom: 20 }}>
            Couldn&apos;t load projects: {error.message}. Did you run <code>supabase/schema.sql</code>?
          </p>
        )}

        <div className="admin-stats">
          <div className="admin-stat">
            <span className="mono muted">Total</span>
            <b>{list.length}</b>
          </div>
          <div className="admin-stat">
            <span className="status status-completed">Completed</span>
            <b>{count("completed")}</b>
          </div>
          <div className="admin-stat">
            <span className="status status-in-progress">In progress</span>
            <b>{count("in-progress")}</b>
          </div>
          <div className="admin-stat">
            <span className="status status-planned">Planned</span>
            <b>{count("planned")}</b>
          </div>
        </div>

        <div className="admin-card">
          {list.length === 0 ? (
            <div style={{ padding: 40, textAlign: "center" }}>
              <p className="muted">No projects yet.</p>
              <p style={{ marginTop: 16 }}>
                <Link href="/admin/projects/new" className="chip chip-solid">
                  Add your first project
                </Link>
              </p>
            </div>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th scope="col">Project</th>
                    <th scope="col">Status</th>
                    <th scope="col" className="hide-sm">
                      On site
                    </th>
                    <th scope="col" className="hide-sm">
                      Updated
                    </th>
                    <th scope="col">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((p, i) => (
                    <tr key={p.id}>
                      <td>
                        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                          <div className="thumb">
                            {p.thumbnail ? (
                              <Image src={p.thumbnail} alt="" fill sizes="72px" />
                            ) : (
                              <Cover project={p} index={i} />
                            )}
                          </div>
                          <div>
                            <Link href={`/admin/projects/${p.id}`} className="row-title">
                              {p.title}
                            </Link>
                            <div className="mono muted" style={{ marginTop: 4 }}>
                              /work/{p.slug}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <form action={setStatus} style={{ display: "flex", gap: 6, alignItems: "center" }}>
                          <input type="hidden" name="id" value={p.id} />
                          <label className="sr-only" htmlFor={`status-${p.id}`}>
                            Status for {p.title}
                          </label>
                          <select
                            id={`status-${p.id}`}
                            name="status"
                            defaultValue={p.status}
                            className="chip"
                            style={{ background: "transparent", font: "inherit", fontSize: 13 }}
                          >
                            {Object.entries(STATUS_LABELS).map(([v, l]) => (
                              <option key={v} value={v}>
                                {l}
                              </option>
                            ))}
                          </select>
                          <button type="submit" className="chip" style={{ background: "transparent", cursor: "pointer" }}>
                            Set
                          </button>
                        </form>
                      </td>
                      <td className="hide-sm">
                        <div style={{ display: "flex", gap: 6 }}>
                          <Toggle id={p.id} field="published" value={p.published} label="Published" />
                          <Toggle id={p.id} field="featured" value={p.featured} label="Featured" />
                        </div>
                      </td>
                      <td className="hide-sm muted" style={{ fontSize: 14, whiteSpace: "nowrap" }}>
                        {new Date(p.updated_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                      </td>
                      <td>
                        <div className="row-actions">
                          <Link href={`/work/${p.slug}`} className="icon-btn" target="_blank" aria-label={`View ${p.title}`}>
                            ↗
                          </Link>
                          <Link href={`/admin/projects/${p.id}`} className="icon-btn" aria-label={`Edit ${p.title}`}>
                            ✎
                          </Link>
                          <DeleteButton id={p.id} title={p.title} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
