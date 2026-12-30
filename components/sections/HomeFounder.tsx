import React from "react";
import Image from "next/image";
import styles from "./HomeFounder.module.css";

export function HomeFounder() {
  return (
    <section className={styles.section} aria-label="About the founder">
      <div className="container">
        <div className={styles.grid} data-reveal="">
          {/* Founder Photo */}
          <div className={styles.photoFrame}>
            <Image
              src="/images/ravi-thakur-v2.jpg"
              alt="Ravi Thakur, Founder of Rayvix Digital, Mathura"
              fill
              loading="lazy"
              sizes="(max-width: 900px) 100vw, 420px"
              className={styles.photoImg}
            />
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
                When you message Rayvix Digital, you talk directly to me from
                day one to launch — strategy, design and delivery, with no
                hand-offs and no junior team learning on your budget.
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
