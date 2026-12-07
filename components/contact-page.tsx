import { SiteIcon } from "@/components/site-icon";
import Image from "next/image";
import Link from "next/link";
import { AdmissionEnquiryForm } from "@/components/enquiry-form";
import { admissionsGmailHref, siteConfig } from "@/lib/site-config";
import styles from "./contact-page.module.css";

const campuses = [
  { title: "Bhopal Campus", partner: "Scope Global Skills University, Bhopal", phone: "+91 98156-92195", image: "/images/campuses/bhopal.jpg", map: "https://maps.google.com/?q=SCOPE+Global+Skills+University+Bhopal" },
  { title: "Shimla Campus", partner: "Bahra University, Shimla, HP", phone: "+91 84277-76481", image: "/images/campuses/shimla-hills.jpg", map: "https://maps.google.com/?q=Bahra+University+Waknaghat" },
  { title: "Hoshiarpur Campus", partner: "Rayat Bahra Professional University, Hoshiarpur", phone: "+91 76966-08683", image: "/images/campuses/hoshiarpur.jpg", map: "https://maps.google.com/?q=Rayat+Bahra+Professional+University+Hoshiarpur" },
  { title: "Chandigarh Campus", partner: "Rayat Bahra University, Chandigarh", phone: "+91 76966-14978", image: "/images/campuses/chandigarh-mohali.jpg", map: "https://maps.google.com/?q=Rayat+Bahra+University+Chandigarh" },
  { title: "Vaishali Campus", partner: "Dr. C.V. Raman University, Vaishali, Bihar", phone: "+91 76966-14978", image: "/home/campus-cvru.jpg", map: "https://maps.google.com/?q=Dr+C+V+Raman+University+Vaishali+Bihar" },
  { title: "Hazaribagh Campus", partner: "AISECT University, Hazaribagh, Jharkhand", phone: "+91 76966-14978", image: "/home/campus-aisect.webp", map: "https://maps.google.com/?q=AISECT+University+Hazaribagh+Jharkhand" },
];

const admissionsPhone = "+91 7696614978";

export function ContactPage() {
  return <main id="main-content" className={styles.page}>
    <section className={styles.hero}>
      <div className={styles.heroImage} aria-label="ITHS partner campuses">
        {campuses.map((campus, index) => <Link className={styles.heroCampusCard} href={campus.map} target="_blank" rel="noreferrer" aria-label={`View ${campus.title} on Google Maps`} key={campus.title}>
          <Image src={campus.image} alt={`${campus.partner} campus`} fill priority={index === 0} sizes="(max-width:760px) 50vw, 23vw" />
          <span className={styles.heroCampusShade} aria-hidden="true" />
          <span className={styles.heroCampusLabel}><small>ITHS CAMPUS 0{index + 1}</small><strong>{campus.title.replace(" Campus", "")}</strong></span>
        </Link>)}
      </div>
      <div className={styles.heroShade} />
      <div className={styles.heroInner}>
        <p className={styles.eyebrow}>Contact ITHS</p>
        <h1>Let’s plan your next step.</h1>
        <p>Talk with our team about programmes, eligibility, fees or the campus that suits you.</p>
        <div className={styles.heroActions}><a href={`tel:${admissionsPhone}`}>Call admissions <span aria-hidden="true"><SiteIcon name="arrowUpRight" /></span></a><Link href="#send-message">Send an enquiry <span aria-hidden="true"><SiteIcon name="arrowDown" /></span></Link></div>
      </div>
    </section>

    <section className={styles.quickSection} aria-label="Contact options">
      <div className={styles.container}>
        <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>Contact options</p><h2>Choose how to reach us</h2></div><p>For course and admission questions, call, email or message the admissions team.</p></div>
        <div className={styles.contactCards}>
          <a href={`tel:${admissionsPhone}`}><span className={styles.contactIcon} aria-hidden="true"><SiteIcon name="phone" /></span><span><small>Phone</small><strong>+91 7696614978</strong></span><b aria-hidden="true"><SiteIcon name="arrowUpRight" /></b></a>
          <a href="https://wa.me/917696614978" target="_blank" rel="noreferrer"><span className={`${styles.contactIcon} ${styles.whatsapp}`} aria-hidden="true"><SiteIcon name="chat" /></span><span><small>WhatsApp</small><strong>Chat with us instantly</strong></span><b aria-hidden="true"><SiteIcon name="arrowUpRight" /></b></a>
          <a href={admissionsGmailHref} target="_blank" rel="noopener noreferrer"><span className={`${styles.contactIcon} ${styles.email}`} aria-hidden="true"><SiteIcon name="mail" /></span><span><small>Email</small><strong>Admission.iths@gmail.com</strong></span><b aria-hidden="true"><SiteIcon name="arrowUpRight" /></b></a>
          <article><span className={`${styles.contactIcon} ${styles.hours}`} aria-hidden="true"><SiteIcon name="clock" /></span><span><small>Office Hours</small><strong>Mon-Sat: 9AM-6PM</strong></span></article>
        </div>
      </div>
    </section>

    <section className={styles.messageSection} id="send-message">
      <div className={`${styles.container} ${styles.messageLayout}`}>
        <div className={styles.messageIntro}><p className={styles.eyebrow}>Send a message</p><h2>Tell us what you’re looking for.</h2><p>Share your programme and campus preference, and include the question you’d like admissions to answer.</p><div className={styles.responseNote}><span aria-hidden="true"><SiteIcon name="arrowRight" /></span><p><strong>Helpful details</strong><br />Your qualification, programme and preferred campus help us understand your enquiry.</p></div><p className={styles.disclaimer}>Your enquiry is saved in ITHS records for the admissions team to review. For urgent help, call admissions.</p></div>
        <div className={styles.formCard}><div className={styles.formHeading}><div><p className={styles.eyebrow}>Admissions enquiry</p><h2>How can we help?</h2></div><span>Programme · campus · question</span></div><AdmissionEnquiryForm variant="contact" /></div>
      </div>
    </section>

    <section className={styles.campusSection}>
      <div className={styles.container}>
        <div className={styles.campusHeading}><div><p className={styles.eyebrow}>Six campus locations</p><h2>Contact a campus directly.</h2></div><p>Ask about local programmes, campus facilities or arranging a visit. Programme availability varies by location.</p></div>
        <div className={styles.campusGrid}>{campuses.map(campus => <article className={styles.campusCard} key={campus.title}>
          <Link className={styles.campusImage} href={campus.map} target="_blank" rel="noreferrer" aria-label={`Find ${campus.title} campus on Google Maps`}><Image src={campus.image} alt={`${campus.partner} campus at ${campus.title}`} fill sizes="(max-width:700px) 100vw,(max-width:1000px) 50vw,25vw" /></Link>
          <div className={styles.campusBody}><p className={styles.eyebrow}>ITHS campus</p><h3>{campus.title}</h3><p>{campus.partner}</p><a href={`tel:${campus.phone.replaceAll(" ", "")}`}>{campus.phone}</a><Link className={styles.mapLink} href={campus.map} target="_blank" rel="noreferrer">View map <span aria-hidden="true"><SiteIcon name="arrowUpRight" /></span></Link></div>
        </article>)}</div>
      </div>
    </section>
  </main>;
}
