import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { QuickEnquiryForm } from "@/components/sections/QuickEnquiryForm";
import { STUDIO_TOUCHPOINTS } from "@/lib/contact-data";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/lib/constants";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact — WhatsApp Free Check for Mathura, Agra & Noida",
  description:
    "Send a quick WhatsApp message (+91 9528395833) or email Rayvix Digital for a free online presence check. Based in Mathura, serving Mathura, Agra and Noida.",
  openGraph: {
    title: "Contact | Rayvix Digital",
    description:
      "Send a quick WhatsApp message (+91 9528395833) for a free online presence check in Mathura, Agra and Noida.",
    url: `${SITE_CONFIG.url}/contact`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
    images: [{ url: `${SITE_CONFIG.url}/opengraph-image`, width: 1200, height: 630, alt: SITE_CONFIG.name }],
  },
  alternates: {
    canonical: `${SITE_CONFIG.url}/contact`,
  },
};

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-label="Contact Rayvix Digital">
        <div className="container">
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
            <Link href="/" className={styles.breadcrumbLink}>Home</Link>
            <span aria-hidden="true">/</span>
            <span>Contact</span>
          </nav>

          <p className={styles.eyebrow}>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            <span>Contact</span>
          </p>

          <h1 className={styles.title}>Get your free check on WhatsApp.</h1>
          <p className={styles.lead}>
            Share three quick details below or message us directly. You talk to
            Ravi in Hindi or English — no long forms, no sales team.
          </p>
        </div>
      </section>

      <section className={styles.main} aria-label="Quick contact form and studio details">
        <div className="container">
          <div className={styles.grid}>
            <QuickEnquiryForm />

            <aside className={styles.details} aria-label="Direct contact details">
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Phone &amp; WhatsApp</span>
                <a
                  href={`${STUDIO_TOUCHPOINTS.whatsappUrl}?text=${encodeURIComponent(
                    "Namaste, mujhe apne business ke liye free online presence check chahiye."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.detailValue}
                >
                  {STUDIO_TOUCHPOINTS.phone}
                </a>
                <a
                  href={`tel:${STUDIO_TOUCHPOINTS.phoneRaw}`}
                  className={styles.detailSubLink}
                >
                  Call directly →
                </a>
              </div>

              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Email</span>
                <a
                  href={`mailto:${STUDIO_TOUCHPOINTS.email}`}
                  className={styles.detailValue}
                >
                  {STUDIO_TOUCHPOINTS.email}
                </a>
              </div>

              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Location</span>
                <p className={styles.detailText}>
                  Mathura, Uttar Pradesh
                </p>
                <p className={styles.detailMuted}>
                  Serving Mathura, Agra and Noida
                </p>
              </div>

              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Instagram</span>
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.detailValue}
                >
                  @rayvixdigital ↗
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
