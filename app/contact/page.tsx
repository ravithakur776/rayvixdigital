import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { QuickEnquiryForm } from "@/components/sections/QuickEnquiryForm";
import { WhatsAppQualifier } from "@/components/sections/WhatsAppQualifier";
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

          <div className={styles.heroGrid}>
            <div>
              <p className={styles.eyebrow}>
                <span className={styles.eyebrowLine} aria-hidden="true" />
                <span>Contact</span>
              </p>

              <h1 className={styles.title}>Get your free check on WhatsApp.</h1>
              <p className={styles.lead}>
                Share three quick details below or message us directly. You talk to
                Ravi in Hindi or English — no long forms, no sales team.
              </p>

              <div className={styles.directStrip} aria-label="Direct phone and email">
                <a href={`tel:${STUDIO_TOUCHPOINTS.phoneRaw}`} className={styles.directLink}>
                  <span className={styles.directTag}>Call</span>
                  <span>+91 95283 95833</span>
                </a>
                <span className={styles.directDivider} aria-hidden="true">•</span>
                <a href={`mailto:${STUDIO_TOUCHPOINTS.email}`} className={styles.directLink}>
                  <span className={styles.directTag}>Email</span>
                  <span>{STUDIO_TOUCHPOINTS.email}</span>
                </a>
              </div>
            </div>

            <div className={styles.mascotBox}>
              <div className={styles.mascotImgWrap}>
                <Image
                  src="/images/mascot-contact.webp"
                  alt="Rayvix Digital mascot"
                  width={640}
                  height={734}
                  priority
                  sizes="(max-width: 767px) 180px, 260px"
                  className={styles.mascotImg}
                />
              </div>
              <p className={styles.mascotLine}>
                Say hi on WhatsApp — Ravi replies directly.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.main} aria-label="Quick contact form and studio details">
        <div className="container">
          <div className={styles.qualifierWrap}>
            <div className={styles.qualifierHeader}>
              <p className={styles.eyebrow}>
                <span className={styles.eyebrowLine} aria-hidden="true" />
                <span>2-Tap WhatsApp Qualifier</span>
              </p>
              <h2 className={styles.qualifierTitle}>
                Pick your business type and what you need
              </h2>
            </div>
            <WhatsAppQualifier />
          </div>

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
                <span className={styles.detailLabel}>Social</span>
                <div className={styles.socialRow}>
                  <a
                    href={SOCIAL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialButton}
                    aria-label="Rayvix Digital on Instagram"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                    <span>Instagram</span>
                  </a>
                  <a
                    href={SOCIAL_LINKS.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialButton}
                    aria-label="Rayvix Digital on Facebook"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                    <span>Facebook</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
