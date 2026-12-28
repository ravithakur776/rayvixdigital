import React from "react";
import styles from "./CapabilitiesMarquee.module.css";

const DISCIPLINES = [
  "Bespoke Web Development",
  "Creative Direction",
  "Brand Identity",
  "AI Automation & Workflows",
  "Digital Systems Architecture",
  "Technical & Local SEO",
  "Performance Engineering",
  "High-Converting Content",
  "Growth Marketing Strategy",
];

export function CapabilitiesMarquee() {
  return (
    <section
      className={styles.indexSection}
      aria-label="Studio Capabilities and Core Disciplines"
      data-reveal=""
    >
      <div className={`container ${styles.inner}`}>
        <span className={styles.indexLabel}>Core Disciplines</span>

        <ul className={styles.list}>
          {DISCIPLINES.map((discipline, index) => (
            <li key={discipline} className={styles.item}>
              <span className={styles.itemNumber} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className={styles.itemText}>{discipline}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
