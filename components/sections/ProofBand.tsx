import React from "react";
import styles from "./ProofBand.module.css";

const PROOF_ITEMS = [
  "2 live client sites",
  "Mathura-based",
  "Hindi & English support",
  "Prices in writing",
];

export function ProofBand() {
  return (
    <div className={styles.band} aria-label="Studio facts">
      <div className="container">
        <ul className={styles.list}>
          {PROOF_ITEMS.map((item, idx) => (
            <React.Fragment key={item}>
              <li className={styles.item}>{item}</li>
              {idx < PROOF_ITEMS.length - 1 && (
                <li className={styles.sep} aria-hidden="true">
                  ·
                </li>
              )}
            </React.Fragment>
          ))}
        </ul>
      </div>
    </div>
  );
}
