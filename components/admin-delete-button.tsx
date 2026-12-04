"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import styles from "./admin-delete-button.module.css";

type RecordType = "application" | "document" | "enquiry";

export function AdminDeleteButton({ id, type, label }: { id: string; type: RecordType; label: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function removeRecord() {
    if (!window.confirm(`Delete ${label}? This cannot be undone.`)) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/admin/records", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, id }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Delete failed.");
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Delete failed. Try again.");
      window.setTimeout(() => setError(""), 3000);
    } finally {
      setBusy(false);
    }
  }

  return <span className={styles.wrap}><button className={styles.button} type="button" onClick={removeRecord} disabled={busy}>{busy ? "Deleting…" : "Delete"}</button>{error && <span className={styles.error} role="alert">{error}</span>}</span>;
}
