import React from "react";
import Link from "next/link";
import styles from "./HomePricing.module.css";

export function HomePricing() {
  return (
    <section className={styles.section} aria-label="Pricing overview">
      <div className="container">
        <div className={styles.header} data-reveal="">
          <p className={styles.eyebrow}>
            <span aria-hidden="true">07</span>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            <span>Pricing</span>
          </p>

          <h2 className={styles.heading}>
            Websites from{" "}
            <span className={styles.priceAccent}>₹15,000</span>. Care plans from{" "}
            <span className={styles.priceAccent}>₹2,999/month</span>.
          </h2>

          <p className={styles.lead}>
            Final price depends on how many pages and features you need. You get
            a clear, written quote before any work begins — no hidden charges.
          </p>
        </div>

        <div className={styles.rows} data-reveal="">
          <div className={styles.row}>
            <span className={styles.rowLabel}>Website Build</span>
            <span className={styles.rowValue}>From ₹15,000</span>
            <p className={styles.rowDesc}>
              Mobile-first website, Google Business setup, WhatsApp contact
              buttons and basic search setup so customers can find and call you.
            </p>
          </div>

          <div className={styles.row}>
            <span className={styles.rowLabel}>Care Plan</span>
            <span className={styles.rowValue}>From ₹2,999/month</span>
            <p className={styles.rowDesc}>
              Hosting checks, content and photo edits, Google profile updates
              and WhatsApp support whenever something needs changing.
            </p>
          </div>

          <div className={styles.row}>
            <span className={styles.rowLabel}>Growth Plan</span>
            <span className={styles.rowValue}>From ₹7,999/month</span>
            <p className={styles.rowDesc}>
              Everything in Care plus ongoing updates, local visibility work and
              monthly enquiry-focused improvements.
            </p>
          </div>
        </div>

        <div className={styles.actionRow} data-reveal="">
          <Link href="/pricing" className={styles.link}>
            See full pricing details →
          </Link>
        </div>
      </div>
    </section>
  );
}
