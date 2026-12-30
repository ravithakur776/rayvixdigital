import React from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <div className={styles.notFoundWrapper}>
      <title>Page Not Found | Rayvix Digital</title>
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.content}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} aria-hidden="true" />
          <span>404 • Page Not Found</span>
        </div>

        <div className={styles.mascotWrap}>
          <Image
            src="/images/mascot-404.webp"
            alt="Rayvix Digital mascot"
            width={640}
            height={702}
            priority
            sizes="(max-width: 639px) 180px, 240px"
            className={styles.mascotImg}
          />
        </div>
        <p className={styles.mascotLine}>
          Looks like this page wandered off — let&apos;s get you back.
        </p>

        <div className={styles.errorNumber}>404</div>

        <h1 className={styles.title}>This page does not exist.</h1>

        <p className={styles.lead}>
          The link you opened may have moved or been removed. Use the links
          below to head back.
        </p>

        {/* 4 Main Links */}
        <div className={styles.pathwaysGrid}>
          <Link href="/" className={styles.pathwayCard}>
            <span className={styles.pathwayNumber}>01</span>
            <span className={styles.pathwayTitle}>Home</span>
            <span className={styles.pathwayDesc}>
              Go back to the homepage.
            </span>
          </Link>

          <Link href="/services" className={styles.pathwayCard}>
            <span className={styles.pathwayNumber}>02</span>
            <span className={styles.pathwayTitle}>Services</span>
            <span className={styles.pathwayDesc}>
              See our 6 practical services.
            </span>
          </Link>

          <Link href="/portfolio" className={styles.pathwayCard}>
            <span className={styles.pathwayNumber}>03</span>
            <span className={styles.pathwayTitle}>Work &amp; Demos</span>
            <span className={styles.pathwayDesc}>
              View our live demo and studio concepts.
            </span>
          </Link>

          <Link href="/contact" className={styles.pathwayCard}>
            <span className={styles.pathwayNumber}>04</span>
            <span className={styles.pathwayTitle}>Contact</span>
            <span className={styles.pathwayDesc}>
              Message us on WhatsApp for a free check.
            </span>
          </Link>
        </div>

        <div>
          <Link href="/" className={styles.ctaHomeLink}>
            <span>Back to Homepage</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2.5 7H11.5M11.5 7L7.5 3M11.5 7L7.5 11"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
