import { SiteIcon } from "@/components/site-icon";
import Link from "next/link";
import Image from "next/image";
import { AnimatedVisual } from "@/components/animated-visual";
import { departments } from "@/lib/site-content";
import { getResearchMous, getResearchRecords, researchSections, researchTopics } from "@/lib/research";
import styles from "./research.module.css";

export function ResearchOverview() {
  return <main id="main-content" className={styles.page}>
    <section className={styles.hero}>
      <div className={styles.heroImage}><Image src="/images/about-iths-biomedical.webp" alt="" fill priority sizes="(max-width:680px) 100vw, 50vw" style={{ objectPosition: "68% center" }} /></div>
      <div className={styles.heroContent}><Link className={styles.breadcrumb} href="/">Home <span aria-hidden="true">/</span> Research</Link><p className={styles.eyebrow}>Research</p><h1>Research at ITHS</h1><p className={styles.heroDescription}>Research at ITHS happens through its PhD courses and laboratory teaching. ITHS teaches a PhD in each of its six departments at Mohali, where Rayat Bahra University awards the degree, and in Clinical Embryology &amp; ART at Bhopal.</p><div className={styles.actions}><Link href="/programmes/doctoral/">PhD courses <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link><Link href="/contact/">Contact ITHS <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div></div>
    </section>
    <section className={`${styles.container} ${styles.directory}`} aria-labelledby="research-directory-title">
      <header className={styles.directoryHeading}><p className={styles.eyebrow}>PhD at ITHS</p><h2 id="research-directory-title">PhD at ITHS</h2><p className={styles.intro}>PhD admission includes an entrance test and an interview. In Clinical Embryology &amp; ART, admission is through an entrance test, an interview and a research proposal. Each department page gives who can apply.</p><Link className={styles.contactButton} href="/programmes/doctoral/">See the PhD courses <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></header>
    </section>
    <section className={styles.subjects} aria-labelledby="research-subjects-title"><div className="container"><p className={styles.eyebrow}>PhD departments</p><h2 id="research-subjects-title">Explore the six departments</h2><div className={styles.subjectGrid}>{departments.map(department => <Link href={department.href} key={department.href}>{department.shortTitle}<span aria-hidden="true"><SiteIcon name="arrowUpRight" /></span></Link>)}</div></div></section>
    <section className={`container ${styles.topicSection} ${styles.overviewContact}`}><p>Questions about PhD admission? Call or WhatsApp +91 76966 14978.</p><Link className={styles.contactButton} href="/contact/">Contact ITHS <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></section>
  </main>;
}
export function ResearchRecordPage({ href }: { href: string }) {
  if (Object.hasOwn(researchTopics, href)) return <ResearchTopicPage href={href} />;
  const section = researchSections.find(section => section.href === href)!;
  const records = href === "/partnerships/" ? getResearchMous(href).map(mou => ({ title: mou.partner, summary: `Partnership agreement signed on ${mou.signedOn}.`, reference: mou.reference, evidenceHref: mou.documentHref, year: undefined })) : getResearchRecords(href);
  return <main id="main-content" className={styles.page}><section className={styles.recordHero}><div className={styles.heroImage}><Image src="/images/about-iths-dna-research.webp" alt="" fill priority sizes="(max-width:680px) 100vw, 50vw" /></div><AnimatedVisual className="animated-visual--research" /><div className={styles.recordHeroContent}><Link className={styles.breadcrumb} href="/research/">Research at ITHS <span aria-hidden="true">/</span> {section.title}</Link><p className={styles.eyebrow}>Research &amp; innovation</p><h1>{section.title}</h1><p>{section.description}</p></div></section><section className={`container ${styles.records}`} aria-label={section.title}>{records.map(record => <article className={styles.record} key={record.reference}><div className={styles.recordMeta}><span>{record.reference}</span>{record.year && <span>{record.year}</span>}</div><h2>{record.title}</h2><p>{record.summary}</p><a href={record.evidenceHref} target={record.evidenceHref.startsWith("https:") ? "_blank" : undefined} rel="noreferrer">View supporting record <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></a></article>)}</section><div className={`container ${styles.backLink}`}><Link href="/research/"><SiteIcon name="arrowLeft" /> All research information</Link></div></main>;
}

function ResearchTopicPage({ href }: { href: string }) {
  const topic = researchTopics[href];
  const records = getResearchRecords(href);
  const heroImages: Record<string, string> = {
    "/research/research-and-development/": "/images/about-iths-biomedical.webp",
    "/research/publications/": "/images/about-iths-dna-research.webp",
    "/research/patents/": "/images/about-iths-dna-research.webp",
    "/research/phd-scholars/": "/images/about-iths-biomedical.webp",
    "/research/projects/": "/images/about-iths-biomedical.webp",
    "/research/research-club/": "/images/about-iths-biomedical.webp",
    "/research/cipri/": "/images/about-iths-dna-research.webp",
    "/research/collaborators/": "/images/about-iths-biomedical.webp",
  };
  return <main id="main-content" className={styles.page}>
    <section className={styles.recordHero}><div className={styles.heroImage}><Image src={heroImages[href] ?? "/images/about-iths-biomedical.webp"} alt="" fill priority sizes="(max-width:680px) 100vw, 50vw" style={{ objectPosition: "68% center" }} /></div><AnimatedVisual className="animated-visual--research" /><div className={styles.recordHeroContent}><Link className={styles.breadcrumb} href="/research/">Research at ITHS <span aria-hidden="true">/</span> {topic.title}</Link><p className={styles.eyebrow}>Research &amp; innovation</p><h1>{topic.title}<span className={styles.titleDot}>.</span></h1><p>{topic.intro}</p><div className={styles.actions}><a href="#explore-topic">Explore this area <span aria-hidden="true"><SiteIcon name="arrowDown" /></span></a><Link href="/contact/">Contact ITHS <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div></div></section>
    <section id="explore-topic" className={`container ${styles.topicSection}`} aria-labelledby="topic-heading"><p className={styles.eyebrow}>Explore and discover</p><h2 id="topic-heading">{topic.heading}</h2><div className={styles.topicGrid}>{topic.areas.map(area => <article className={styles.topicCard} key={area.title}><h3>{area.title}</h3><p>{area.text}</p><Link href={area.href}>{area.link} <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></article>)}</div></section>
    <section className={styles.subjects} aria-labelledby="topic-steps-heading"><div className="container"><p className={styles.eyebrow}>Your next steps</p><h2 id="topic-steps-heading">{topic.stepsTitle}</h2><ol className={styles.steps}>{topic.steps.map((step, index) => <li key={step.title}><span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol></div></section>
    {!!records.length && <section className={`container ${styles.records}`} aria-label="Research records">{records.map(record => <article className={styles.record} key={record.reference}><h2>{record.title}</h2><p>{record.summary}</p><a href={record.evidenceHref}>View supporting record <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></a></article>)}</section>}
    <section className={`container ${styles.topicSection}`} aria-labelledby="related-research-heading"><h2 id="related-research-heading">Keep exploring.</h2><div className={styles.topicLinks}>{Object.entries(researchTopics).filter(([path]) => path !== href).map(([path, item]) => <Link href={path} key={path}>{item.title}<span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>)}</div><div className={styles.topicContact}><div><h3>Have a question for ITHS?</h3><p>Contact the university for current activities, opportunities and research documentation.</p></div><Link className={styles.contactButton} href="/contact/">Contact ITHS <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div><Link href="/research/"><SiteIcon name="arrowLeft" /> All research information</Link></section>
  </main>;
}
