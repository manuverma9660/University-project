"use client";

import { useRouter } from "next/navigation";
import { createPortal } from "react-dom";
import { useState } from "react";
import styles from "./admin-record-actions.module.css";

const applicationStatuses = ["received", "under_review", "documents_required", "shortlisted", "accepted", "rejected", "withdrawn"];
type ApplicationValues = { full_name: string; phone: string; email: string; programme: string; course: string; campus: string; status: string };

export function AdminApplicationEditor({ id, initial }: { id: string; initial: ApplicationValues }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function save(formData: FormData) {
    setBusy(true);
    setError("");
    const values = Object.fromEntries(["full_name", "phone", "email", "programme", "course", "campus", "status"].map(key => [key, String(formData.get(key) || "")]));
    try {
      const response = await fetch("/api/admin/records", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "application", id, values }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not save changes.");
      setOpen(false);
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not save changes.");
    } finally {
      setBusy(false);
    }
  }

  return <>
    <button className={styles.editButton} type="button" onClick={() => { setError(""); setOpen(true); }}>Edit</button>
    {open && createPortal(<div className={styles.backdrop} onMouseDown={event => { if (event.target === event.currentTarget && !busy) setOpen(false); }}>
      <section className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby={`edit-title-${id}`}>
        <header><div><small>APPLICATION</small><h2 id={`edit-title-${id}`}>Edit applicant</h2></div><button type="button" onClick={() => setOpen(false)} aria-label="Close" disabled={busy}>×</button></header>
        <form action={save}>
          <div className={styles.fields}>
            <label>Full name<input name="full_name" defaultValue={initial.full_name} required maxLength={100} /></label>
            <label>Phone<input name="phone" defaultValue={initial.phone} required inputMode="numeric" pattern="[6-9][0-9]{9}" /></label>
            <label>Email<input name="email" type="email" defaultValue={initial.email} required maxLength={254} /></label>
            <label>Programme<input name="programme" defaultValue={initial.programme} required /></label>
            <label>Course<input name="course" defaultValue={initial.course} required /></label>
            <label>Campus<select name="campus" defaultValue={initial.campus} required><option value="bhopal">Bhopal</option><option value="shimla">Shimla</option><option value="hoshiarpur">Hoshiarpur</option><option value="mohali">Mohali</option><option value="cvru">Vaishali · Dr. C.V. Raman University</option><option value="aisect">Hazaribagh · AISECT University</option></select></label>
            <label className={styles.fullField}>Application status<select name="status" defaultValue={initial.status}>{applicationStatuses.map(status => <option key={status} value={status}>{status.replaceAll("_", " ")}</option>)}</select></label>
          </div>
          {error && <p className={styles.error} role="alert">{error}</p>}
          <footer><button className={styles.cancel} type="button" onClick={() => setOpen(false)} disabled={busy}>Cancel</button><button className={styles.save} type="submit" disabled={busy}>{busy ? "Saving…" : "Save changes"}</button></footer>
        </form>
      </section>
    </div>, document.body)}
  </>;
}

export function AdminEnquiryDetails({ item }: { item: { id: string; form_type: string; full_name: string; email: string; phone: string; programme: string | null; campus: string | null; city?: string | null; level?: string | null; message: string | null; created_at: string } }) {
  const [open, setOpen] = useState(false);
  return <>
    <button className={styles.editButton} type="button" onClick={() => setOpen(true)}>View</button>
    {open && createPortal(<div className={styles.backdrop} onMouseDown={event => { if (event.target === event.currentTarget) setOpen(false); }}>
      <section className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby={`enquiry-title-${item.id}`}>
        <header><div><small>{item.form_type === "iths_set" ? "ITHS-SET REGISTRATION" : item.form_type === "contact" ? "CONTACT ENQUIRY" : "ADMISSIONS ENQUIRY"}</small><h2 id={`enquiry-title-${item.id}`}>{item.full_name}</h2></div><button type="button" onClick={() => setOpen(false)} aria-label="Close">×</button></header>
        <div className={styles.details}>
          <div><span>Email</span><a href={`mailto:${item.email}`}>{item.email}</a></div>
          <div><span>Phone</span><a href={`tel:${item.phone}`}>{item.phone}</a></div>
          <div><span>Programme</span><strong>{item.programme || "—"}</strong></div>
          {item.form_type === "iths_set" && <><div><span>Course</span><strong>{item.level || "—"}</strong></div><div><span>City</span><strong>{item.city || "—"}</strong></div></>}
          <div><span>Campus</span><strong>{item.campus || "—"}</strong></div>
          <div className={styles.messageDetail}><span>Message</span><p>{item.message || "No message provided."}</p></div>
          <small className={styles.submitted}>Submitted {new Date(item.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</small>
        </div>
      </section>
    </div>, document.body)}
  </>;
}
