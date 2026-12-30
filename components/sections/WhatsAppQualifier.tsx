"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./WhatsAppQualifier.module.css";

const BUSINESS_TYPES = ["Clinic", "Coaching", "Shop", "Hotel", "Other"] as const;
const NEED_OPTIONS = ["Website", "Google Profile", "Reels", "Ads"] as const;

interface WhatsAppQualifierProps {
  compact?: boolean;
}

/**
 * Zero-backend qualifying micro-form:
 * Business-type chips + Need chips -> builds a prefilled WhatsApp link.
 */
export function WhatsAppQualifier({ compact = false }: WhatsAppQualifierProps) {
  const [bizType, setBizType] = useState<string>("Coaching");
  const [need, setNeed] = useState<string>("Website");
  const [hint, setHint] = useState<boolean>(false);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const message = `Namaste Ravi, mere paas ek ${bizType} business hai. Mujhe ${need} ke liye free online presence check aur quote chahiye.`;
  const waHref = `https://wa.me/919528395833?text=${encodeURIComponent(message)}`;

  const handleSelect = (setter: (v: string) => void, val: string) => {
    setter(val);
    setHint(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setHint(false), 1200);
  };

  return (
    <div className={`${styles.wrap} ${compact ? styles.compact : ""}`}>
      <div className={styles.group}>
        <span className={styles.label}>01 · Business Type</span>
        <div className={styles.chips} role="group" aria-label="Select business type">
          {BUSINESS_TYPES.map((item) => {
            const active = bizType === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelect(setBizType, item)}
                className={`${styles.chip} ${active ? styles.chipActive : ""}`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.group}>
        <span className={styles.label}>02 · What You Need</span>
        <div className={styles.chips} role="group" aria-label="Select what you need">
          {NEED_OPTIONS.map((item) => {
            const active = need === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelect(setNeed, item)}
                className={`${styles.chip} ${active ? styles.chipActive : ""}`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.actionRow}>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.sendBtn} ${hint ? styles.sendPulse : ""}`}
        >
          <span>Send {bizType} · {need} Enquiry on WhatsApp</span>
          <span aria-hidden="true">↗</span>
        </a>
        <p className={styles.promise}>
          Replies on WhatsApp · 9am–9pm · Hindi &amp; English
        </p>
      </div>
    </div>
  );
}
