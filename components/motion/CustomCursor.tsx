"use client";

import React, { useEffect, useRef } from "react";
import { gsap, isDesktopFinePointer, prefersReducedMotion } from "@/lib/motion";
import styles from "./CustomCursor.module.css";

/**
 * Desktop-only custom cursor accent (native cursor stays visible).
 * Gold dot + trailing ring that expands with "VIEW" on portfolio cards
 * and "OPEN" on articles. Automatically disabled on touch / reduced motion.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;
    if (!isDesktopFinePointer() || prefersReducedMotion()) return;

    const dotX = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power2.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power2.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.28, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.28, ease: "power3.out" });

    let visible = false;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!visible) {
        visible = true;
        dot.dataset.visible = "true";
        ring.dataset.visible = "true";
      }
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorHost = target?.closest<HTMLElement>("[data-cursor]");
      const mode = cursorHost?.dataset.cursor || "";

      if (mode) {
        ring.dataset.mode = "active";
        label.textContent = mode;
      } else {
        ring.dataset.mode = "";
        label.textContent = "";
      }
    };

    const onLeave = () => {
      visible = false;
      dot.dataset.visible = "false";
      ring.dataset.visible = "false";
      ring.dataset.mode = "";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className={styles.dot} aria-hidden="true" />
      <div ref={ringRef} className={styles.ring} aria-hidden="true">
        <span ref={labelRef} className={styles.label} />
      </div>
    </>
  );
}
