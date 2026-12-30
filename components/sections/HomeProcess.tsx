"use client";

import React, { useEffect, useRef } from "react";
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
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    const fill = lineFillRef.current;
    if (!timeline || !fill) return;

    const rows = Array.from(
      timeline.querySelectorAll<HTMLElement>("[data-step-idx]")
    );

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      fill.style.transform = "scaleY(1)";
      rows.forEach((r) => r.setAttribute("data-lit", "true"));
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const rect = timeline.getBoundingClientRect();
      const trigger = window.innerHeight * 0.72;
      const raw = (trigger - rect.top) / Math.max(rect.height, 1);
      const clamped = Math.max(0.08, Math.min(1, raw));
      fill.style.transform = `scaleY(${clamped.toFixed(3)})`;

      rows.forEach((row, i) => {
        row.setAttribute(
          "data-lit",
          clamped >= i / STEPS.length + 0.08 ? "true" : "false"
        );
      });
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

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

        <div ref={timelineRef} className={styles.timeline}>
          {/* Static subtle rail + self-drawing gold progress line */}
          <div className={styles.rail} aria-hidden="true">
            <div ref={lineFillRef} className={styles.railFill} />
          </div>

          {STEPS.map((step, idx) => {
            const isRight = idx % 2 === 1;
            return (
              <div
                key={step.number}
                data-step-idx={idx}
                data-lit={idx === 0 ? "true" : "false"}
                className={`${styles.row} ${
                  isRight ? styles.rowRight : styles.rowLeft
                }`}
                data-reveal=""
              >
                <div className={styles.node} aria-hidden="true">
                  <span>{step.number}</span>
                </div>

                <article className={styles.card}>
                  <span className={styles.stepTag}>Step {step.number}</span>
                  <h3 className={styles.title}>{step.title}</h3>
                  <p className={styles.description}>{step.description}</p>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
