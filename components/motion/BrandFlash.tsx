"use client";

import React, { useEffect, useState } from "react";
import styles from "./BrandFlash.module.css";

const FLASH_KEY = "rayvix_brand_flash_seen";

/**
 * First-visit-only RV monogram + gold line sweep flash (max 600ms, skippable).
 * Disabled cleanly on prefers-reduced-motion.
 */
export function BrandFlash() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    try {
      if (window.sessionStorage.getItem(FLASH_KEY) === "1") return;
      window.sessionStorage.setItem(FLASH_KEY, "1");
    } catch {
      return;
    }

    const showTimer = window.setTimeout(() => setVisible(true), 0);
    const hideTimer = window.setTimeout(() => setVisible(false), 580);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={styles.overlay}
      role="presentation"
      onClick={() => setVisible(false)}
      onKeyDown={() => setVisible(false)}
      tabIndex={-1}
      aria-label="Skip intro"
    >
      <div className={styles.center}>
        <span className={styles.monogram}>RV</span>
        <span className={styles.lineWrap}>
          <span className={styles.line} />
        </span>
      </div>
    </div>
  );
}
