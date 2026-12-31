"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, registerGsap, isDesktopFinePointer, prefersReducedMotion } from "@/lib/motion";

/**
 * Desktop-only Lenis smooth scroll synced cleanly to GSAP's ticker & ScrollTrigger.
 * Disabled automatically on touch devices, mobile, and prefers-reduced-motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (!isDesktopFinePointer() || prefersReducedMotion()) return;
    registerGsap();

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
