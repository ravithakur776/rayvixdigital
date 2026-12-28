import React from "react";
import Link from "next/link";
import styles from "./StudioManifesto.module.css";

export function StudioManifesto() {
  return (
    <section className={styles.manifestoSection} aria-label="Studio Manifesto">
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.badge}>
            <span className={styles.badgeDot} aria-hidden="true" />
            <span>The Rayvix Manifesto</span>
          </div>

          <h2 className={styles.quoteTitle}>
            “We believe digital presence is not an expense—it is the{" "}
            <span className={styles.quoteHighlight}>
              highest-leverage asset
            </span>{" "}
            a modern business can build.”
          </h2>

          <p className={styles.leadText}>
            Growing businesses do not fail from a lack of digital effort—they
            struggle with generic execution. We craft bespoke digital platforms
            where refined aesthetics meet clean, dependable software architecture.
          </p>
        </div>

        <div className={styles.pillarsGrid}>
          <div className={styles.pillarCard}>
            <div className={styles.pillarNumber}>01</div>
            <h3 className={styles.pillarTitle}>Clean Architecture</h3>
            <p className={styles.pillarDescription}>
              Hand-crafted code built with Next.js and modern CSS. No bloated site
              builders or fragile third-party themes—just clean, reliable, and
              maintainable software.
            </p>
          </div>

          <div className={styles.pillarCard}>
            <div className={styles.pillarNumber}>02</div>
            <h3 className={styles.pillarTitle}>Long-Term Value</h3>
            <p className={styles.pillarDescription}>
              Every digital asset is built to strengthen your brand reputation,
              support organic discovery, and provide enduring value for your
              business.
            </p>
          </div>

          <div className={styles.pillarCard}>
            <div className={styles.pillarNumber}>03</div>
            <h3 className={styles.pillarTitle}>Principal-Led Focus</h3>
            <p className={styles.pillarDescription}>
              We focus on a limited number of collaborative engagements at a time,
              ensuring close attention to detail, transparent communication, and
              dedicated craftsmanship.
            </p>
          </div>
        </div>

        <div className={styles.actions}>
          <Link href="/about" className={styles.primaryLink}>
            Explore Our Studio Philosophy
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
          <Link href="/contact" className={styles.secondaryLink}>
            Discuss Your Project
          </Link>
        </div>
      </div>
    </section>
  );
}
