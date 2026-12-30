"use client";

import React, { useEffect, useRef } from "react";
import { gsap, registerGsap, isDesktopFinePointer, prefersReducedMotion } from "@/lib/motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  strength?: number;
  radius?: number;
  className?: string;
}

/**
 * Desktop-only magnetic wrapper:
 * - When cursor is within `radius` px (default 80px) of the button edge,
 *   translates the outer button toward cursor up to `strength` px (default 12px)
 *   using GSAP quickTo (power3.out).
 * - Inner text moves slightly less (~0.45× relative offset) for tactile depth.
 * - Springs back smoothly when cursor leaves the magnetic field.
 * - Completely disabled on touch devices and prefers-reduced-motion.
 */
export function MagneticButton({
  children,
  strength = 12,
  radius = 80,
  className,
}: MagneticButtonProps) {
  const outerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    if (!outer || !isDesktopFinePointer() || prefersReducedMotion()) return;

    registerGsap();
    // Target inner text/label element so inner text moves slightly less for depth
    const innerContent = outer.querySelector<HTMLElement>("a, button");

    const qx = gsap.quickTo(outer, "x", { duration: 0.35, ease: "power3.out" });
    const qy = gsap.quickTo(outer, "y", { duration: 0.35, ease: "power3.out" });

    // Wrap text nodes visually via subtle counter-offset on the button's child span/text
    const innerSpan =
      innerContent?.querySelector<HTMLElement>("span") || innerContent;
    const iqX =
      innerSpan && innerSpan !== outer
        ? gsap.quickTo(innerSpan, "x", { duration: 0.38, ease: "power3.out" })
        : null;
    const iqY =
      innerSpan && innerSpan !== outer
        ? gsap.quickTo(innerSpan, "y", { duration: 0.38, ease: "power3.out" })
        : null;

    let active = false;

    const reset = () => {
      if (!active) return;
      active = false;
      gsap.to(outer, {
        x: 0,
        y: 0,
        duration: 0.65,
        ease: "elastic.out(1, 0.45)",
        overwrite: "auto",
      });
      if (innerSpan && innerSpan !== outer) {
        gsap.to(innerSpan, {
          x: 0,
          y: 0,
          duration: 0.65,
          ease: "elastic.out(1, 0.45)",
          overwrite: "auto",
        });
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = outer.getBoundingClientRect();

      // Closest point on the button rectangle to the cursor
      const clampedX = Math.max(rect.left, Math.min(e.clientX, rect.right));
      const clampedY = Math.max(rect.top, Math.min(e.clientY, rect.bottom));
      const dist = Math.hypot(e.clientX - clampedX, e.clientY - clampedY);

      if (dist <= radius) {
        active = true;
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const maxReachX = rect.width / 2 + radius;
        const maxReachY = rect.height / 2 + radius;
        const tx = Math.max(-strength, Math.min(strength, (dx / Math.max(maxReachX, 1)) * strength));
        const ty = Math.max(-strength, Math.min(strength, (dy / Math.max(maxReachY, 1)) * strength));

        qx(tx);
        qy(ty);
        // Inner text moves slightly less (~65% net displacement = -35% relative offset)
        iqX?.(-tx * 0.35);
        iqY?.(-ty * 0.35);
      } else {
        reset();
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", reset);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", reset);
    };
  }, [strength, radius]);

  return (
    <div
      ref={outerRef}
      className={className}
      data-magnetic=""
      style={{ display: "inline-flex", willChange: "transform" }}
    >
      {children}
    </div>
  );
}
