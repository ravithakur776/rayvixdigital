import React from "react";
import { MONTHLY_COMPARISON } from "@/lib/pricing-data";
import styles from "./PricingComparison.module.css";

export function PricingComparison() {
  const renderValue = (val: boolean | string) => {
    if (typeof val === "boolean") {
      return val ? (
        <span className={styles.checkIcon} aria-label="Included">✓</span>
      ) : (
        <span className={styles.dashIcon} aria-label="Not included">—</span>
      );
    }
    return <span>{val}</span>;
  };

  return (
    <div
      className={styles.tableWrapper}
      role="region"
      aria-label="Compare Care Plan and Growth Plan"
    >
      <table className={styles.table}>
        <thead className={styles.tableHead}>
          <tr>
            <th scope="col" className={styles.thFeature}>
              What is included
            </th>
            <th scope="col" className={styles.thTier}>
              <span className={styles.tierHeadTitle}>Care Plan</span>
              <span className={styles.tierHeadPrice}>₹2,999/month</span>
            </th>
            <th scope="col" className={`${styles.thTier} ${styles.thTierFeatured}`}>
              <span className={styles.tierHeadTitle}>Growth Plan</span>
              <span className={styles.tierHeadPrice}>₹7,999/month</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {MONTHLY_COMPARISON.map((row) => (
            <tr key={row.feature} className={styles.featureRow}>
              <td className={styles.featureCell}>
                <span className={styles.featureName}>{row.feature}</span>
                <span className={styles.featureDesc}>{row.detail}</span>
              </td>
              <td className={styles.valueCell}>{renderValue(row.care)}</td>
              <td className={`${styles.valueCell} ${styles.valueCellFeatured}`}>
                {renderValue(row.growth)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
