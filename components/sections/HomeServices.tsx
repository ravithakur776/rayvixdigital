"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SERVICES_DATA } from "@/lib/services-data";
import { Button } from "@/components/ui/Button";
import { FREE_CHECK_WHATSAPP_URL } from "@/lib/contact-data";
import styles from "./HomeServices.module.css";

/**
 * Retrix-quality Services Section:
 * - Left: oversized numbered rows 01–06 with hairline dividers (inactive rows muted)
 * - Right: sticky 24px detail card that smoothly swaps on hover or click
 */
export function HomeServices() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = SERVICES_DATA[activeIndex] || SERVICES_DATA[0];

  return (
    <section className={styles.section} aria-label="What we do">
      <div className="container">
        <div className={styles.header} data-reveal="">
          <p className="eyebrow-pill">03 · What We Do</p>
          <h2 className={styles.heading}>
            Six practical services that bring you <em>enquiries.</em>
          </h2>
          <p className={styles.lead}>
            Start with one service or combine them. Clear scope, plain English,
            and written prices before we begin.
          </p>
        </div>

        <div className={styles.layout}>
          {/* Left: Oversized Numbered Rows */}
          <div className={styles.list} role="tablist" aria-label="Services list">
            {SERVICES_DATA.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={service.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`${styles.row} ${isActive ? styles.rowActive : ""}`}
                >
                  <span className={styles.rowNum}>{service.number}</span>
                  <span className={styles.rowMain}>
                    <span className={styles.rowTitle}>{service.title}</span>
                    <span className={styles.rowMetaMobile}>{service.startingPrice}</span>
                  </span>
                  <span className={styles.rowArrow} aria-hidden="true">
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Sticky Detail Card (desktop) */}
          <div className={styles.stickyCol}>
            <article
              key={active.slug}
              className={styles.detailCard}
              role="tabpanel"
              aria-label={active.title}
            >
              <div className={styles.detailTop}>
                <span className={styles.detailNum}>{active.number}</span>
                <span className={styles.detailPrice}>{active.startingPrice}</span>
              </div>

              <h3 className={styles.detailTitle}>{active.title}</h3>
              <p className={styles.detailIntro}>{active.shortLine}</p>

              <ul className={styles.detailList}>
                {active.included.slice(0, 4).map((item) => (
                  <li key={item} className={styles.detailItem}>
                    <span className={styles.detailDot} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className={styles.detailFooter}>
                <span className={styles.detailTime}>
                  Timeline: {active.timeline}
                </span>
                <div className={styles.detailActions}>
                  <Button href={FREE_CHECK_WHATSAPP_URL} variant="primary" size="sm">
                    Get My Free Check
                  </Button>
                  <Link href={`/services/${active.slug}`} className={styles.detailLink}>
                    See details →
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
