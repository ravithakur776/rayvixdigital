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
 * Desktop (>= 1024px): reliable GSAP horizontal pin showing all 4 steps
 * fully in sequence with a filling gold progress line and zero clipped cards
 * or trailing empty gap.
 * Mobile (< 1024px): clean vertical stack with downward-drawing gold line (no pin).
 */
export function HomeProcess() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const horizProgressRef = useRef<HTMLDivElement>(null);
  const vertFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const hProgress = horizProgressRef.current;
    const vFill = vertFillRef.current;
    if (!section || !viewport || !track) return;

    if (prefersReducedMotion()) {
      if (hProgress) hProgress.style.transform = "scaleX(1)";
      if (vFill) vFill.style.transform = "scaleY(1)";
      return;
    }

    registerGsap();
    const mm = gsap.matchMedia();

    // Desktop horizontal pin with exact viewport-relative travel distance
    mm.add("(min-width: 1024px)", () => {
      const getTravel = () => {
        const lastCard = track.lastElementChild as HTMLElement | null;
        if (!lastCard) return 0;
        const curX = Number(gsap.getProperty(track, "x")) || 0;
        const naturalRight = lastCard.getBoundingClientRect().right - curX;
        return Math.max(0, Math.ceil(naturalRight - window.innerWidth + 56));
      };

      gsap.set(track, { x: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.max(400, getTravel())}`,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 0.4,
          invalidateOnRefresh: true,
        },
      });

      tl.to(track, { x: () => -getTravel(), ease: "none" }, 0);

      if (hProgress) {
        tl.fromTo(
          hProgress,
          { scaleX: 0.1 },
          { scaleX: 1, ease: "none" },
          0
        );
      }

      const numerals = track.querySelectorAll("[data-numeral]");
      numerals.forEach((num) => {
        tl.fromTo(num, { y: -12 }, { y: 12, ease: "none" }, 0);
      });

      const refresh = () => ScrollTrigger.refresh();
      document.fonts?.ready?.then(refresh);
      const t = window.setTimeout(refresh, 300);
      return () => {
        window.clearTimeout(t);
      };
    });

    // Mobile vertical gold line draw (no pin)
    mm.add("(max-width: 1023px)", () => {
      if (!vFill) return;
      ScrollTrigger.create({
        trigger: section,
        start: "top 75%",
        end: "bottom 75%",
        scrub: 0.35,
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

      {/* Horizontal viewport on desktop, vertical timeline on mobile */}
      <div ref={viewportRef} className={styles.trackViewport}>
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
