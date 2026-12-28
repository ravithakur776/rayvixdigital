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
        <div className={styles.headerGrid} data-reveal="">
          <div>
            <p className={styles.eyebrow}>
              <span aria-hidden="true">02</span>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              <span>The Problem</span>
            </p>
            <h2 className={styles.heading}>
              Your shop is good. Online, nobody can see it.
            </h2>
          </div>

          <p className={styles.lead}>
            Most customers check Google before they ever pick up the phone or
            walk through your door. Right now, three simple gaps usually cost
            you enquiries every week.
          </p>
        </div>

        <div className={styles.list}>
          {PROBLEMS.map((item) => (
            <article key={item.number} className={styles.row} data-reveal="">
              <span className={styles.number} aria-hidden="true">
                {item.number}
              </span>
              <h3 className={styles.rowTitle}>{item.title}</h3>
              <p className={styles.rowDescription}>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
