import Image from "next/image";
import Link from "next/link";
import { SiteIcon, type SiteIconName } from "@/components/site-icon";
import { departmentData, type DepartmentKey } from "@/lib/department-data";
import { departments, programmeCategories } from "@/lib/site-content";
import styles from "./academics-page.module.css";

const pathwayIcons: Record<string, SiteIconName> = {
  "/programmes/undergraduate/": "graduation",
  "/programmes/postgraduate/": "microscope",
  "/programmes/diploma/": "certificate",
  "/programmes/doctoral/": "dna",
  "/programmes/certificate/": "award",
  "/programmes/pg-diploma/": "book",
  "/programmes/fellowship/": "users",
  "/programmes/training/": "briefcase",
};

const departmentKeysByTitle: Record<string, DepartmentKey> = {
  "Clinical Embryology & ART": "clinical",
  "Cancer Biology": "cancer",
  "Stem Cell & Regenerative Medicine": "stem-cell",
  "Nutrigenetics & Personalized Nutrition": "nutrigenetics",
  "Molecular Medicine": "molecular",
  Neuroscience: "neuroscience",
};

const learningPillars: { icon: SiteIconName; title: string; text: string }[] = [
  {
    icon: "microscope",
    title: "Bench-First Laboratory Training",
    text: "Students work directly with microscopes, laminar airflow workstations, sample preparation, and molecular diagnostics rather than relying only on classroom slides.",
  },
  {
    icon: "dna",
    title: "Clinical & Research Exposure",
    text: "Department curricula connect foundational science with real clinical protocols, reproductive labs, personalised nutrition analysis, and translational healthcare teams.",
  },
  {
    icon: "university",
    title: "UGC-Recognised University Degrees",
    text: "Academic teaching at ITHS runs in collaboration with chartered partner universities across Mohali, Hoshiarpur, Shimla Hills, and Bhopal.",
  },
];

export function AcademicsPage() {
  return (
    <main id="main-content" className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Courses &amp; Departments</span>
          </nav>

          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>ITHS Academics · 2027-28</p>
              <h1>
                Specialist Health Science <span>Departments</span>
              </h1>
              <p className={styles.heroIntro}>
                Explore six focused academic departments combining classroom instruction, active
                laboratory training, clinical exposure, and UGC-recognised degree pathways.
              </p>

              <div className={styles.heroStats}>
                <div className={styles.heroStat}>
                  <strong>6</strong>
                  <span>Specialist departments</span>
                </div>
                <div className={styles.heroStat}>
                  <strong>UG · PG · PhD</strong>
                  <span>Degree pathways</span>
                </div>
                <div className={styles.heroStat}>
                  <strong>4</strong>
                  <span>Partner campuses</span>
                </div>
              </div>

              <div className={styles.heroActions}>
                <a className={styles.primaryBtn} href="#departments-grid">
                  Explore departments <SiteIcon name="arrowDown" />
                </a>
                <Link className={styles.ghostBtn} href="/programs/">
                  Browse all courses <SiteIcon name="arrowRight" />
                </Link>
              </div>
            </div>

            <div className={styles.heroVisual}>
              <div className={styles.heroPhoto}>
                <Image
                  src="/images/departments/clinical-embryology-lab-sharp.webp"
                  alt="ITHS students learning laboratory techniques with a faculty member"
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 45vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="departments-grid" className={styles.section} aria-labelledby="departments-heading">
        <div className={styles.container}>
          <header className={styles.sectionHead}>
            <p className={styles.eyebrow}>Academic Departments</p>
            <h2 id="departments-heading">
              Explore health science at <span>ITHS</span>
            </h2>
            <p>
              Browse our six departments and their study pathways. Specific campus availability and
              admission dates can be confirmed directly with the admissions team.
            </p>
          </header>

          <div className={styles.deptGrid}>
            {departments.map((department, index) => {
              const departmentRecord = departmentData[departmentKeysByTitle[department.shortTitle]];
              return (
                <Link className={styles.deptCard} href={department.href} key={department.href}>
                  <div className={styles.deptImage}>
                    <span className={styles.deptNumber}>0{index + 1}</span>
                    <Image
                      src={departmentRecord.image}
                      alt={departmentRecord.imageAlt}
                      fill
                      sizes="(max-width: 760px) 100vw, (max-width: 1080px) 50vw, 33vw"
                    />
                  </div>
                  <div className={styles.deptBody}>
                    <h3>{department.shortTitle}</h3>
                    <p>{department.description}</p>
                    <div className={styles.tags}>
                      {department.programmes.map((programme) => (
                        <span key={programme}>{programme}</span>
                      ))}
                    </div>
                    <div className={styles.cardFooter}>
                      Explore department
                      <span aria-hidden="true">
                        <SiteIcon name="arrowUpRight" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.tinted}`} aria-labelledby="pathways-heading">
        <div className={styles.container}>
          <header className={styles.sectionHead}>
            <p className={styles.eyebrow}>Study Pathways</p>
            <h2 id="pathways-heading">
              Browse by <span>qualification level</span>
            </h2>
            <p>
              Whether you are starting after Class 12 or advancing through postgraduate, diploma, or
              doctoral research, choose the pathway that fits your stage.
            </p>
          </header>

          <div className={styles.pathwayGrid}>
            {programmeCategories.map((category) => (
              <Link className={styles.pathwayCard} href={category.href} key={category.href}>
                <span className={styles.pathwayIcon} aria-hidden="true">
                  <SiteIcon name={pathwayIcons[category.href] ?? "book"} />
                </span>
                <span className={styles.pathwayLevel}>
                  {category.levels.length ? category.levels.join(" · ") : "Specialist route"}
                </span>
                <h3>{category.title}</h3>
                <div className={styles.pathwayFooter}>
                  View pathway
                  <span aria-hidden="true">
                    <SiteIcon name="arrowRight" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="pillars-heading">
        <div className={styles.container}>
          <header className={styles.sectionHead}>
            <p className={styles.eyebrow}>Academic Approach</p>
            <h2 id="pillars-heading">
              How you learn at <span>ITHS</span>
            </h2>
            <p>
              Applied health science education built around laboratory skill, clinical context, and
              recognised university credentials.
            </p>
          </header>

          <div className={styles.pillarsGrid}>
            {learningPillars.map((pillar) => (
              <article className={styles.pillarCard} key={pillar.title}>
                <span className={styles.pillarIcon} aria-hidden="true">
                  <SiteIcon name={pillar.icon} />
                </span>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </article>
            ))}
          </div>

          <div className={styles.pillarLinks}>
            <Link className={styles.textLink} href="/about/labs/">
              Explore teaching laboratories
              <span aria-hidden="true">
                <SiteIcon name="arrowRight" />
              </span>
            </Link>
            <Link className={styles.textLink} href="/campuses/">
              Compare our 6 campuses
              <span aria-hidden="true">
                <SiteIcon name="arrowRight" />
              </span>
            </Link>
            <Link className={styles.textLink} href="/admissions/">
              Admissions &amp; eligibility guide
              <span aria-hidden="true">
                <SiteIcon name="arrowRight" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className={styles.container}>
          <div className={styles.ctaGrid}>
            <div>
              <p className={styles.eyebrow}>Admissions · 2027-28</p>
              <h2>Need help choosing the right department?</h2>
              <p>
                Speak with the ITHS admissions team to confirm eligibility, campus availability,
                scholarships through ITHS-SET, and upcoming deadlines.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <div className={styles.ctaButtons}>
                <Link className={styles.primaryBtn} href="/enquire/">
                  Talk to admissions <SiteIcon name="arrowRight" />
                </Link>
                <Link className={styles.ghostBtn} href="/apply/">
                  Apply online <SiteIcon name="arrowUpRight" />
                </Link>
              </div>
              <a className={styles.ctaPhone} href="tel:+917696614978">
                <SiteIcon name="phone" /> Admissions Helpline: +91 76966 14978
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
