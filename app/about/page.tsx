import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  FOUNDER_PROFILE,
  FOUNDER_WHATSAPP_URL,
  STUDIO_PRINCIPLES,
} from "@/lib/about-data";
import { SITE_CONFIG } from "@/lib/constants";
import { ScrollParallax } from "@/components/ui/ScrollParallax";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About Ravi Thakur — Founder, Rayvix Digital | Mathura",
  description:
    "Founder-led digital studio in Mathura. Work directly with Ravi Thakur on websites, Google profiles and campaigns for businesses in Mathura, Agra and Noida.",
  openGraph: {
    title: "About Ravi Thakur | Rayvix Digital",
    description:
      "One founder. Full accountability. Work directly with Ravi Thakur at Rayvix Digital in Mathura, serving Agra and Noida.",
    url: `${SITE_CONFIG.url}/about`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
    images: [
      {
        url: `${SITE_CONFIG.url}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: SITE_CONFIG.name,
      },
    ],
  },
  alternates: {
    canonical: `${SITE_CONFIG.url}/about`,
  },
};

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Rayvix Digital",
    description:
      "Founder-led digital studio in Mathura run directly by Ravi Thakur, serving local businesses across Mathura, Agra and Noida.",
    mainEntity: {
      "@type": "Person",
      name: "Ravi Thakur",
      jobTitle: "Founder",
      worksFor: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
      },
    },
  };

  return (
    <div className={styles.pageWrapper}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Header */}
      <section className={styles.heroSection} aria-label="About Rayvix Digital">
        <div className="container">
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb navigation">
            <Link href="/" className={styles.breadcrumbLink}>
              Home
            </Link>
            <span className={styles.breadcrumbSeparator} aria-hidden="true">
              /
            </span>
            <span className={styles.breadcrumbCurrent} aria-current="page">
              About
            </span>
          </nav>

          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              <span>{FOUNDER_PROFILE.eyebrow}</span>
            </p>
            <h1 className={styles.heroTitle}>{FOUNDER_PROFILE.headline}</h1>
          </div>
        </div>
      </section>

      {/* 2. Founder Story */}
      <section className={styles.founderSection} aria-label="Founder story">
        <ScrollParallax speed={-0.06} className={styles.bgWordWrap}>
          <span className={styles.bgWord} aria-hidden="true">
            RAVI
          </span>
        </ScrollParallax>
        <div className={`container ${styles.innerContainer}`}>
          <div className={styles.founderGrid}>
            <div className={styles.founderPhotoFrame}>
              <Image
                src={FOUNDER_PROFILE.photo}
                alt={FOUNDER_PROFILE.photoAlt}
                fill
                priority
                sizes="(max-width: 900px) 100vw, 480px"
                className={styles.founderPhotoImg}
              />
            </div>

            <div className={styles.founderCopy}>
              <p className={styles.sectionEyebrow}>FOUNDER</p>
              <h2 className={styles.founderName}>{FOUNDER_PROFILE.name}</h2>
              <p className={styles.founderLocation}>
                {FOUNDER_PROFILE.location}
              </p>
              <p className={styles.storyText}>{FOUNDER_PROFILE.story}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Three Principle Cards */}
      <section
        className={styles.principlesSection}
        aria-label="How I work"
      >
        <div className="container">
          <div className={styles.principlesGrid}>
            {STUDIO_PRINCIPLES.map((principle) => (
              <article key={principle.number} className={styles.principleCard}>
                <span className={styles.principleNumber} aria-hidden="true">
                  {principle.number}
                </span>
                <h2 className={styles.principleTitle}>{principle.title}</h2>
                <p className={styles.principleDescription}>
                  {principle.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Direct WhatsApp CTA Strip */}
      <section className={styles.ctaSection} aria-label="Contact Ravi Thakur">
        <div className="container">
          <div className={styles.ctaStrip}>
            <div>
              <p className={styles.ctaEyebrow}>DIRECT LINE</p>
              <h2 className={styles.ctaTitle}>
                Talk to me directly on WhatsApp
              </h2>
            </div>

            <a
              href={FOUNDER_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaButton}
            >
              Chat on WhatsApp ↗
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
