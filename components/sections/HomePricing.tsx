import React from "react";
import Link from "next/link";
import { CountUp } from "@/components/ui/CountUp";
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
            <span className={styles.priceAccent}>
              <CountUp value={15000} prefix="₹" />
            </span>
            . Care plans from{" "}
            <span className={styles.priceAccent}>
              <CountUp value={2999} prefix="₹" suffix="/month" />
            </span>
            .
          </h2>

          <p className={styles.lead}>
            Final price depends on how many pages and features you need. You get
            a clear, written quote before any work begins — no hidden charges.
          </p>
        </div>

        <div className={styles.rows} data-reveal="">
          <div className={styles.row}>
            <span className={styles.rowLabel}>Website Build</span>
            <span className={styles.rowValue}>
              From <CountUp value={15000} prefix="₹" />
            </span>
            <p className={styles.rowDesc}>
              Mobile-first website, Google Business setup, WhatsApp contact
              buttons and basic search setup so customers can find and call you.
            </p>
          </div>

          <div className={styles.row}>
            <span className={styles.rowLabel}>Care Plan</span>
            <span className={styles.rowValue}>
              From <CountUp value={2999} prefix="₹" suffix="/month" />
            </span>
            <p className={styles.rowDesc}>
              Hosting checks, content and photo edits, Google profile updates
              and WhatsApp support whenever something needs changing.
            </p>
          </div>

          <div className={styles.row}>
            <span className={styles.rowLabel}>Growth Plan</span>
            <span className={styles.rowValue}>
              From <CountUp value={7999} prefix="₹" suffix="/month" />
            </span>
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
