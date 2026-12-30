import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";
import styles from "./legal.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Rayvix Digital handles your contact details, WhatsApp messages and project information.",
  openGraph: {
    title: `Privacy Policy | ${SITE_CONFIG.name}`,
    description:
      "How Rayvix Digital handles your contact details, WhatsApp messages and project information.",
    url: `${SITE_CONFIG.url}/privacy`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
    images: [{ url: `${SITE_CONFIG.url}/opengraph-image`, width: 1200, height: 630, alt: SITE_CONFIG.name }],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: `${SITE_CONFIG.url}/privacy` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <Link href="/" className={styles.breadcrumbLink}>Home</Link>
          <span aria-hidden="true">/</span>
          <span>Privacy Policy</span>
        </nav>

        <p className={styles.eyebrow}>
          <span className={styles.eyebrowLine} aria-hidden="true" />
          <span>Legal</span>
        </p>
        <h1 className={styles.title}>Privacy Policy</h1>
        <p className={styles.updated}>Last updated: December 28, 2026</p>

        <div className={styles.sections}>
          <section className={styles.section}>
            <h2 className={styles.sectionHeading}>1. Your information stays private</h2>
            <p className={styles.body}>
              Rayvix Digital does not sell, rent or trade your name, phone number,
              email address or business details to third parties.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionHeading}>2. Information we receive</h2>
            <p className={styles.body}>
              When you send a WhatsApp message, call us or fill a form on this
              website, we only receive the details you choose to share — such as
              your name, WhatsApp number, email, business name and what you need —
              solely to reply and prepare your quote.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionHeading}>3. Project confidentiality</h2>
            <p className={styles.body}>
              Any photos, pricing lists, login details or business plans shared
              with Rayvix Digital are treated confidentially. We are happy to sign a
              simple mutual non-disclosure agreement if requested.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionHeading}>4. Questions or deletion requests</h2>
            <p className={styles.body}>
              If you want your enquiry details removed or have a privacy question,
              message us on WhatsApp or reach out via the{" "}
              <Link href="/contact" className={styles.inlineLink}>
                contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
