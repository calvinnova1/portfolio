"use client";

import { deleteProject } from "@/app/admin/actions";

export default function DeleteButton({ id, title }) {
  return (
    <form
      action={deleteProject}
      onSubmit={(e) => {
        if (!confirm(`Delete "${title}"? This can't be undone.`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="icon-btn danger" aria-label={`Delete ${title}`}>
        ✕
      </button>
    </form>
  );
}
