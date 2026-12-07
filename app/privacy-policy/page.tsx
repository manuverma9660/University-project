import { siteConfig } from "@/lib/site-config";
import styles from "./page.module.css";

export const metadata = { title: "Privacy notice" };

export default function PrivacyPolicyPage() {
  return <main id="main-content" className={`container ${styles.content}`}>
    <p className="eyebrow">Privacy</p>
    <h1>Privacy notice</h1>
    <p>This notice explains how ITHS handles information submitted through the admissions enquiry form.</p>
    <h2>Information you provide</h2>
    <p>The form may collect your name, age, mobile number, optional email address, course and campus interests, and, for students under 18, a parent or guardian name, mobile number and agreement. It also records your separate choices about calls and WhatsApp messages.</p>
    <h2>How we use it</h2>
    <p>ITHS uses these details to respond to your enquiry and provide admissions guidance. We store enquiry records for admissions staff and may send an enquiry notification to the admissions team. We will call or message you on WhatsApp only where you have agreed to that contact method.</p>
    <h2>Questions about your enquiry information</h2>
    <p>To ask about, correct or request removal of information you submitted, contact <a href={`mailto:${siteConfig.admissionsEmail}`}>{siteConfig.admissionsEmail}</a> or call {siteConfig.admissionsPhone}.</p>
    <p>This notice covers the homepage admissions enquiry form. Please contact ITHS if you need information about another form or process.</p>
  </main>;
}
