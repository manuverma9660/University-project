"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SiteIcon } from "@/components/site-icon";
import { campusDetails, type CampusKey } from "@/lib/campus-details";
import { campuses } from "@/lib/site-content";
import styles from "./home-campuses.module.css";

const campusDetailKeyByHref: Record<string, CampusKey> = {
  "/campuses/bhopal/": "bhopal",
  "/campuses/shimla-hills/": "shimla",
  "/campuses/hoshiarpur/": "hoshiarpur",
  "/campuses/mohali/": "mohali",
  "/campuses/vaishali/": "cvru",
  "/campuses/hazaribagh/": "aisect",
};

function getStateName(location: string) {
  const parts = location.split(",");
  return parts.length > 1 ? parts.slice(1).join(",").trim() : location;
}

function getPathwaySummary(detail: (typeof campusDetails)[CampusKey]) {
  if (detail.programmes.length === 1 && detail.programmes[0].duration === "Not yet published") {
    return "MoU · Clinical Embryology";
  }
  const count = detail.programmes.length;
  return `${count} ${count === 1 ? "programme area" : "programme areas"}`;
}

export function HomeCampuses() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCampus = campuses[activeIndex] ?? campuses[0];
  const activeTitle = activeCampus.title.replace(/\s*\([^)]*\)/g, "");
  const activeDetail = campusDetails[campusDetailKeyByHref[activeCampus.href] ?? "bhopal"];
  const totalLabel = String(campuses.length).padStart(2, "0");

  return (
    <div className={styles.atlas}>
      <div className={styles.cardsGrid}>
        {campuses.map((campus, index) => {
          const title = campus.title.replace(/\s*\([^)]*\)/g, "");
          const stateName = getStateName(campus.location);
          const indexLabel = String(index + 1).padStart(2, "0");
          const isActive = index === activeIndex;
          const detail = campusDetails[campusDetailKeyByHref[campus.href] ?? "bhopal"];

          return (
            <Link
              key={campus.href}
              href={campus.href}
              className={`${styles.card} ${isActive ? styles.cardActive : ""}`}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
            >
              <div className={styles.cardThumb}>
                <Image
                  className={styles.cardPhoto}
                  src={campus.image}
                  alt={`${title} campus`}
                  fill
                  sizes="(max-width: 760px) 42vw, (max-width: 1080px) 24vw, 15vw"
                />
                <span className={styles.cardIndex} aria-hidden="true">
                  {indexLabel}
                </span>
              </div>

              <div className={styles.cardBody}>
                <div className={styles.cardMetaRow}>
                  <span className={styles.cardState}>{stateName}</span>
                  <span className={styles.cardArrow} aria-hidden="true">
                    <SiteIcon name="arrowUpRight" />
                  </span>
                </div>

                <h3>{title}</h3>
                <p className={styles.cardMobileSummary}>{detail.introduction}</p>

                <div className={styles.cardPartner}>
                  <span className={styles.cardLogoWrap}>
                    <Image src={campus.logo} alt={`${campus.partner} logo`} width={84} height={42} />
                  </span>
                  <strong>{campus.partner}</strong>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <aside className={styles.spotlight} aria-label={`${activeTitle} campus preview`}>
        <div className={styles.spotlightMedia}>
          <Image
            key={activeDetail.image}
            className={styles.spotlightPhoto}
            src={activeDetail.image}
            alt={activeDetail.imageAlt}
            fill
            sizes="(max-width: 1080px) 100vw, 42vw"
          />
          <span className={styles.spotlightScrim} aria-hidden="true" />

          <div className={styles.spotlightTopRow}>
            <span className={styles.spotlightPartnerBadge}>
              <Image src={activeCampus.logo} alt="" width={64} height={30} aria-hidden="true" />
              <span>{activeDetail.shortName}</span>
            </span>
            <span className={styles.spotlightCounter}>
              {String(activeIndex + 1).padStart(2, "0")} / {totalLabel}
            </span>
          </div>

          <div className={styles.spotlightLocation}>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M16 8.33C16 12.67 10 17.5 10 17.5S4 12.67 4 8.33a6 6 0 1 1 12 0Z" />
              <circle cx="10" cy="8.33" r="2" />
            </svg>
            <span>{activeCampus.location}</span>
          </div>
        </div>

        <div className={styles.spotlightBody} key={activeCampus.href}>
          <p className={styles.spotlightPartnerName}>{activeCampus.partner}</p>
          <h3>{activeTitle} Campus</h3>
          <p className={styles.spotlightIntro}>{activeDetail.introduction}</p>

          <ul className={styles.spotlightBenefits}>
            {activeDetail.benefits.slice(0, 3).map(benefit => (
              <li key={benefit}>
                <span className={styles.checkIcon} aria-hidden="true">
                  <SiteIcon name="check" />
                </span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>

          <div className={styles.spotlightFooter}>
            <span className={styles.pathwayBadge}>{getPathwaySummary(activeDetail)}</span>
            <Link className={styles.spotlightCta} href={activeCampus.href}>
              Explore {activeTitle}{" "}
              <span aria-hidden="true">
                <SiteIcon name="arrowRight" />
              </span>
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}
