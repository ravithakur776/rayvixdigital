"use client";

import React, { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, registerGsap, prefersReducedMotion } from "@/lib/motion";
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

/**
 * Desktop: horizontal pinned scroll across the 4 steps with gold progress line
 * and oversized numeral parallax.
 * Mobile: clean vertical stack with vertical gold line drawing downward (no pin).
 */
export function HomeProcess() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const horizProgressRef = useRef<HTMLDivElement>(null);
  const vertFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const hProgress = horizProgressRef.current;
    const vFill = vertFillRef.current;
    if (!section || !track) return;

    if (prefersReducedMotion()) {
      if (hProgress) hProgress.style.transform = "scaleX(1)";
      if (vFill) vFill.style.transform = "scaleY(1)";
      return;
    }

    registerGsap();
    const mm = gsap.matchMedia();

    // Desktop horizontal pin
    mm.add("(min-width: 1024px)", () => {
      const getScrollDist = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 120);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getScrollDist()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      tl.to(track, { x: () => -getScrollDist(), ease: "none" }, 0);

      if (hProgress) {
        tl.fromTo(
          hProgress,
          { scaleX: 0.12 },
          { scaleX: 1, ease: "none" },
          0
        );
      }

      const numerals = track.querySelectorAll("[data-numeral]");
      numerals.forEach((num) => {
        tl.fromTo(num, { yPercent: -10 }, { yPercent: 12, ease: "none" }, 0);
      });
    });

    // Mobile vertical gold line draw
    mm.add("(max-width: 1023px)", () => {
      if (!vFill) return;
      ScrollTrigger.create({
        trigger: section,
        start: "top 75%",
        end: "bottom 75%",
        scrub: 0.4,
        onUpdate: (self) => {
          vFill.style.transform = `scaleY(${Math.max(0.08, self.progress).toFixed(3)})`;
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} aria-label="How it works">
      <div className="container">
        <div className={styles.header}>
          <p className={styles.eyebrow}>
            <span aria-hidden="true">04</span>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            <span>How It Works</span>
          </p>
          <h2 className={styles.heading}>Four clear steps. No surprises.</h2>

          {/* Desktop horizontal gold progress line */}
          <div className={styles.horizTrack} aria-hidden="true">
            <div ref={horizProgressRef} className={styles.horizFill} />
          </div>
        </div>
      </div>

      {/* Horizontal track on desktop, vertical timeline on mobile */}
      <div className={styles.trackViewport}>
        <div className={styles.vertRail} aria-hidden="true">
          <div ref={vertFillRef} className={styles.vertFill} />
        </div>

        <div ref={trackRef} className={styles.track}>
          {STEPS.map((step) => (
            <article key={step.number} className={styles.card}>
              <span className={styles.bigNumeral} data-numeral="true" aria-hidden="true">
                {step.number}
              </span>
              <span className={styles.stepTag}>Step {step.number}</span>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.description}>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
