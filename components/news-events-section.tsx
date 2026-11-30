"use client";

import { SiteIcon } from "@/components/site-icon";
import { useEffect, useState } from "react";

const eventPhotos = [
  { image: "/home/nutrition-event.webp", alt: "ITHS students and faculty gathered for a nutrition event" },
  { image: "/images/notices/Teachers-day-Celebration-3-1024x771.webp", alt: "ITHS students and faculty celebrating Teachers’ Day" },
  { image: "/images/notices/New-Batch-at-ITHS-2026.webp", alt: "New students and faculty at the ITHS orientation programme" },
  { image: "/images/notices/Laboratory-Exposure-Session-ITHS-1024x683.webp", alt: "Students taking part in a laboratory exposure session" },
  { image: "/home/campus-life-picked/473711899_122193383012158140_2422036472395053674_n.webp", alt: "ITHS faculty and students opening a campus event" },
  { image: "/home/campus-life-picked/473779348_122193382352158140_6226905599025821921_n.webp", alt: "Students taking part in a health awareness activity" },
  { image: "/home/campus-life-picked/474939371_122195620796158140_8624839687051595811_n.webp", alt: "ITHS students receiving certificates at a campus event" },
  { image: "/home/campus-life-picked/475166652_122195620580158140_5892494980320575969_n.webp", alt: "Students and faculty at an ITHS academic celebration" },
  { image: "/home/campus-life-picked/Clinical-Embryology-Certification-Course-Students-Chandigarh.webp", alt: "Students at a Clinical Embryology certification course" },
  { image: "/home/campus-life-picked/Clinical-Embryology-Course-Certificate-Distribution-Ceremony.webp", alt: "Students receiving certificates at an ITHS course ceremony" },
  { image: "/home/campus-life-picked/Clinical-Embryology-Students-Group-Activity-in-Chandigarh-Institute.webp", alt: "Clinical Embryology students taking part in a group activity" },
  { image: "/home/campus-life-picked/IMG-20250825-WA0021.webp", alt: "ITHS students gathered for a campus community event" },
];

export function NewsEventsSection() {
  const [activePhoto, setActivePhoto] = useState<number | null>(null);

  useEffect(() => {
    if (activePhoto === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActivePhoto(null);
      if (event.key === "ArrowRight") setActivePhoto(current => current === null ? null : (current + 1) % eventPhotos.length);
      if (event.key === "ArrowLeft") setActivePhoto(current => current === null ? null : (current - 1 + eventPhotos.length) % eventPhotos.length);
    };
    document.body.classList.add("event-lightbox-open");
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.classList.remove("event-lightbox-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activePhoto]);

  return <section className="news-events-section" id="events-gallery" aria-label="ITHS events">
    <div className="news-events-gallery" aria-label="Recent events and student activities">
      {eventPhotos.map((photo, index) => <button className="news-events-gallery-photo" type="button" key={photo.image} aria-label={`Open photo ${index + 1}: ${photo.alt}`} onClick={() => setActivePhoto(index)}><img src={photo.image} alt={photo.alt} loading={index > 1 ? "lazy" : "eager"} /></button>)}
    </div>
    {activePhoto !== null && <div className="event-lightbox" role="dialog" aria-modal="true" aria-label="Event photo viewer" onMouseDown={event => { if (event.target === event.currentTarget) setActivePhoto(null); }}>
      <div className="event-lightbox-toolbar"><span>{activePhoto + 1} / {eventPhotos.length}</span><button type="button" onClick={() => setActivePhoto(null)} aria-label="Close photo viewer"><SiteIcon name="close" /></button></div>
      <button className="event-lightbox-arrow event-lightbox-prev" type="button" aria-label="Previous photo" onClick={() => setActivePhoto((activePhoto - 1 + eventPhotos.length) % eventPhotos.length)}><SiteIcon name="chevronLeft" /></button>
      <figure className="event-lightbox-figure"><img src={eventPhotos[activePhoto].image} alt={eventPhotos[activePhoto].alt} /><figcaption>{eventPhotos[activePhoto].alt}</figcaption></figure>
      <button className="event-lightbox-arrow event-lightbox-next" type="button" aria-label="Next photo" onClick={() => setActivePhoto((activePhoto + 1) % eventPhotos.length)}><SiteIcon name="chevronRight" /></button>
    </div>}
  </section>;
}
