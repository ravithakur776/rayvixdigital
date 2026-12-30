import React from "react";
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

export function ServicesMarquee() {
  return (
    <div className={styles.strip} aria-label="Services overview">
      <div className={styles.viewport}>
        <div className={styles.track}>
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
