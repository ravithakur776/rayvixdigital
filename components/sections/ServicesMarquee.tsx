"use client";

import React, { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, registerGsap, prefersReducedMotion } from "@/lib/motion";
import styles from "./ServicesMarquee.module.css";

const ITEMS = ["Branding", "Websites", "Google Profile", "Reels", "Ads"];

function FeatherSeparator() {
  return (
    <svg
      className={styles.feather}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 2C8.5 6 7 10.5 7 14c0 2.8 2.2 5 5 5s5-2.2 5-5c0-3.5-1.5-8-5-12Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M12 19v3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12.5" r="2.1" fill="currentColor" />
    </svg>
  );
}

/**
 * Scroll-velocity reactive services marquee.
 * Speed & subtle skew respond to scroll velocity and settle back smoothly.
 */
export function ServicesMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const strip = stripRef.current;
    if (!track || !strip || prefersReducedMotion()) return;
    registerGsap();

    const tween = gsap.to(track, {
      xPercent: -50,
      duration: 28,
      ease: "none",
      repeat: -1,
    });

    const clampSkew = gsap.utils.clamp(-4, 4);
    const clampScale = gsap.utils.clamp(1, 3.6);
    let settleTimer: number | undefined;

    const trigger = ScrollTrigger.create({
      onUpdate: (self) => {
        const vel = self.getVelocity();
        const absVel = Math.abs(vel);
        if (absVel < 40) return;

        const targetScale = clampScale(1 + absVel / 650);
        const targetSkew = clampSkew((vel / 450) * -1);

        gsap.to(tween, { timeScale: targetScale, duration: 0.18, overwrite: "auto" });
        gsap.to(track, { skewX: targetSkew, duration: 0.18, overwrite: "auto" });

        if (settleTimer) window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(() => {
          gsap.to(tween, { timeScale: 1, duration: 0.65, ease: "power3.out" });
          gsap.to(track, { skewX: 0, duration: 0.65, ease: "power3.out" });
        }, 140);
      },
    });

    const pause = () => tween.pause();
    const play = () => tween.play();
    strip.addEventListener("pointerenter", pause);
    strip.addEventListener("pointerleave", play);
    strip.addEventListener("touchstart", pause, { passive: true });
    strip.addEventListener("touchend", play, { passive: true });

    return () => {
      if (settleTimer) window.clearTimeout(settleTimer);
      trigger.kill();
      tween.kill();
      strip.removeEventListener("pointerenter", pause);
      strip.removeEventListener("pointerleave", play);
      strip.removeEventListener("touchstart", pause);
      strip.removeEventListener("touchend", play);
    };
  }, []);

  return (
    <div ref={stripRef} className={styles.strip} aria-label="Services overview">
      <div className={styles.viewport}>
        <div ref={trackRef} className={styles.track}>
          {[0, 1, 2, 3].map((copy) => (
            <div
              key={copy}
              className={styles.group}
              aria-hidden={copy > 0 ? "true" : undefined}
            >
              {ITEMS.map((item) => (
                <React.Fragment key={`${copy}-${item}`}>
                  <span className={styles.item}>{item}</span>
                  <FeatherSeparator />
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
