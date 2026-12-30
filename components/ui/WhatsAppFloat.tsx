"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./WhatsAppFloat.module.css";

const WHATSAPP_URL =
  "https://wa.me/919528395833?text=Namaste,+mujhe+free+online+presence+check+chahiye";
const BUBBLE_SESSION_KEY = "rayvix_wa_bubble_shown";

export function WhatsAppFloat() {
  const [bubbleOpen, setBubbleOpen] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(BUBBLE_SESSION_KEY) === "1") {
        return;
      }
    } catch {
      // Ignore storage access errors in private browsing
    }

    let hideTimer: number | undefined;

    const showTimer = window.setTimeout(() => {
      setBubbleOpen(true);
      try {
        window.sessionStorage.setItem(BUBBLE_SESSION_KEY, "1");
      } catch {
        // Ignore storage access errors
      }
      hideTimer = window.setTimeout(() => setBubbleOpen(false), 5500);
    }, 4000);

    return () => {
      window.clearTimeout(showTimer);
      if (hideTimer) window.clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div className={styles.dock}>
      {bubbleOpen && (
        <div className={styles.bubbleWrap} role="status" aria-live="polite">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.bubble}
          >
            Free check chahiye?
          </a>
          <button
            type="button"
            onClick={() => setBubbleOpen(false)}
            className={styles.bubbleClose}
            aria-label="Dismiss message"
          >
            ×
          </button>
        </div>
      )}

      <div className={styles.buttonWrap}>
        {/* Full peacock head badge sitting cleanly above the button */}
        <span className={styles.mascotPeek} aria-hidden="true">
          <Image
            src="/images/mascot-peek-v2.webp"
            alt="Rayvix Digital mascot"
            width={120}
            height={120}
            sizes="60px"
            className={styles.mascotImg}
          />
        </span>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.floatButton}
          aria-label="Chat on WhatsApp for a free online presence check"
        >
          <svg
            className={styles.icon}
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.96L0 24l6.31-1.65a11.87 11.87 0 0 0 5.75 1.47h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.44ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.23-.37a9.86 9.86 0 0 1-1.51-5.27c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.91 9.89Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.07c.15.2 2.09 3.2 5.07 4.48.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
          </svg>
          <span className={styles.label}>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
