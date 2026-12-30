import React from "react";
import Link from "next/link";
import { CountUp } from "@/components/ui/CountUp";
import { Button } from "@/components/ui/Button";
import { FREE_CHECK_WHATSAPP_URL } from "@/lib/contact-data";
import styles from "./HomePricing.module.css";

const PLANS = [
  {
    name: "Website Build",
    tag: "One-time",
    price: 15000,
    suffix: "",
    desc: "Fast, mobile-first website with Google Business setup and WhatsApp contact buttons.",
    features: [
      "Mobile-first custom pages",
      "Direct Call & WhatsApp buttons",
      "Google Maps & basic search setup",
      "Domain & code stay in your name",
    ],
    featured: false,
  },
  {
    name: "Care Plan",
    tag: "Most chosen",
    price: 2999,
    suffix: "/month",
    desc: "Keep your website, hosting, backups and Google profile fresh without lifting a finger.",
    features: [
      "Hosting & domain management",
      "Security + weekly backups",
      "4 small updates every month",
      "Google Profile update twice a month",
      "WhatsApp support within 24 hours",
    ],
    featured: true,
  },
  {
    name: "Growth Plan",
    tag: "Monthly",
    price: 7999,
    suffix: "/month",
    desc: "Everything in Care plus ongoing content, reviews and enquiry-focused improvements.",
    features: [
      "Everything in Care Plan",
      "8 reels or posts every month",
      "Google reviews request system",
      "Ads management (ad budget separate)",
      "Monthly 30-minute growth call",
    ],
    featured: false,
  },
];

export function HomePricing() {
  return (
    <section className={styles.section} aria-label="Pricing overview">
      <div className="container">
        <div className={styles.header} data-reveal="">
          <p className={styles.eyebrow}>
            <span aria-hidden="true">07</span>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            <span>Pricing</span>
          </p>

          <h2 className={styles.heading}>
            Websites from <span className={styles.priceAccent}>₹15,000</span>.
            Care plans from{" "}
            <span className={styles.priceAccent}>₹2,999/month</span>.
          </h2>

          <p className={styles.lead}>
            Clear, written quote before any work begins — no hidden charges.
          </p>
        </div>

        <div className={styles.cardsGrid} data-reveal="">
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              className={`${styles.card} ${
                plan.featured ? styles.cardFeatured : ""
              }`}
            >
              <div className={styles.cardTop}>
                <span className={styles.planName}>{plan.name}</span>
                <span
                  className={
                    plan.featured ? styles.badgeFeatured : styles.badgeNormal
                  }
                >
                  {plan.tag}
                </span>
              </div>

              <p className={styles.price}>
                <span className={styles.from}>From</span>{" "}
                <CountUp value={plan.price} prefix="₹" suffix={plan.suffix} />
              </p>

              <p className={styles.desc}>{plan.desc}</p>

              <ul className={styles.ticks}>
                {plan.features.map((feat) => (
                  <li key={feat} className={styles.tickItem}>
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={styles.tickIcon}
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className={styles.cardFooter}>
                <Button
                  href={FREE_CHECK_WHATSAPP_URL}
                  variant={plan.featured ? "primary" : "outline"}
                  size="md"
                  fullWidth
                >
                  Get My Free Check
                </Button>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.actionRow} data-reveal="">
          <Link href="/pricing" className={styles.link}>
            See full pricing details →
          </Link>
        </div>
      </div>
    </section>
  );
}
