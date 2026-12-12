import { SiteIcon, type SiteIconName } from "@/components/site-icon";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { HomeEnquiryForm } from "@/components/home-enquiry-form";
import { ApplyLandingPage } from "@/components/apply-landing-page";
import { IthsSetLandingPage } from "@/components/iths-set-page";
import { courseCatalogue } from "@/lib/course-catalogue";
import { campusDetails } from "@/lib/campus-details";
import { campuses } from "@/lib/site-content";
import { admissionsGmailHref, siteConfig } from "@/lib/site-config";
import styles from "./admission-pages.module.css";

const admissionPages: Record<string, { title: string; eyebrow: string; intro: string; points: string[] }> = {
  "/admissions/courses-after-10th/": { title: "Plan your route after Class 10", eyebrow: "Course guidance", intro: "ITHS does not currently publish a direct-entry programme list for students after Class 10. Most listed undergraduate pathways begin after Class 12. Ask admissions about the right next step for your subjects and goals.", points: ["Complete Class 12 and check the subject requirements for your chosen course", "Ask admissions which subjects to choose for health science or engineering pathways", "Confirm current requirements before applying"] },
  "/admissions/courses-after-12th/": { title: "Explore courses after Class 12", eyebrow: "Undergraduate pathways", intro: "ITHS lists undergraduate routes in specialist health science and tissue engineering. Subject requirements differ: most B.Sc. pathways list PCB, while B.Tech Stem Cell & Tissue Engineering lists PCM.", points: ["Review the course and subject requirements", "Compare programme focus and campus availability", "Confirm current eligibility and marks criteria with admissions"] },
  "/admissions/courses-after-graduation/": { title: "Continue your studies after graduation", eyebrow: "Postgraduate pathways", intro: "Graduates can explore selected M.Sc. and postgraduate diploma routes. Accepted undergraduate subjects and minimum marks vary by programme, so ask admissions to check your specific qualification.", points: ["Share your degree title, subjects and marks", "Ask which M.Sc. or PG Diploma routes accept your qualification", "Confirm duration, campus and current admission requirements"] },
  "/admissions/courses-after-post-graduation/": { title: "Explore doctoral study options", eyebrow: "After a master’s degree", intro: "Applicants with a relevant master’s qualification can ask about doctoral pathways, research areas and supervision availability. Entry criteria and current openings should be confirmed with ITHS.", points: ["Prepare your master’s degree details and research interests", "Ask about current research areas and supervisor availability", "Confirm the admission process and accepted qualifications"] },
  "/admissions/industry-embedded-courses/": { title: "Ask about industry-linked learning", eyebrow: "Practical experience", intro: "ITHS describes laboratory and clinical exposure as part of its applied learning approach. A current, separate list of industry-embedded courses is not published here; contact admissions to ask what practical opportunities apply to your programme and campus.", points: ["Ask which practical experiences are part of your course", "Confirm the partner site, supervision and duration", "Check whether opportunities differ by campus or intake"] },
  "/admissions/lateral-entry-programmes/": { title: "Check whether lateral entry is available", eyebrow: "Prior study & credit review", intro: "Lateral-entry availability and credit transfer depend on the programme and your previous study. ITHS does not publish a confirmed list of lateral-entry options here, so request an individual eligibility review before applying.", points: ["Share transcripts and course descriptions for completed study", "Ask whether credits can be considered for your selected programme", "Get written confirmation of entry year, eligibility and duration"] },
  "/admissions/specialised-courses/": { title: "Explore specialist health science courses", eyebrow: "Find your subject", intro: "Browse ITHS study areas across reproductive science, cancer biology, nutrition, regenerative medicine and related fields. Study levels and campus options differ by course.", points: ["Compare subjects and programme levels", "Review course-specific eligibility", "Confirm campus availability, fees and awarding university"] },
  "/admissions/eligibility/": { title: "Check your eligibility", eyebrow: "Entry requirements", intro: "Published entry guidance varies by programme and level. Use these general requirements as a starting point, then confirm your exact qualification, subjects, marks and campus with admissions.", points: ["B.Sc. (Hons./Research): Class 12 with relevant science subjects; many listed pathways require PCB", "B.Tech Stem Cell & Tissue Engineering: Class 12 PCM is listed", "M.Sc. and PG Diploma: a relevant bachelor’s degree in Life Sciences or Allied Health Sciences is listed", "Ph.D.: a relevant master’s degree is listed; confirm the current marks criteria and research availability"] },
  "/admissions/important-dates/": { title: "Get the current admission dates", eyebrow: "2027-28 admissions", intro: "Application deadlines, counselling dates and course start dates can differ by programme and campus. Contact the admissions team for the latest confirmed schedule before making plans.", points: ["Ask for the application deadline for your programme", "Confirm counselling and document-submission dates", "Check the expected start date and any campus-specific schedule"] },
  "/admissions/how-to-apply/": { title: "Your application, step by step", eyebrow: "Admissions process", intro: "Use this overview to prepare for an application. Admissions can confirm the current form, document list, payment instructions and next steps for your selected programme.", points: [] },
  "/admissions/scholarships-iths-set/": { title: "Scholarships through ITHS-SET", eyebrow: "Scholarship information", intro: "ITHS-SET is an optional scholarship test, not an entrance test. Anyone can take it. Scholarships go up to \u20B91 Lakh, with the amount based on the test score. Admission does not depend on ITHS-SET.", points: ["Free registration", "Online test with 50 questions in 30 minutes", "Last date to apply: May 2027"] },
  "/admissions/national-scholarship-portal/": { title: "Explore government scholarship information", eyebrow: "National Scholarship Portal", intro: "Scholarship schemes, eligibility and application windows are set by the relevant government departments. Check current details on the official National Scholarship Portal and ask your university partner about its documentation process.", points: ["Review the official scheme criteria and application window", "Check which documents are required for the scheme you choose", "Keep copies of submitted forms and acknowledgement details"] },
  "/admissions/for-parents/": { title: "A guide for parents and families", eyebrow: "Planning together", intro: "Admissions can help families compare programmes, entry requirements and campus options. Confirm current tuition, accommodation and other charges directly with the relevant university before making a decision.", points: ["Ask which university awards the qualification", "Request the current fee structure and payment schedule", "Confirm hostel availability, facilities and charges for the selected campus", "Discuss student support and the academic calendar"] },
};

const campusImages: Record<string, string> = {
  "/campuses/bhopal/": campusDetails.bhopal.image,
  "/campuses/shimla-hills/": campusDetails.shimla.image,
  "/campuses/hoshiarpur/": campusDetails.hoshiarpur.image,
  "/campuses/mohali/": campusDetails.mohali.image,
  "/campuses/vaishali/": campusDetails.cvru.image,
  "/campuses/hazaribagh/": campusDetails.aisect.image,
};

const admissionCardIcons: Record<string, SiteIconName> = {
  "/admissions/courses-after-10th/": "book",
  "/admissions/courses-after-12th/": "graduation",
  "/admissions/courses-after-graduation/": "certificate",
  "/admissions/courses-after-post-graduation/": "university",
  "/admissions/specialised-courses/": "microscope",
  "/admissions/industry-embedded-courses/": "briefcase",
  "/admissions/lateral-entry-programmes/": "certificate",
  "/admissions/eligibility/": "shield",
  "/admissions/how-to-apply/": "arrowRight",
  "/admissions/important-dates/": "clock",
  "/admissions/scholarships-iths-set/": "award",
  "/admissions/national-scholarship-portal/": "globe",
  "/admissions/for-parents/": "users",
  "/apply/": "university",
  "/iths-set/": "award",
};

function Hero({ title, eyebrow, intro, image = "/admissions/admissions-hero.png", imagePosition }: { title: string; eyebrow: string; intro: string; image?: string; imagePosition?: string }) {
  return <section className={styles.hero}><Image className={styles.heroImage} src={image} alt="" fill priority quality={100} sizes="100vw" style={imagePosition ? { objectPosition: imagePosition } : undefined} /><div className={styles.heroShade} /><div className={styles.container}><p className={styles.eyebrow}>{eyebrow}</p><h1>{title}</h1><p>{intro}</p><div className={styles.heroActions}><Link href="/apply/">Apply online <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link><Link href="/contact/">Contact admissions</Link></div></div></section>;
}

const applicationProcessSteps: { title: string; icon: SiteIconName }[] = [
  { title: "Apply online", icon: "arrowUpRight" },
  { title: "Submit documents", icon: "document" },
  { title: "Make payment", icon: "creditCard" },
  { title: "Track your application", icon: "clipboardCheck" },
];

const applicationProcessDetails: { title: string; description: string; icon: SiteIconName; notes: string[] }[] = [
  { title: "Apply online", icon: "arrowUpRight", description: "Choose the programme and campus you are interested in, then start an application enquiry.", notes: ["Check the programme and study level", "Select your preferred partner campus", "Keep your contact details current"] },
  { title: "Submit documents", icon: "document", description: "Ask admissions for the current checklist and the correct way to send your records.", notes: ["Keep academic marksheets and certificates ready", "Prepare identity details if requested", "Send clear, complete copies"] },
  { title: "Make payment", icon: "creditCard", description: "Confirm the applicable fees, due dates and payment instructions with the relevant university.", notes: ["Request the current fee structure", "Use only the official payment instructions", "Save the receipt or payment reference"] },
  { title: "Track your application", icon: "clipboardCheck", description: "Keep your application reference and follow up with admissions if you need an update.", notes: ["Save acknowledgement messages", "Check your email and phone regularly", "Contact admissions about the next step"] },
];

function ApplicationProcessPage() {
  return <main id="main-content" className={styles.processPage}><section className={styles.processHero} aria-labelledby="application-process-title">
    <Image className={styles.processImage} src="/admissions/admissions-hero.png" alt="" fill priority quality={100} sizes="100vw" />
    <div className={styles.processPhotoShade} />
    <div className={styles.processContent}>
      <p className={styles.processLabel}>Admissions process</p>
      <h1 id="application-process-title">Your application,<br /><span>step by step</span></h1>
      <p className={styles.processIntro}>Choose your programme, prepare the required documents, and follow each step with guidance from admissions.</p>
      <div className={styles.processSteps} aria-label="Application steps">
        {applicationProcessSteps.map((step, index) => <Fragment key={step.title}>
          <div className={styles.processStep}><span className={styles.processIcon}><SiteIcon name={step.icon} /></span><span className={styles.processStepTitle}>{step.title}</span></div>
          {index < applicationProcessSteps.length - 1 && <span className={styles.processArrow} aria-hidden="true"><SiteIcon name="arrowRight" /></span>}
        </Fragment>)}
      </div>
      <div className={styles.processActions}><Link className={styles.processApply} href="/apply/">Apply online <SiteIcon name="arrowRight" /></Link><Link className={styles.processContact} href="/enquire/">Contact admissions</Link></div>
    </div>
  </section><section className={styles.processDetails} aria-labelledby="process-details-title"><div className={styles.processDetailsContainer}>
    <header className={styles.processDetailsHead}><p className={styles.processDetailsLabel}>Your next steps</p><h2 id="process-details-title">A clear process from application to enrolment</h2><p>Use these steps to prepare. Admissions can confirm the latest requirements, documents and timelines for your programme and campus.</p></header>
    <div className={styles.processDetailGrid}>{applicationProcessDetails.map((step,index)=><article className={styles.processDetailCard} key={step.title}><div className={styles.processDetailTop}><span>{String(index + 1).padStart(2,"0")}</span><i><SiteIcon name={step.icon} /></i></div><h3>{step.title}</h3><p>{step.description}</p><ul>{step.notes.map(note=><li key={note}>{note}</li>)}</ul></article>)}</div>
    <div className={styles.processChecklist}><div><p className={styles.processDetailsLabel}>Get ready</p><h3>Keep these details handy</h3></div><ul><li>Your latest qualification and marks</li><li>Programme and campus preference</li><li>A working phone number and email address</li><li>Copies of records requested by admissions</li></ul></div>
    <div className={styles.processHelp}><div><h3>Need help with a step?</h3><p>Admissions can guide you on eligibility, documents, fees and the next action for your application.</p></div><Link className={styles.processApply} href="/enquire/">Contact admissions <SiteIcon name="arrowRight" /></Link></div>
  </div></section></main>;
}

function CourseCards({ filter }: { filter: "undergraduate" | "graduate" | "doctoral" | "all" }) {
  const courses = courseCatalogue.filter(course => filter === "all" || filter === "undergraduate" && /B\.Sc|B\.Tech/.test(course.levels) || filter === "graduate" && /M\.Sc|PG Diploma/.test(course.levels) || filter === "doctoral" && /Ph\.D/.test(course.levels));
  return <div className={styles.courseGrid}>{courses.map(course => <article className={styles.courseCard} key={course.href}><Link href={course.href} className={styles.courseImage}><Image src={course.image} alt="" fill quality={100} sizes="(max-width:700px) 100vw,(max-width:1000px) 50vw,33vw" /></Link><div><span>{course.levels}</span><h3><Link href={course.href}>{course.title}</Link></h3><p>{course.description}</p><Link className={styles.inlineLink} href={course.href}>Explore course <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div></article>)}</div>;
}

export function AdmissionsOverviewPage() {
  const links = [["Courses after Class 10", "/admissions/courses-after-10th/", "Plan your next study step"], ["Courses after Class 12", "/admissions/courses-after-12th/", "Explore undergraduate routes"], ["After graduation", "/admissions/courses-after-graduation/", "Compare postgraduate study"], ["After post-graduation", "/admissions/courses-after-post-graduation/", "Explore doctoral pathways"], ["Specialised courses", "/admissions/specialised-courses/", "Browse specialist subjects"], ["Industry-embedded courses", "/admissions/industry-embedded-courses/", "Ask about practical learning"], ["Lateral entry", "/admissions/lateral-entry-programmes/", "Request a prior-study review"], ["Eligibility", "/admissions/eligibility/", "Check entry requirements"], ["How to apply", "/admissions/how-to-apply/", "Follow the application steps"], ["Important dates", "/admissions/important-dates/", "Get the current schedule"], ["Scholarships & ITHS-SET", "/admissions/scholarships-iths-set/", "Ask about current terms"], ["National Scholarship Portal", "/admissions/national-scholarship-portal/", "Check government schemes"], ["For parents", "/admissions/for-parents/", "Plan with your family"], ["Apply online", "/apply/", "Choose a campus and prepare an enquiry"], ["ITHS-SET", "/iths-set/", "Explore the scholarship test and registration"]];
  return <main id="main-content" className={styles.page}><Hero eyebrow="Admissions · 2027-28" title="Plan your next step at ITHS" intro="Explore health science study pathways, check entry requirements and get guidance from the admissions team." image="/admissions/admissions-overview-hero.png" imagePosition="center 58%" /><section className={styles.section}><div className={styles.container}><header className={styles.sectionHead}><p className={styles.eyebrow}>Find your route</p><h2>Admissions guidance, in one place</h2><p>Choose the page that fits your qualification or question. Programme availability and requirements vary by course and campus.</p></header><div className={styles.linkGrid}>{links.map(([title,href,text],index)=><Link href={href} key={href}><span className={styles.cardTop}><span className={styles.cardNumber}>{String(index + 1).padStart(2, "0")}</span><span className={styles.linkVisual}><SiteIcon name={admissionCardIcons[href]} /></span></span><h3>{title}</h3><p>{text}</p><b>View guidance <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></b></Link>)}</div><div className={styles.campusStrip}><div className={styles.campusIntro}><p className={styles.eyebrow}>Study locations</p><h2>Find your campus</h2><p>Explore six university partners. Programme availability varies by campus.</p><span className={styles.campusCount}><SiteIcon name="university" />6 partner campuses</span></div><div className={styles.campusGrid}>{campuses.map(campus=><Link className={styles.campusCard} href={campus.href} key={campus.href}><span className={styles.campusPhoto}><Image src={campusImages[campus.href]} alt="" fill sizes="56px" /></span><span className={styles.campusText}><strong>{campus.title}</strong><small>Explore campus</small></span><span className={styles.campusArrow} aria-hidden="true"><SiteIcon name="arrowUpRight" /></span></Link>)}</div></div><div className={styles.contactBanner}><div className={styles.contactCopy}><p className={styles.eyebrow}>Personalised course guidance</p><h2>Need help choosing your next step?</h2><p>Share your qualification, subject interests and preferred campus with admissions.</p></div><Link className={styles.primaryButton} href="/enquire/">Start an enquiry <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div></div></section></main>;
}

export function AdmissionGuidePage({ href }: { href: string }) {
  if (href === "/admissions/how-to-apply/") return <ApplicationProcessPage />;
  if (href === "/admissions/important-dates/") return <ImportantDatesPage />;
  const page = admissionPages[href] ?? admissionPages["/admissions/eligibility/"];
  const courseFilter = href === "/admissions/courses-after-12th/" ? "undergraduate" : href === "/admissions/courses-after-graduation/" ? "graduate" : href === "/admissions/courses-after-post-graduation/" ? "doctoral" : href === "/admissions/specialised-courses/" ? "all" : null;
  return <main id="main-content" className={styles.page}><Hero {...page} image={href === "/admissions/courses-after-10th/" ? "/admissions/after-class-12-hero.png" : href === "/admissions/courses-after-graduation/" ? "/admissions/after-graduation-hero.png" : href === "/admissions/courses-after-post-graduation/" ? "/admissions/after-post-graduation-hero.png" : href === "/admissions/industry-embedded-courses/" ? "/admissions/industry-embedded-hero.png" : href === "/admissions/lateral-entry-programmes/" ? "/admissions/lateral-entry-hero.png" : href === "/admissions/specialised-courses/" || href === "/admissions/eligibility/" ? "/admissions/specialised-courses-hero.png" : href === "/admissions/important-dates/" ? "/admissions/admissions-overview-hero.png" : undefined} imagePosition={href === "/admissions/courses-after-10th/" ? "center 64%" : href === "/admissions/courses-after-graduation/" ? "center 86%" : href === "/admissions/courses-after-post-graduation/" ? "center 76%" : href === "/admissions/industry-embedded-courses/" ? "center 72%" : href === "/admissions/lateral-entry-programmes/" ? "center 60%" : href === "/admissions/specialised-courses/" ? "center 58%" : href === "/admissions/eligibility/" ? "center 48%" : href === "/admissions/important-dates/" ? "center 58%" : undefined} /><section className={styles.section}><div className={styles.container}>
    {href === "/admissions/how-to-apply/" ? <><header className={styles.sectionHead}><p className={styles.eyebrow}>Application journey</p><h2>Five clear steps to get started</h2><p>Use this guide to prepare, then follow the instructions confirmed by admissions for your course and campus.</p></header><ol className={styles.stepGrid}>{[["01","Choose a programme","Compare subject, study level and campus options."],["02","Check eligibility","Review general criteria and ask admissions to confirm your qualification."],["03","Prepare your documents","Ask admissions which records they need and how to submit them."],["04","Discuss next steps","Confirm the course, campus and application steps with admissions."],["05","Confirm enrolment details","Follow the university’s written instructions for fees and enrolment."]].map(([number,title,text])=><li key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></li>)}</ol><div className={styles.resourceCard}><div><h3>Ready to get started?</h3><p>Prepare an application enquiry with your programme and campus choices.</p></div><Link href="/apply/">Go to application page <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div></> : href === "/admissions/eligibility/" ? <><header className={styles.sectionHead}><p className={styles.eyebrow}>Entry guidance</p><h2>Requirements by study level</h2><p>Start with the qualification route that fits you. Final subject and marks criteria can vary by programme and campus.</p></header><div className={styles.eligibilityGrid}>{[
      {level:"Undergraduate",title:"B.Sc. programmes",icon:"microscope" as SiteIconName,text:"Class 12 with relevant science subjects. Many listed B.Sc. pathways require Physics, Chemistry and Biology (PCB)."},
      {level:"Undergraduate",title:"B.Tech pathway",icon:"graduation" as SiteIconName,text:"Class 12 with Physics, Chemistry and Mathematics (PCM) is listed for Stem Cell & Tissue Engineering."},
      {level:"Postgraduate",title:"M.Sc. & PG Diploma",icon:"certificate" as SiteIconName,text:"A relevant bachelor’s degree in Life Sciences or Allied Health Sciences is listed for these routes."},
      {level:"Doctoral",title:"Ph.D. programmes",icon:"university" as SiteIconName,text:"A relevant master’s degree is listed. Confirm current marks criteria and research availability with admissions."},
    ].map((item,index)=><article className={styles.eligibilityCard} key={item.title}><div className={styles.eligibilityCardTop}><span>{String(index+1).padStart(2,"0")}</span><i><SiteIcon name={item.icon} /></i></div><small>{item.level}</small><h3>{item.title}</h3><p>{item.text}</p></article>)}</div><aside className={styles.eligibilityNote}><span className={styles.eligibilityNoteIcon}><SiteIcon name="clipboardCheck" /></span><div><strong>Before you apply</strong><p>Keep your qualification, subject combination and marks details ready. Admissions can check the current criteria for your chosen course and campus.</p></div><Link href="/enquire/">Ask admissions <SiteIcon name="arrowRight" /></Link></aside></> : href === "/admissions/important-dates/" ? <><header className={styles.sectionHead}><p className={styles.eyebrow}>Dates to confirm</p><h2>Get the dates for your programme</h2><p>A single confirmed calendar is not published here. Ask admissions to verify each date for your selected campus.</p></header><div className={styles.requirementGrid}>{[["Application window","Opening and closing dates"],["Counselling","Available sessions and booking details"],["Course start","Orientation and first day of classes"]].map(([title,text],index)=><article key={title}><span>0{index+1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></> : href === "/admissions/national-scholarship-portal/" ? <><header className={styles.sectionHead}><p className={styles.eyebrow}>Official resource</p><h2>Check current government scheme details</h2><p>Use the government portal for live scheme information, application windows and instructions.</p></header><div className={styles.resourceCard}><div><h3>National Scholarship Portal</h3><p>Review scheme eligibility and application details directly with the Government of India portal.</p></div><a href="https://scholarships.gov.in/" target="_blank" rel="noreferrer">Visit the official portal <span aria-hidden="true"><SiteIcon name="arrowUpRight" /></span></a></div></> : <><header className={styles.sectionHead}><p className={styles.eyebrow}>{courseFilter ? "Browse course options" : "Helpful next steps"}</p><h2>{courseFilter ? "Explore relevant programmes" : "Prepare your questions for admissions"}</h2><p>{courseFilter ? "Course levels and availability vary. Open a programme page, then confirm current details with admissions." : "A short conversation can help you confirm the right route before applying."}</p></header>{courseFilter ? <CourseCards filter={courseFilter} /> : <div className={styles.requirementGrid}>{page.points.map((point,index)=><article key={point}><span>0{index+1}</span><p>{point}</p></article>)}</div>}</>}
    <div className={styles.contactBanner}><div><h2>Get a course-specific answer.</h2><p>Admissions can confirm current eligibility, fees, campus, dates and documents.</p></div><Link className={styles.primaryButton} href="/enquire/">Contact admissions <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div>
  </div></section></main>;
}

function ImportantDatesPage() {
  const milestones = [
    { title: "Application window", icon: "clock" as SiteIconName, description: "Ask when applications open and the final date to submit your form." },
    { title: "Counselling & documents", icon: "clipboardCheck" as SiteIconName, description: "Confirm counselling availability and when supporting documents are due." },
    { title: "Course commencement", icon: "clock" as SiteIconName, description: "Check your orientation schedule and expected first day of classes." },
  ];
  return <main id="main-content" className={styles.page}><Hero eyebrow="Admissions · 2027-28" title="Plan your application timeline" intro="Important dates can vary by programme and campus. Contact admissions for the latest confirmed schedule before you plan your next step." /><section className={styles.section}><div className={styles.container}><header className={styles.sectionHead}><p className={styles.eyebrow}>Plan ahead</p><h2>Milestones to confirm for your course</h2><p>Get the schedule for your programme and preferred campus directly from admissions.</p></header><div className={styles.dateGrid}>{milestones.map((item,index)=><article className={styles.dateCard} key={item.title}><div className={styles.dateCardTop}><span>{String(index+1).padStart(2,"0")}</span><i><SiteIcon name={item.icon} /></i></div><small>Confirm with admissions</small><h3>{item.title}</h3><p>{item.description}</p></article>)}</div><aside className={styles.eligibilityNote}><span className={styles.eligibilityNoteIcon}><SiteIcon name="clock" /></span><div><strong>Need the current 2027-28 schedule?</strong><p>Share your programme and preferred campus so admissions can confirm the right dates.</p></div><Link href="/enquire/">Ask for dates <SiteIcon name="arrowRight" /></Link></aside><div className={styles.contactBanner}><div><h2>Ready to start your application?</h2><p>Check your eligibility, choose your campus and get the confirmed timeline.</p></div><Link className={styles.primaryButton} href="/apply/">Apply online <SiteIcon name="arrowRight" /></Link></div></div></section></main>;
}

export function ApplicationPage() {
  return <ApplyLandingPage />;
}

export function AdmissionEnquiryPage() {
  return <main id="main-content" className={styles.page}>
    <section className={styles.section}><div className={styles.container}><header className={styles.sectionHead}><p className={styles.eyebrow}>Admissions help</p><h1>Send an enquiry</h1><p>Ask about courses, eligibility, fees, ITHS-SET scholarships or campuses. Tell us what you would like to study and where, and an admissions counsellor will call you back.</p><div className={styles.enquireActions}><Link href="/apply/">Apply online <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link><Link href="/contact/">Contact admissions</Link></div></header></div></section>
    <section className={styles.formSection}><div className={styles.container}><HomeEnquiryForm variant="enquire" /></div></section>
  </main>;
}
export function IthsSetPage() {
  return <IthsSetLandingPage />;
}
