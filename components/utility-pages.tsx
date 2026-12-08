import { SiteIcon } from "@/components/site-icon";
import { FaqAccordion } from "@/components/faq-accordion";
import Image from "next/image";
import Link from "next/link";
import articles from "@/lib/news-articles.json";
import styles from "./utility-pages.module.css";

const campusGallery = [
  ["/images/notices/Laboratory-Exposure-Session-ITHS-1024x683.webp", "Students gaining hands-on laboratory exposure", "Learning in the lab"],
  ["/images/notices/New-Batch-at-ITHS-2026.webp", "New students meeting the ITHS community", "A warm campus welcome"],
  ["/images/notices/Teachers-day-Celebration-3-1024x771.webp", "Students celebrating Teachers’ Day at ITHS", "Celebrations together"],
  ["/home/nutrition-event.webp", "Students and faculty at a nutrition event", "Ideas, shared"],
];

export function CampusLifePage() {
  return <main id="main-content" className={`${styles.page} ${styles.campusPage}`}>
    <PageHero className={styles.campusHero} label="Learning · Community · Discovery" title="Life at ITHS" description="Some of the best learning happens beyond a lecture. Step into the labs, meet the community and see the moments that make campus life memorable." image="/images/notices/New-Batch-at-ITHS-2026.webp" imagePosition="center 42%" />
    <section className={`${styles.container} ${styles.campusSection}`} aria-labelledby="campus-intro-title">
      <div className={styles.campusIntro}>
        <div className={styles.campusIntroCopy}><p className={styles.eyebrow}>A glimpse of campus</p><h2 id="campus-intro-title">Learn together.<br/><span>Grow together.</span></h2><p>At ITHS, practical learning and a close-knit student community come together. From time in the laboratory to shared celebrations, each experience adds something to the journey.</p><Link className={styles.button} href="/campuses/">Explore our campuses <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div>
        <div className={styles.campusFeature}><Image src="/images/notices/Laboratory-Exposure-Session-ITHS-1024x683.webp" alt="Students taking part in a laboratory exposure session" fill priority sizes="(max-width: 760px) 100vw, 52vw" /><span>Curiosity in action</span></div>
      </div>
      <div className={styles.campusPillars} aria-label="Campus life highlights">
        <article><span>01 / LEARN</span><h3>Make it hands-on</h3><p>Explore practical learning and get closer to the tools and techniques used in health sciences.</p></article>
        <article><span>02 / CONNECT</span><h3>Find your people</h3><p>Meet classmates and faculty, share ideas and build connections along the way.</p></article>
        <article><span>03 / CELEBRATE</span><h3>Mark the moments</h3><p>Take part in campus gatherings that bring the ITHS community together.</p></article>
      </div>
      <div className={styles.campusGalleryHead}><div><p className={styles.eyebrow}>The ITHS experience</p><h2>Moments that stay with you.</h2></div><Link className={styles.inlineLink} href="/events/">See campus events <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div>
      <div className={styles.gallery}>{campusGallery.map(([src,alt,title],index)=><figure key={src} className={index === 0 ? styles.galleryFeature : undefined}><div><Image src={src} alt={alt} fill sizes={index === 0 ? "(max-width: 760px) 100vw, 55vw" : "(max-width: 760px) 100vw, 30vw"} /></div><figcaption>{title}</figcaption></figure>)}</div>
      <div className={styles.help}><div><p className={styles.eyebrow}>Your next chapter starts here</p><h2>Come see where learning happens.</h2><p>Explore our campuses and find out which programmes are available at each location.</p></div><Link className={styles.button} href="/contact/">Talk to admissions <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div>
    </section>
  </main>;
}

export function WellnessStudioPage() {
  return <main id="main-content" className={styles.page}>
    <section className={styles.wellnessHero}>
      <div className={styles.wellnessHeroShade} />
      <div className={styles.wellnessHeroContent}>
        <p className={styles.eyebrow}>Life at ITHS · Wellbeing</p>
        <h1>Make room to pause, reset and reconnect.</h1>
        <p>A thoughtful student experience includes space for wellbeing alongside study. Explore simple ways to build balance into campus life.</p>
        <Link className={styles.button} href="/campus-life/">Explore life at ITHS <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>
      </div>
      <div className={styles.wellnessHeroArt} aria-hidden="true"><Image src="/admissions/visuals/wellness-studio.svg" alt="" fill priority sizes="(max-width:760px) 100vw, 48vw" /></div>
    </section>
    <section className={`${styles.container} ${styles.wellnessSection}`}>
      <header className={styles.wellnessHeading}><p className={styles.eyebrow}>A little space for yourself</p><h2>Wellbeing can be part of the everyday.</h2><p>Simple routines can make a busy study day feel more balanced. Start with a pause, a change of pace or a conversation with someone in your campus community.</p></header>
      <div className={styles.wellnessCards}>
        <article><span className={styles.wellnessIcon} aria-hidden="true"><SiteIcon name="leaf" /></span><p>01 <span>·</span> RESET</p><h3>Take a mindful pause</h3><p>Make a little room in your day to slow down, breathe and return to your work with a clearer head.</p></article>
        <article><span className={styles.wellnessIcon} aria-hidden="true"><SiteIcon name="clock" /></span><p>02 <span>·</span> ROUTINE</p><h3>Build healthy study rhythms</h3><p>Balance focused learning with movement, rest, hydration and time away from your screen.</p></article>
        <article><span className={styles.wellnessIcon} aria-hidden="true"><SiteIcon name="users" /></span><p>03 <span>·</span> CONNECTION</p><h3>Stay connected</h3><p>Make time for a conversation, a shared activity or a moment with your campus community.</p></article>
      </div>
      <div className={styles.wellnessFeature}>
        <div className={styles.wellnessFeatureImage}><Image src="/images/notices/Teachers-day-2026-1024x768.webp" alt="ITHS students and teachers gathered together on campus" fill sizes="(max-width:760px) 100vw, 45vw" /></div>
        <div><p className={styles.eyebrow}>A community that cares</p><h2>Wellbeing grows when people feel welcome.</h2><p>Campus events and supportive relationships create opportunities to connect beyond the classroom. See what is happening across the ITHS community.</p><Link className={styles.inlineLink} href="/events/">Explore ITHS events <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div>
      </div>
      <div className={styles.wellnessNote}><div><p className={styles.eyebrow}>Need current information?</p><h2>Ask about studio access and support.</h2><p>Activities, availability and student support arrangements may vary. Contact ITHS for the current Wellness Studio details.</p></div><Link className={styles.button} href="/contact/">Contact ITHS <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div>
    </section>
  </main>;
}

const questions: [string, string][] = [
  ["Which courses can I study at ITHS?", "Explore Clinical Embryology & ART, Cancer Biology, Nutrigenetics & Personalised Nutrition, Stem Cell & Regenerative Medicine, Molecular Medicine, Neuroscience and B.Tech Stem Cell & Tissue Engineering. Study levels differ by course."],
  ["How do I check my eligibility?", "Open the relevant course page to review its listed entry requirements. Contact admissions with your qualification, subjects and marks to confirm eligibility for your chosen intake."],
  ["Which university awards the qualification?", "ITHS programmes are delivered in collaboration with partner universities. Confirm the awarding university for your specific course and campus with admissions."],
  ["Where are the campuses?", "Explore campus information for Chandigarh (Mohali), Hoshiarpur, Shimla Hills and Bhopal. Course availability differs by location."],
  ["How can I get the current fee details?", "Ask admissions for the fee structure for your programme and campus, including any additional charges, accommodation costs and payment terms."],
  ["What is ITHS-SET?", "ITHS-SET is a scholarship test for applicants. Check the scholarship page or contact admissions for current dates, eligibility and award conditions."],
  ["Is hostel accommodation available?", "Accommodation arrangements depend on the partner campus. Ask about current availability, facilities and fees before making your plans."],
  ["How do I apply or enquire?", "Use the Enquire or Apply links on this website, or contact the admissions team directly for guidance on your course and the required documents."],
];

function PageHero({label,title,description,image,imagePosition,className,primaryAction,secondaryAction}:{label:string;title:string;description:string;image:string;imagePosition?:string;className?:string;primaryAction?:{href:string;label:string};secondaryAction?:{href:string;label:string}}) {
  return <section className={`${styles.hero} ${className ?? ""}`}><Image className={styles.heroImage} src={image} alt="" fill priority sizes="100vw" style={imagePosition ? { objectPosition:imagePosition } : undefined} /><div className={styles.heroShade} /><div className={styles.container}><p className={styles.eyebrow}>{label}</p><h1>{title}</h1><p>{description}</p>{(primaryAction || secondaryAction) && <div className={styles.heroActions}>{primaryAction && <Link className={styles.button} href={primaryAction.href}>{primaryAction.label}<span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>}{secondaryAction && <Link className={styles.heroSecondary} href={secondaryAction.href}>{secondaryAction.label}<span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>}</div>}</div></section>;
}

export function FaqPage() {
  return <main id="main-content" className={styles.page}>
    <PageHero className={styles.faqHero} label="Your questions, answered" title="Frequently Asked Questions" description="Useful information about courses, admissions, campuses and your next step at ITHS." image="/images/notices/Laboratory-Exposure-Session-ITHS-1024x683.webp" imagePosition="center 42%" />
    <section className={styles.faqSection} aria-label="Admissions questions">
      <div className={`${styles.container} ${styles.section}`}>
      <div className={styles.faqFeature}>
        <div className={styles.faqImage}><Image src="/images/labs/student-microscopy.jpeg" alt="ITHS students working with a microscope in the teaching laboratory" fill sizes="(max-width: 760px) 100vw, 36vw" /></div>
        <div><p className={styles.eyebrow}>A good place to start</p><h2>Planning your next step?</h2><p>Explore the answers below, then contact admissions for details about your course and campus.</p><Link className={styles.inlineLink} href="/programmes/">Browse programmes <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div>
      </div>
      <header className={styles.faqListHeading}><p className={styles.eyebrow}>Quick answers</p><h2>Common questions</h2><p>Choose a question to see the details. For the latest course and campus information, contact admissions.</p></header>
      <FaqAccordion items={questions} itemClassName={styles.faqItem} questionClassName={styles.faqQuestion} iconClassName={styles.faqToggle} answerClassName={styles.faqAnswer} answerInnerClassName={styles.faqAnswerInner} openClassName={styles.faqToggleOpen} answerOpenClassName={styles.faqAnswerOpen} />
      <div className={styles.help}>
        <div><h2>Still have a question?</h2><p>Talk to the admissions team about your course and campus.</p></div>
        <Link className={styles.button} href="/contact/">Contact ITHS <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>
      </div>
      </div>
    </section>
  </main>;
}

export function BlogPage() {
  const posts = [
    {article:articles.teachersDay,href:"/iths-teachers-day-2026-celebration/",image:"/images/notices/iths-teachers-day-2026-celebration.webp",imageAlt:"ITHS students and faculty celebrating Teachers’ Day 2026",category:"Campus community",text:"Students planned an afternoon of performances, games and appreciation to celebrate the teachers who guide the ITHS community."},
    {article:articles.orientation,href:"/orientation-cum-induction-programme-2026-iths/",image:"/images/notices/New-Batch-at-ITHS-2026.webp",imageAlt:"New students and faculty at the ITHS induction programme",category:"Student life",text:"Meet the new batch through a day of campus introductions, community activities and a first look at laboratory learning."},
  ];
  return <main id="main-content" className={`${styles.page} ${styles.blogPage}`}>
    <section className={`${styles.hero} ${styles.blogHero}`}>
      <Image className={styles.heroImage} src="/images/notices/iths-teachers-day-2026-celebration.webp" alt="" fill priority sizes="100vw" style={{ objectPosition: "center 40%" }} />
      <div className={styles.heroShade} />
      <div className={`${styles.container} ${styles.blogHeroInner}`}>
        <nav className={styles.blogBreadcrumbs} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Blog</span></nav>
        <p className={styles.eyebrow}>Stories from the ITHS community</p>
        <h1>Stories from ITHS</h1>
        <p className={styles.blogHeroDescription}>Meet the people, events and learning experiences that bring our campus community together.</p>
        <div className={styles.heroActions}><Link className={styles.button} href="#blog-stories-title">Browse latest stories<span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link><Link className={styles.heroSecondary} href="/campus-life/">Explore campus life<span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div>
      </div>
    </section>
    <section className={`${styles.container} ${styles.blogSection}`} aria-labelledby="blog-stories-title">
      <header className={styles.blogHeading}><div><p className={styles.eyebrow}>The ITHS journal</p><h2 id="blog-stories-title">Stories worth sharing.</h2></div><p>Campus moments, student beginnings and a closer look at life in health science education.</p></header>
      <nav className={styles.blogTopics} aria-label="Explore ITHS stories"><span>Explore:</span><Link href="/campus-life/">Campus life <SiteIcon name="arrowRight" /></Link><Link href="/events/">Events <SiteIcon name="arrowRight" /></Link><Link href="/campuses/">Our campuses <SiteIcon name="arrowRight" /></Link></nav>
      <div className={styles.posts}>{posts.map((post,index)=><article className={`${styles.post} ${index===0 ? styles.postFeatured : ""}`} key={post.href}>
        <Link className={styles.postImage} href={post.href} aria-label={`Read ${post.article.title}`}><Image src={post.image} alt={post.imageAlt} fill priority={index===0} sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 560px" />{index===0 && <span className={styles.featuredStamp}>Featured story <SiteIcon name="arrowUpRight" /></span>}</Link>
        <div className={styles.postBody}><div className={styles.postMeta}><span>{post.category}</span><time dateTime={post.article.date}>{post.article.dateLabel}</time></div><h3><Link href={post.href}>{post.article.title}</Link></h3><p>{post.text}</p><Link className={styles.inlineLink} href={post.href}>Read the story <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div>
      </article>)}</div>
      <div className={styles.blogExploreHeading}><div><p className={styles.eyebrow}>Go beyond the journal</p><h2>There is more to discover.</h2></div><Link className={styles.inlineLink} href="/campuses/">Explore all campuses <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div>
      <div className={styles.blogExploreGrid}>
        <Link className={styles.blogExploreCard} href="/campus-life/"><Image src="/images/notices/Laboratory-Exposure-Session-ITHS-1024x683.webp" alt="Students learning in an ITHS laboratory" fill sizes="(max-width: 760px) 100vw, 50vw" /><span className={styles.blogExploreShade} /><span className={styles.blogExploreCopy}><span>Campus life</span><strong>Step into the ITHS experience</strong><span>Explore learning, community and campus moments <SiteIcon name="arrowRight" /></span></span></Link>
        <Link className={styles.blogExploreCard} href="/events/"><Image src="/home/nutrition-event.webp" alt="Students and faculty gathered for an ITHS event" fill sizes="(max-width: 760px) 100vw, 50vw" /><span className={styles.blogExploreShade} /><span className={styles.blogExploreCopy}><span>Events</span><strong>See what brings us together</strong><span>Browse gatherings and academic events <SiteIcon name="arrowRight" /></span></span></Link>
      </div>
      <div className={styles.blogBottomCta}><div><p className={styles.eyebrow}>Keep exploring</p><h2>Discover more of life at ITHS.</h2><p>Explore campus events, student experiences and the places where learning happens.</p></div><Link className={styles.button} href="/events/">Explore events <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div>
    </section>
  </main>;
}

export function WorkAtIthsPage() {
  return <main id="main-content" className={styles.page}><PageHero label="Teach. Discover. Support." title="Work at ITHS" description="Explore how your experience could contribute to health science education, research and the student community." image="/iths-learning-02.webp" imagePosition="center 44%" /><section className={`${styles.container} ${styles.section}`} aria-labelledby="work-areas-title"><div className={styles.workFeature}><Image src="/iths-learning-02.webp" alt="ITHS academic learning and collaboration" fill sizes="(max-width: 760px) 100vw, 50vw" /><div><p className={styles.eyebrow}>Join the community</p><h2>Bring your expertise to health science education.</h2><p>ITHS welcomes conversations with people who care about teaching, research and student support.</p></div></div><h2 id="work-areas-title">Find your area of interest.</h2><p className={styles.intro}>Contact ITHS to ask about current vacancies, role requirements and the application process.</p><div className={styles.workGrid}>{[["Teaching & academic guidance","Share your subject expertise and interest in helping students learn."],["Research & laboratory work","Tell us about your scientific interests, practical experience and research background."],["Student & campus support","Explore how your experience in academic operations or student services could contribute."]].map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className={styles.application}><h2>Start a conversation.</h2><p>Include your area of interest, qualifications and relevant experience when asking about opportunities. The ITHS team can confirm current openings and how to share an application.</p><Link className={styles.button} href="/contact/?topic=careers">Enquire about opportunities <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div></section></main>;
}

