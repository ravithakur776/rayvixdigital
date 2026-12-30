import React from "react";
import styles from "./ServicesMarquee.module.css";

const ITEMS = ["Branding", "Websites", "Google Profile", "Reels", "Ads"];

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
                  <span className={styles.dot} aria-hidden="true">
                    •
                  </span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
