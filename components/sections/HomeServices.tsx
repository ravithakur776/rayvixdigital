import React from "react";
import Link from "next/link";
import styles from "./HomeServices.module.css";

const SERVICES = [
  {
    number: "01",
    title: "Websites",
    line: "Fast, mobile-friendly websites built to turn visitors into phone calls and WhatsApp enquiries.",
    href: "/services/web-development",
  },
  {
    number: "02",
    title: "Google Business Profile",
    line: "Complete setup, photos, hours and updates so nearby customers find you first on Google Maps.",
    href: "/services/seo",
  },
  {
    number: "03",
    title: "Branding & Design",
    line: "Clean logos, colours and graphics that make your business look reliable online and offline.",
    href: "/services/brand-identity",
  },
  {
    number: "04",
    title: "Content & Reels",
    line: "Simple posts and short videos that explain what you offer and help people remember your name.",
    href: "/services/content-strategy",
  },
  {
    number: "05",
    title: "Google & Instagram Ads",
    line: "Local ad campaigns aimed at people in your city who are actively looking to buy or book.",
    href: "/services/digital-marketing",
  },
  {
    number: "06",
    title: "WhatsApp Follow-Up",
    line: "Instant enquiry alerts and auto-replies so you never lose a lead while busy with customers.",
    href: "/services/ai-automation",
  },
];

export function HomeServices() {
  return (
    <section className={styles.section} aria-label="What we do">
      <div className="container">
        <div className={styles.headerGrid} data-reveal="">
          <div>
            <p className={styles.eyebrow}>
              <span aria-hidden="true">03</span>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              <span>What We Do</span>
            </p>
            <h2 className={styles.heading}>
              Six practical services that bring you enquiries.
            </h2>
          </div>

          <p className={styles.lead}>
            Start with one service or combine them. Everything is built for
            local owners who want clear results, not complicated dashboards.
          </p>
        </div>

        <div className={styles.grid} data-reveal="">
          {SERVICES.map((service) => (
            <Link key={service.number} href={service.href} className={styles.cell}>
              <div className={styles.cellTop}>
                <span className={styles.number}>{service.number}</span>
                <span className={styles.arrow} aria-hidden="true">
                  →
                </span>
              </div>
              <h3 className={styles.cellTitle}>{service.title}</h3>
              <p className={styles.cellLine}>{service.line}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
