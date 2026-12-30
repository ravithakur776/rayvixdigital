"use client";

import React, { useEffect, useRef } from "react";
import { gsap, registerGsap, prefersReducedMotion, MOTION } from "@/lib/motion";

/**
 * GSAP Hero Intro Timeline (< 1.4s total):
 * Eyebrow -> headline lines rise -> gold underline draws ->
 * mascot scales 0.96 -> 1 with gentle feather-fan tilt -> CTAs & meta stagger.
 */
export function HeroMotion({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    registerGsap();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: MOTION.easeEntrance } });

      const eyebrow = el.querySelector("[data-hero='eyebrow']");
      const lines = el.querySelectorAll("[data-hero='line']");
      const underline = el.querySelector("[data-hero='underline']");
      const mascot = el.querySelector("[data-hero='mascot']");
      const desc = el.querySelector("[data-hero='desc']");
      const ctas = el.querySelector("[data-hero='ctas']");
      const meta = el.querySelector("[data-hero='meta']");

      if (eyebrow) {
        tl.fromTo(
          eyebrow,
          { opacity: 0.25, x: -12 },
          { opacity: 1, x: 0, duration: 0.42 },
          0
        );
      }

      if (lines.length) {
        tl.fromTo(
          lines,
          { yPercent: 28, opacity: 0.25 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.65,
            ease: MOTION.easeMask,
            stagger: 0.08,
            clearProps: "transform",
          },
          0.08
        );
      }

      if (underline) {
        tl.fromTo(
          underline,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.45, ease: MOTION.easeMask },
          0.42
        );
      }

      if (mascot) {
        tl.fromTo(
          mascot,
          { scale: 0.96, rotation: -3, opacity: 0.85 },
          {
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 0.82,
            ease: MOTION.easeEntrance,
            clearProps: "transform",
          },
          0.1
        );
      }

      if (desc) {
        tl.fromTo(
          desc,
          { opacity: 0.35, y: 12 },
          { opacity: 1, y: 0, duration: 0.55 },
          0.32
        );
      }

      if (ctas) {
        tl.fromTo(
          ctas,
          { opacity: 0.35, y: 12 },
          { opacity: 1, y: 0, duration: 0.5 },
          0.46
        );
      }

      if (meta) {
        tl.fromTo(
          meta,
          { opacity: 0.35, y: 8 },
          { opacity: 1, y: 0, duration: 0.45 },
          0.6
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return <div ref={ref}>{children}</div>;
}
