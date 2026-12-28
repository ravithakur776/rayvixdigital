import React from "react";
import Link from "next/link";
import { WEBSITE_OFFER, MONTHLY_PLANS } from "@/lib/pricing-data";
import { STUDIO_TOUCHPOINTS } from "@/lib/contact-data";
import styles from "./PricingSection.module.css";

function whatsappHref(message: string) {
  return `${STUDIO_TOUCHPOINTS.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function PricingSection() {
  return (
    <div className={styles.sectionRoot}>
      {/* 01 — Single One-Time Offer */}
      <div className={styles.block}>
        <div className={styles.blockHeader}>
          <p className={styles.eyebrow}>
            <span aria-hidden="true">01</span>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            <span>One-Time Build</span>
          </p>
          <h2 className={styles.blockTitle}>One clear website package.</h2>
        </div>

        <article className={styles.websiteCard}>
          <div className={styles.websiteTop}>
            <div>
              <h3 className={styles.websiteName}>{WEBSITE_OFFER.name}</h3>
              <p className={styles.websiteSummary}>{WEBSITE_OFFER.summary}</p>
            </div>

            <div className={styles.websitePriceCol}>
              <div className={styles.priceLine}>
                <span className={styles.priceAmount}>{WEBSITE_OFFER.price}</span>
                <span className={styles.pricePeriod}>{WEBSITE_OFFER.period}</span>
              </div>
              <div className={styles.metaFacts}>
                <span>Timeline: {WEBSITE_OFFER.timeline}</span>
                <span className={styles.dot} aria-hidden="true">·</span>
                <span className={styles.bonusText}>{WEBSITE_OFFER.bonus}</span>
              </div>
            </div>
          </div>

          <ul className={styles.includedGrid}>
            {WEBSITE_OFFER.included.map((item) => (
              <li key={item} className={styles.listItem}>
                <span className={styles.checkMark} aria-hidden="true">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className={styles.websiteActions}>
            <a
              href={whatsappHref(WEBSITE_OFFER.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaPrimary}
            >
              {WEBSITE_OFFER.ctaLabel}
            </a>
            <Link href={WEBSITE_OFFER.ctaHref} className={styles.textLink}>
              Or use the quick form →
            </Link>
          </div>
        </article>
      </div>

      {/* 02 — Two Monthly Plans */}
      <div className={styles.block}>
        <div className={styles.blockHeader}>
          <p className={styles.eyebrow}>
            <span aria-hidden="true">02</span>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            <span>Monthly Plans</span>
          </p>
          <h2 className={styles.blockTitle}>
            Two simple plans after launch.
          </h2>
          <p className={styles.blockLead}>
            Optional and cancel anytime. First month of the Care Plan is free
            when you build a website with us.
          </p>
        </div>

        <div className={styles.monthlyGrid}>
          {MONTHLY_PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`${styles.planCard} ${
                plan.featured ? styles.planCardFeatured : ""
              }`}
            >
              <div className={styles.planHeader}>
                <h3 className={styles.planName}>{plan.name}</h3>
                <p className={styles.planSummary}>{plan.summary}</p>
              </div>

              <div className={styles.planPriceBox}>
                <span className={styles.priceAmount}>{plan.price}</span>
                <span className={styles.pricePeriod}>/ {plan.period.replace("per ", "")}</span>
              </div>

              {plan.includesIntro && (
                <p className={styles.includesIntro}>{plan.includesIntro}</p>
              )}

              <ul className={styles.featureList}>
                {plan.features.map((feat) => (
                  <li key={feat} className={styles.listItem}>
                    <span className={styles.checkMark} aria-hidden="true">—</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <p className={styles.planNote}>{plan.note}</p>

              <a
                href={whatsappHref(plan.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={plan.featured ? styles.ctaPrimary : styles.ctaSecondary}
              >
                {plan.ctaLabel}
              </a>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
