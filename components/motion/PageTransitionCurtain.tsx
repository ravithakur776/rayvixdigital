"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { prefersReducedMotion } from "@/lib/motion";
import styles from "./PageTransitionCurtain.module.css";

function labelFromPath(path: string): string {
  const clean = path.split("?")[0].split("#")[0];
  if (!clean || clean === "/") return "HOME";
  const seg = clean.split("/").filter(Boolean)[0] || "HOME";
  if (seg === "insights") return "GUIDES";
  return seg.toUpperCase();
}

/**
 * 500ms maroon curtain wipe with RV monogram + destination label on route changes.
 * Back/forward navigation works natively. Falls back to simple fade on reduced motion.
 */
export function PageTransitionCurtain() {
  const pathname = usePathname();
  const prevPathRef = useRef<string>(pathname);
  const [wipeLabel, setWipeLabel] = useState<string | null>(null);

  useEffect(() => {
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    if (prefersReducedMotion()) return;

    const label = labelFromPath(pathname);
    const startTimer = window.setTimeout(() => setWipeLabel(label), 0);
    const endTimer = window.setTimeout(() => setWipeLabel(null), 520);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(endTimer);
    };
  }, [pathname]);

  if (!wipeLabel) return null;

  return (
    <div key={pathname} className={styles.curtain} aria-hidden="true">
      <div className={styles.inner}>
        <span className={styles.monogram}>RV</span>
        <span className={styles.label}>{wipeLabel}</span>
      </div>
    </div>
  );
}
