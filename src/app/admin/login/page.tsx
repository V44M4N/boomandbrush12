"use client";

import { FormEvent, useState } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";

export default function LoginPage() {
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const response = await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirect: false,
      callbackUrl: "/admin"
    });
    if (response?.ok) window.location.href = "/admin";
    else setError("Invalid admin credentials.");
  }

  return (
    <main className="section" style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}>
      <form className="admin-card form-grid" style={{ width: "min(430px, 100%)" }} onSubmit={onSubmit}>
        <Link className="brand" href="/" style={{ justifySelf: "start" }}>
          Boom & Brush
        </Link>
        <h1>Admin login</h1>
        <div className="field">
          <label>Email</label>
          <input name="email" type="email" required />
        </div>
        <div className="field">
          <label>Password</label>
          <input name="password" type="password" minLength={8} required />
        </div>
        {error ? <p style={{ color: "var(--rose)" }}>{error}</p> : null}
        <button className="button" type="submit">
          Sign in
        </button>
      </form>
    </main>
  );
}
