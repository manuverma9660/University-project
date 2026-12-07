"use client";

import { useState } from "react";
import styles from "./home-notices.module.css";

const notices = [
  { title: "ITHS and Dr. C.V. Raman University, Vaishali, Bihar, sign an MoU for the Department of Clinical Embryology (2 December 2026).", href: "/partnerships/university-partners/" },
  { title: "ITHS and AISECT University, Hazaribagh, Jharkhand, sign an MoU for the Department of Clinical Embryology (3 December 2026).", href: "/partnerships/university-partners/" },
  { title: "Admissions 2027-28: ask an admissions counsellor about courses and campuses.", href: "/apply/" },
];

export function HomeNotices() {
  const [closed, setClosed] = useState(false);
  if (closed) return null;

  return <aside className={styles.section} data-notice-dock aria-label="Latest announcements">
    <div className={styles.inner}>
      <div className={styles.heading}><strong>News</strong></div>
      <div className={styles.viewport}>
        <div className={styles.track}>
          {[false, true].map(copy => <ul key={String(copy)} className={copy ? `${styles.list} ${styles.copy}` : styles.list} aria-hidden={copy || undefined} aria-label={copy ? undefined : "Latest ITHS announcements"}>
            {notices.map((notice, index) => <li key={`${notice.href}-${index}`}><a className={styles.notice} href={notice.href} tabIndex={copy ? -1 : undefined}>{notice.title}</a></li>)}
          </ul>)}
        </div>
      </div>
      <a className={styles.apply} href="/apply/">Apply now</a>
      <button className={styles.close} type="button" aria-label="Close announcements" onClick={() => setClosed(true)}>
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" /></svg>
      </button>
    </div>
  </aside>;
}
