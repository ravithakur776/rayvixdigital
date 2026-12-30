"use client";

import React, { useEffect, useRef } from "react";
import { gsap, isDesktopFinePointer, prefersReducedMotion, MOTION } from "@/lib/motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Desktop-only magnetic wrapper pulling the child up to `strength` px
 * toward the cursor and springing back on leave.
 */
export function MagneticButton({
  children,
  strength = 12,
  className,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !isDesktopFinePointer() || prefersReducedMotion()) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = el.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      const x = Math.max(-strength, Math.min(strength, dx * 0.28));
      const y = Math.max(-strength, Math.min(strength, dy * 0.28));

      gsap.to(el, {
        x,
        y,
        duration: 0.25,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const onLeave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.55,
        ease: MOTION.easeMagnetic,
        overwrite: "auto",
      });
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [strength]);

  return (
    <div ref={ref} className={className} style={{ display: "inline-flex" }}>
      {children}
    </div>
  );
}
