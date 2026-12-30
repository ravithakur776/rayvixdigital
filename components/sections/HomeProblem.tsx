import React from "react";
import styles from "./HomeProblem.module.css";

const PROBLEMS = [
  {
    number: "01",
    title: "Not on Google Maps",
    description:
      "When someone nearby searches for a clinic, coaching class or shop, they check Google Maps first. If your listing is missing or incomplete, they never see you.",
  },
  {
    number: "02",
    title: "No reviews",
    description:
      "Good work does not speak for itself online. A profile with zero or old reviews makes people hesitate and call the next option on the list.",
  },
  {
    number: "03",
    title: "Competitor looks bigger online",
    description:
      "Even if your service is better, a competitor with a clean website, active photos and clear contact buttons wins the trust — and the phone call.",
  },
];

export function HomeProblem() {
  return (
    <section
      className={styles.section}
      aria-label="Common problems local businesses face online"
    >
      <div className="container">
        <div className={styles.split}>
          {/* Left Headline + Dim Mock Google Listing ("Before" visual) */}
          <div className={styles.leftCol} data-reveal="">
            <p className={styles.eyebrow}>
              <span aria-hidden="true">02</span>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              <span>The Problem</span>
            </p>
            <h2 className={styles.heading}>
              Your shop is good. Online, nobody can see it.
            </h2>
            <p className={styles.lead}>
              Most customers check Google before they ever pick up the phone or
              walk through your door. Right now, three simple gaps usually cost
              you enquiries every week.
            </p>

            {/* Dim Mock Google Listing Visual */}
            <div
              className={styles.mockCard}
              role="img"
              aria-label="Example of an incomplete Google listing with no reviews and missing website link"
            >
              <div className={styles.mockTop}>
                <span className={styles.mockPin} aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span className={styles.mockBadge}>BEFORE · UNLISTED LOOK</span>
              </div>

              <p className={styles.mockName}>Your Business Name</p>

              <div className={styles.mockStarsRow}>
                <div className={styles.mockStars} aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <span className={styles.mockNoReviews}>No reviews</span>
              </div>

              <div className={styles.mockMeta}>
                <span className={styles.mockLineShort} />
                <span className={styles.mockLineLong} />
              </div>

              <div className={styles.mockActions}>
                <span className={styles.mockDisabledBtn}>No website</span>
                <span className={styles.mockDisabledBtn}>Hours missing</span>
                <span className={styles.mockDisabledBtn}>0 photos</span>
              </div>
            </div>
          </div>

          {/* Right "Before" Cards with faint maroon edge */}
          <div className={styles.cards}>
            {PROBLEMS.map((item) => (
              <article key={item.number} className={styles.card} data-reveal="">
                <span className={styles.number} aria-hidden="true">
                  {item.number}
                </span>
                <div>
                  <h3 className={styles.rowTitle}>{item.title}</h3>
                  <p className={styles.rowDescription}>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
