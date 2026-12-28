import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";
import styles from "../privacy/legal.module.css";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Clear project terms, ownership rules and scope guidelines for working with Rayvix Digital.",
  openGraph: {
    title: `Terms of Service | ${SITE_CONFIG.name}`,
    description:
      "Clear project terms, ownership rules and scope guidelines for working with Rayvix Digital.",
    url: `${SITE_CONFIG.url}/terms`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
    images: [{ url: `${SITE_CONFIG.url}/opengraph-image`, width: 1200, height: 630, alt: SITE_CONFIG.name }],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: `${SITE_CONFIG.url}/terms` },
};

export default function TermsOfServicePage() {
  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <Link href="/" className={styles.breadcrumbLink}>Home</Link>
          <span aria-hidden="true">/</span>
          <span>Terms of Service</span>
        </nav>

        <p className={styles.eyebrow}>
          <span className={styles.eyebrowLine} aria-hidden="true" />
          <span>Legal</span>
        </p>
        <h1 className={styles.title}>Terms of Service</h1>
        <p className={styles.updated}>Last updated: December 28, 2026</p>

        <div className={styles.sections}>
          <section className={styles.section}>
            <h2 className={styles.sectionHeading}>1. Written scope before we start</h2>
            <p className={styles.body}>
              Every website, Google Business setup, design or monthly plan is
              agreed in writing first — listing exactly what is included, the
              timeline and the fixed price before work begins.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionHeading}>2. You own your website and accounts</h2>
            <p className={styles.body}>
              Your domain name, website code, Google Business Profile and ad
              accounts remain yours. Once agreed project payments are complete,
              all custom code and design files we created for you are handed over
              with no lock-in fees.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionHeading}>3. Changes and extra requests</h2>
            <p className={styles.body}>
              If you ask for extra pages or features outside the agreed scope, we
              quote the cost and time upfront before doing the work. There are no
              surprise bills.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionHeading}>4. Contact regarding these terms</h2>
            <p className={styles.body}>
              For any questions about these terms, reach out directly through the{" "}
              <Link href="/contact" className={styles.inlineLink}>
                contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
