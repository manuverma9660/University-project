"use client";

import { createBrowserClient } from "@supabase/ssr";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import styles from "./admin-login-form.module.css";

export function AdminLoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!error) return;
    const timeout = window.setTimeout(() => setError(""), 2000);
    return () => window.clearTimeout(timeout);
  }, [error]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const email = String(form.get("admin-auth-email") || "").trim();
    const password = String(form.get("admin-auth-secret") || "");
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    if (!url || !key) {
      setError("Admin sign-in is not configured yet.");
      setBusy(false);
      return;
    }
    const supabase = createBrowserClient(url, key);
    await supabase.auth.signOut();
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    if (signInError) {
      const passwordInput = formElement.elements.namedItem("admin-auth-secret");
      if (passwordInput instanceof HTMLInputElement) passwordInput.value = "";
      setError(signInError.message.toLowerCase().includes("email not confirmed")
        ? "This admin user is not confirmed yet. Confirm it in Supabase Authentication → Users, then try again."
        : "Sign-in failed. Check the admin user's password and try again.");
      setBusy(false);
      return;
    }
    router.replace("/admin");
    router.refresh();
  }

  return (
    <form className={styles.form} onSubmit={submit} autoComplete="off">
      <label>Admin email<input name="admin-auth-email" type="text" inputMode="email" autoComplete="off" autoCapitalize="none" spellCheck={false} placeholder="Enter admin email" required /></label>
      <label>Password<input name="admin-auth-secret" type="password" autoComplete="new-password" placeholder="Enter password" required /></label>
      {error && <p className={styles.error} role="alert">{error}</p>}
      <button type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}
