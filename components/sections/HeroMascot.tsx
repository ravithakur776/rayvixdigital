"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import styles from "./HeroMascot.module.css";

/**
 * Living Mascot:
 * - Idle breathing float + periodic subtle blink/glint pulse
 * - Desktop: head leans gently toward cursor
 * - Wing wave / happy bounce when hovering the hero's primary CTA
 * - Plumage subtly tuned toward brand maroon & gold
 * - Static fallback under prefers-reduced-motion
 */
export function HeroMascot() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (prefersReduced || !isFinePointer) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;

    const apply = () => {
      rafId = 0;
      el.style.setProperty("--mx", `${targetX.toFixed(2)}px`);
      el.style.setProperty("--my", `${targetY.toFixed(2)}px`);
      el.style.setProperty("--mr", `${(targetX * 0.28).toFixed(2)}deg`);
    };

    const onMove = (e: PointerEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const nx = (e.clientX - cx) / Math.max(cx, 1);
      const ny = (e.clientY - cy) / Math.max(cy, 1);
      targetX = Math.max(-1, Math.min(1, nx)) * 12;
      targetY = Math.max(-1, Math.min(1, ny)) * 7;
      if (!rafId) rafId = window.requestAnimationFrame(apply);
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = window.requestAnimationFrame(apply);
    };

    // Wave trigger when hovering hero primary CTA button
    const ctaBtn = document.querySelector("[data-hero='ctas'] a");
    const waveOn = () => el.setAttribute("data-wave", "true");
    const waveOff = () => el.setAttribute("data-wave", "false");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    ctaBtn?.addEventListener("pointerenter", waveOn);
    ctaBtn?.addEventListener("pointerleave", waveOff);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      ctaBtn?.removeEventListener("pointerenter", waveOn);
      ctaBtn?.removeEventListener("pointerleave", waveOff);
    };
  }, []);

  return (
    <div ref={wrapRef} className={styles.stage}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.leanLayer}>
        <div className={styles.waveLayer}>
          <div className={styles.floatLayer}>
            <Image
              src="/images/mascot-hero.webp"
              alt="Rayvix Digital mascot"
              width={720}
              height={821}
              priority
              fetchPriority="high"
              sizes="(max-width: 639px) 220px, (max-width: 1023px) 290px, 410px"
              className={styles.img}
            />
            {/* Subtle periodic eye-blink glint overlay */}
            <span className={styles.blinkBand} aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}
