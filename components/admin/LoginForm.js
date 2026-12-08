"use client";

import { useActionState } from "react";
import { signIn } from "@/app/admin/actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState(signIn, null);
  return (
    <form action={action}>
      <div>
        <p className="eyebrow">Private area</p>
        <h1 className="h2" style={{ marginTop: 14, fontSize: "clamp(36px, 4vw, 52px)" }}>
          Welcome <em className="serif">back.</em>
        </h1>
      </div>
      {state?.error && (
        <p className="notice error" role="alert">
          {state.error}
        </p>
      )}
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="field">
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required />
      </div>
      <button className="btn btn-plain" type="submit" disabled={pending} style={{ justifyContent: "center" }}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
