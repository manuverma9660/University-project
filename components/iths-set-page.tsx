import Image from "next/image";
import { IthsSetRegistrationForm } from "./iths-set-registration-form";
import styles from "./iths-set-page.module.css";

export function IthsSetLandingPage() {
  return <main id="main-content" className={styles.page}>
    <div className={styles.layout}>
      <div className={styles.poster}>
        <Image src="/home/ithsset.png" alt="ITHS-SET scholarship test logo" fill priority sizes="(max-width: 900px) 100vw, 65vw" />
      </div>
      <section id="register" className={styles.registration} aria-labelledby="iths-set-heading">
        <p>Scholarship test</p>
        <h1 id="iths-set-heading">ITHS-SET: a scholarship test, not an entrance test</h1>
        <div className={styles.headingRule} aria-hidden="true" />
        <p>ITHS-SET is an optional scholarship test run by ITHS, and anyone can take it. It is free and online, with 50 questions in 30 minutes. Scholarships go up to &#8377;1 Lakh, based on your score. Admission does not depend on ITHS-SET.</p>
        <p>Last date to apply: May 2027.</p>
        <IthsSetRegistrationForm />
      </section>
    </div>
  </main>;
}
