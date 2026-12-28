import React from "react";
import styles from "./CapabilitiesMarquee.module.css";

const CORE_SERVICES = [
  "Custom Web Development",
  "Creative Direction",
  "Brand Identity",
  "AI Automation & Workflows",
  "Digital Systems Structure",
  "Technical & Local SEO",
  "Performance Engineering",
  "High-Converting Content",
  "Growth Marketing Strategy",
];

export function CapabilitiesMarquee() {
  return (
    <section
      className={styles.indexSection}
      aria-label="Studio Capabilities and Core Services"
      data-reveal=""
    >
      <div className={`container ${styles.inner}`}>
        <span className={styles.indexLabel}>Core Services</span>

        <ul className={styles.list}>
          {CORE_SERVICES.map((category, index) => (
            <li key={category} className={styles.item}>
              <span className={styles.itemNumber} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className={styles.itemText}>{category}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
