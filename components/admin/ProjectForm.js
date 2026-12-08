"use client";

import Link from "next/link";
import { useActionState, useRef, useState } from "react";
import { saveProject } from "@/app/admin/actions";
import { getBrowserClient } from "@/lib/supabase/browser";
import { IMAGE_BUCKET } from "@/lib/supabase/config";
import { STATUS_LABELS } from "@/data/site";

const MAX_MB = 5;

function Field({ label, name, hint, as = "input", ...props }) {
  const Tag = as;
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <Tag id={name} name={name} {...props} />
      {hint && <small>{hint}</small>}
    </div>
  );
}

const slugify = (s) =>
  String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

export default function ProjectForm({ initial = {} }) {
  const [state, action, pending] = useActionState(saveProject, null);
  const editing = Boolean(initial.id);

  const [title, setTitle] = useState(initial.title ?? "");
  const [slug, setSlug] = useState(initial.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(initial.slug));
  const [thumb, setThumb] = useState(initial.thumbnail ?? "");
  const [upload, setUpload] = useState({ busy: false, error: "" });
  const [over, setOver] = useState(false);
  const fileRef = useRef(null);

  async function handleFile(file) {
    if (!file) return;
    if (!file.type.startsWith("image/")) return setUpload({ busy: false, error: "That file isn't an image." });
    if (file.size > MAX_MB * 1024 * 1024) return setUpload({ busy: false, error: `Images must be under ${MAX_MB} MB.` });
    setUpload({ busy: true, error: "" });
    const supabase = getBrowserClient();
    const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
    const path = `projects/${slug || slugify(title) || "project"}-${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from(IMAGE_BUCKET).upload(path, file, {
      cacheControl: "31536000",
      contentType: file.type,
    });
    if (error) return setUpload({ busy: false, error: `Upload failed: ${error.message}` });
    const { data } = supabase.storage.from(IMAGE_BUCKET).getPublicUrl(path);
    setThumb(data.publicUrl);
    setUpload({ busy: false, error: "" });
  }

  const status = initial.status ?? "planned";

  return (
    <form action={action}>
      <div className="admin-title">
        <div>
          <Link href="/admin" className="case-back" style={{ marginBottom: 18 }}>
            ← All projects
          </Link>
          <h1>{editing ? <>Edit <em className="serif">project</em></> : <>New <em className="serif">project</em></>}</h1>
        </div>
        <div className="form-actions">
          <Link href="/admin" className="btn btn-ghost btn-plain btn-sm">
            Cancel
          </Link>
          <button type="submit" className="btn btn-plain btn-sm" disabled={pending || upload.busy}>
            {pending ? "Saving…" : editing ? "Save changes" : "Publish project"}
          </button>
        </div>
      </div>

      {state?.error && (
        <p className="notice error" role="alert" style={{ marginBottom: 20 }}>
          {state.error}
        </p>
      )}

      <input type="hidden" name="id" value={initial.id ?? ""} />
      <input type="hidden" name="thumbnail" value={thumb} />

      <div className="form">
        <div style={{ display: "grid", gap: 24 }}>
          <section className="form-panel">
            <h2>Basics</h2>
            <Field
              label="Project title"
              name="title"
              required
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (!slugTouched) setSlug(slugify(e.target.value));
              }}
              placeholder="Ethereum Phishing Detection"
            />
            <Field
              label="Page URL"
              name="slug"
              type="text"
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(e.target.value);
              }}
              hint={`The case study will live at /work/${slug || "…"}`}
            />
            <Field
              label="Short description"
              name="description"
              as="textarea"
              rows={3}
              defaultValue={initial.description ?? ""}
              hint="One or two sentences. Shown on the project card and at the top of the case study."
            />
            <Field
              label="Technologies"
              name="tech"
              type="text"
              defaultValue={initial.tech ?? ""}
              placeholder="Python, NetworkX, Graph Neural Networks"
              hint="Separate with commas."
            />
            <div className="field-row">
              <Field label="Category" name="category" type="text" defaultValue={initial.category ?? ""} placeholder="Machine Learning" hint="Used for the filters on /work." />
              <Field label="Year" name="year" type="text" defaultValue={initial.year ?? ""} placeholder="2026" />
            </div>
            <div className="field-row">
              <Field label="GitHub repository" name="github" type="url" defaultValue={initial.github ?? ""} placeholder="https://github.com/…" />
              <Field label="Live demo" name="demo" type="url" defaultValue={initial.demo ?? ""} placeholder="https://…" />
            </div>
          </section>

          <section className="form-panel">
            <h2>Case study</h2>
            <p className="hint">
              Every field is optional; empty ones are left off the page. Start lines with &ldquo;- &rdquo; to make a
              bullet list. Only publish results you have measured.
            </p>
            <Field label="The problem" name="cs_problem" as="textarea" rows={4} defaultValue={initial.cs_problem ?? ""} />
            <Field label="The data" name="cs_data" as="textarea" rows={4} defaultValue={initial.cs_data ?? ""} hint="Source, size, features, cleaning steps." />
            <Field label="Approach" name="cs_approach" as="textarea" rows={5} defaultValue={initial.cs_approach ?? ""} hint="Models tried and why the final one was chosen." />
            <Field label="Evaluation" name="cs_evaluation" as="textarea" rows={4} defaultValue={initial.cs_evaluation ?? ""} hint="Metric, validation method and result." />
            <Field
              label="Results table"
              name="cs_results"
              as="textarea"
              rows={4}
              defaultValue={initial.cs_results ?? ""}
              placeholder={"Model | RMSE | MAE\nBaseline | 4.21 | 3.10\nLSTM | 2.87 | 2.02"}
              hint="Optional. One row per line, columns separated by |. The first line is the header."
              style={{ fontFamily: "var(--font-mono)", fontSize: 13 }}
            />
            <Field label="What's next" name="cs_next" as="textarea" rows={3} defaultValue={initial.cs_next ?? ""} />
          </section>
        </div>

        <div style={{ display: "grid", gap: 24, position: "sticky", top: 92 }}>
          <section className="form-panel">
            <h2>Status</h2>
            <div className="segmented" role="radiogroup" aria-label="Project status">
              {Object.entries(STATUS_LABELS)
                .reverse()
                .map(([value, label]) => (
                  <label key={value}>
                    <input type="radio" name="status" value={value} defaultChecked={status === value} />
                    <span>{label}</span>
                  </label>
                ))}
            </div>
            <label className="toggle">
              <span>
                Published
                <br />
                <small className="muted">Visible on the public site</small>
              </span>
              <input type="checkbox" name="published" defaultChecked={initial.published ?? true} />
            </label>
            <label className="toggle">
              <span>
                Featured
                <br />
                <small className="muted">Shown in Selected work on the home page</small>
              </span>
              <input type="checkbox" name="featured" defaultChecked={initial.featured ?? false} />
            </label>
            <Field label="Order" name="position" type="number" min="0" defaultValue={initial.position ?? 0} hint="Lower numbers appear first." />
          </section>

          <section className="form-panel">
            <h2>Cover image</h2>
            <div
              className={`dropzone ${over ? "is-over" : ""}`}
              onDragOver={(e) => {
                e.preventDefault();
                setOver(true);
              }}
              onDragLeave={() => setOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setOver(false);
                handleFile(e.dataTransfer.files?.[0]);
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {thumb && <img src={thumb} alt="Cover preview" />}
              {!thumb && (
                <span style={{ padding: 20 }}>
                  {upload.busy ? "Uploading…" : "Drop an image here or click to upload"}
                  <br />
                  <small className="muted">16:10 or 5:4 works best · up to {MAX_MB} MB</small>
                </span>
              )}
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                aria-label="Upload cover image"
                onChange={(e) => handleFile(e.target.files?.[0])}
              />
            </div>
            {upload.busy && thumb && <p className="muted">Uploading…</p>}
            {upload.error && (
              <p className="notice error" role="alert">
                {upload.error}
              </p>
            )}
            {thumb ? (
              <button
                type="button"
                className="chip"
                style={{ background: "transparent", cursor: "pointer", justifySelf: "start" }}
                onClick={() => {
                  setThumb("");
                  if (fileRef.current) fileRef.current.value = "";
                }}
              >
                Remove image
              </button>
            ) : (
              <p className="muted" style={{ fontSize: 14 }}>
                Without an image, the site draws a generated cover that matches the project.
              </p>
            )}
          </section>
        </div>
      </div>
    </form>
  );
}
