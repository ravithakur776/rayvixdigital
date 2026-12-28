import React from "react";
import styles from "./HomeProcess.module.css";

const STEPS = [
  {
    number: "01",
    title: "Free check",
    description:
      "Send us your business name or Google Maps link. We look at what customers see today and tell you plainly what is missing.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We agree on what to build, the exact timeline and a fixed price in writing before you pay anything to start.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "We design and build your pages for mobile phones first, send you simple preview links, and update anything you want changed.",
  },
  {
    number: "04",
    title: "Grow",
    description:
      "We put your site live, connect WhatsApp and Google Maps, and keep things updated so enquiries stay steady.",
  },
];

export function HomeProcess() {
  return (
    <section className={styles.section} aria-label="How it works">
      <div className="container">
        <div className={styles.header} data-reveal="">
          <p className={styles.eyebrow}>
            <span aria-hidden="true">04</span>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            <span>How It Works</span>
          </p>
          <h2 className={styles.heading}>Four clear steps. No surprises.</h2>
        </div>

        <div className={styles.grid} data-reveal="">
          {STEPS.map((step) => (
            <article key={step.number} className={styles.step}>
              <span className={styles.number}>{step.number}</span>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.description}>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
