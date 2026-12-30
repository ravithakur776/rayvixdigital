/* ============================================================
   RAYVIX DIGITAL — Shared GSAP Motion Language
   One cohesive easing & utility module for the entire site.
   ============================================================ */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";

export const MOTION = {
  easeEntrance: "power3.out",
  easeMask: "expo.out",
  easeSpring: "back.out(1.6)",
  easeMagnetic: "elastic.out(1, 0.45)",
  durationEntrance: 0.9,
  durationMask: 0.85,
} as const;

let registered = false;

export function registerGsap() {
  if (typeof window === "undefined" || registered) return;
  gsap.registerPlugin(ScrollTrigger, Flip);
  registered = true;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isDesktopFinePointer(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(
    "(hover: hover) and (pointer: fine) and (min-width: 1024px)"
  ).matches;
}

export { gsap, ScrollTrigger, Flip };
