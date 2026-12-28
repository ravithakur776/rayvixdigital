import React from "react";
import styles from "./HomeFounder.module.css";

export function HomeFounder() {
  return (
    <section className={styles.section} aria-label="About the founder">
      <div className="container">
        <div className={styles.grid} data-reveal="">
          {/* Founder Photo Placeholder */}
          <div
            className={styles.photoPlaceholder}
            role="img"
            aria-label="Founder photo placeholder — Ravi Thakur"
          >
            <div className={styles.photoTop} aria-hidden="true">
              <span>PORTRAIT / 4:5</span>
              <span>MATHURA</span>
            </div>

            <div className={styles.photoCenter} aria-hidden="true">
              <span className={styles.initials}>RT</span>
              <span className={styles.photoRule} />
              <span className={styles.photoLabel}>Photo Placeholder</span>
              <span className={styles.photoHint}>
                Replace with a clear portrait of Ravi Thakur
              </span>
            </div>

            <div className={styles.photoBottom} aria-hidden="true">
              <span>Ravi Thakur · Founder</span>
            </div>
          </div>

          {/* Story */}
          <div className={styles.copy}>
            <p className={styles.eyebrow}>
              <span aria-hidden="true">06</span>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              <span>Founder</span>
            </p>

            <h2 className={styles.heading}>Ravi Thakur, Founder</h2>
            <p className={styles.location}>Based in Mathura, Uttar Pradesh</p>

            <div className={styles.story}>
              <p>
                I started Rayvix Digital because too many good clinics, coaching
                centres and local businesses lose customers simply because they
                look hard to find or outdated online.
              </p>
              <p>
                When you message us, you talk directly with me from day one to
                launch — no sales team, no junior handoffs and no confusing
                technical talk.
              </p>
              <p>
                I work with owners in Mathura, Agra and Noida who want straight
                answers, honest pricing and a website that actually brings in
                calls.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
