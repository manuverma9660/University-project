"use client";

import { SiteIcon } from "@/components/site-icon";
import { departments } from "@/lib/site-content";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

type PlacementStory = {
  photo: string;
  name: string;
  programme: string;
  department: string;
  campus: string;
  employer: string;
  role: string;
  batchYear: number;
  consented: true;
};

// Keep this list empty until ITHS supplies approved profiles and written consent.
const approvedStories: PlacementStory[] = [];

const pathways = [
  { number: "01", title: "Explore career areas", text: "Connect your programme and interests with possible roles across health science and research." },
  { number: "02", title: "Build your profile", text: "Strengthen practical skills and prepare your CV with guidance from the ITHS team." },
  { number: "03", title: "Plan your next step", text: "Talk through employment, research and further study options that fit your goals." },
];

export function PlacedStudentsDirectory() {
  const [department, setDepartment] = useState("all");
  const [campus, setCampus] = useState("all");
  const [year, setYear] = useState("all");
  const filtered = useMemo(() => approvedStories.filter(student =>
    student.consented &&
    (department === "all" || student.department === department) &&
    (campus === "all" || student.campus === campus) &&
    (year === "all" || String(student.batchYear) === year)
  ), [department, campus, year]);
  const hasFilters = department !== "all" || campus !== "all" || year !== "all";

  return <>
    <section className="placement-page-feature" aria-labelledby="placement-feature-title">
      <div>
        <p className="eyebrow">Career pathways</p>
        <h2 id="placement-feature-title">Prepare for what comes next.</h2>
        <p>Explore opportunities across health science, research and further study. The right pathway depends on your qualification, experience and goals.</p>
        <Link href="/contact/">Ask about placement support <SiteIcon name="arrowRight" /></Link>
      </div>
      <Image src="/images/notices/New-Batch-at-ITHS-2026.webp" alt="Students and faculty welcoming a new academic batch at ITHS" width={900} height={600} />
    </section>

    <section className="placement-pathways-section" id="placement-pathways" aria-labelledby="placement-pathways-title">
      <header className="placement-section-heading">
        <p className="eyebrow">A thoughtful next step</p>
        <h2 id="placement-pathways-title">Turn your learning into a career plan.</h2>
        <p>Start with your interests, build on what you have learned, and get guidance as you consider what comes next.</p>
      </header>
      <div className="placement-pathways">
        {pathways.map(pathway => <article key={pathway.number}>
          <span>{pathway.number}</span>
          <h3>{pathway.title}</h3>
          <p>{pathway.text}</p>
        </article>)}
      </div>
    </section>

    <aside className="placement-note"><SiteIcon name="shield" /><p>Placement guidance varies by programme and intake. Alumni stories are published only after written consent is received.</p></aside>

    <section className="placement-stories-section" aria-labelledby="placement-stories-title">
      <header className="placement-section-heading placement-stories-heading">
        <p className="eyebrow">Graduate experiences</p>
        <h2 id="placement-stories-title">Stories from ITHS alumni.</h2>
        <p>Read approved student profiles and the paths they have chosen after studying at ITHS.</p>
      </header>

      {approvedStories.length > 0 && <div className="placement-filter" aria-label="Filter placed students">
        <label>Department<select value={department} onChange={event => setDepartment(event.target.value)}><option value="all">All departments</option>{departments.map(item => <option value={item.shortTitle} key={item.href}>{item.shortTitle}</option>)}</select></label>
        <label>Campus<select value={campus} onChange={event => setCampus(event.target.value)}><option value="all">All campuses</option><option>Hoshiarpur</option><option>Mohali</option><option>Shimla Hills (Waknaghat)</option><option>Bhopal</option></select></label>
        <label>Batch year<select value={year} onChange={event => setYear(event.target.value)}><option value="all">All years</option>{Array.from({ length: 8 }, (_, index) => 2027 - index).map(batch => <option key={batch}>{batch}</option>)}</select></label>
        {hasFilters && <button className="filter-reset" type="button" onClick={() => { setDepartment("all"); setCampus("all"); setYear("all"); }}>Clear filters</button>}
      </div>}

      {filtered.length ? <div className="student-card-grid">{filtered.map(student => <article className="student-card" key={`${student.name}-${student.batchYear}`}>
        <div className="student-photo"><Image src={student.photo} alt={student.name} width={400} height={400} /></div>
        <div className="student-card-content"><h3>{student.name}</h3><p>{student.programme} · {student.campus}</p><strong>{student.role}</strong><span>{student.employer} · Batch {student.batchYear}</span></div>
      </article>)}</div> : <div className="empty-students">
        <span className="empty-icon" aria-hidden="true"><SiteIcon name="briefcase" /></span>
        <p className="eyebrow">Alumni directory</p>
        <h3>{hasFilters ? "No approved profiles match these filters." : "Alumni stories are being prepared."}</h3>
        <p>{hasFilters ? "Try clearing or changing the filters. Only profiles shared with written consent are shown." : "There are no approved student profiles to show yet. Stories will appear here when graduates give written consent."}</p>
        <Link href="/contact/">Contact ITHS <SiteIcon name="arrowRight" /></Link>
      </div>}
      <p className="privacy-note">Student profiles are shared only with written consent. Salary and placement percentage claims are not displayed.</p>
    </section>
  </>;
}
