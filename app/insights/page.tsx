import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { INSIGHT_ARTICLES } from "@/lib/insights-data";
import { InsightsFeed } from "@/components/sections/InsightsFeed";
import { STUDIO_TOUCHPOINTS } from "@/lib/contact-data";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/lib/constants";
import styles from "./insights.module.css";

export const metadata: Metadata = {
  title: "Guides for Local Business Owners — Google Maps, Websites & WhatsApp",
  description:
    "Five plain-English guides for clinics, coaching institutes and shops in Mathura, Agra and Noida covering Google Maps, reviews, website pricing and WhatsApp orders.",
  openGraph: {
    title: "Guides for Local Business Owners | Rayvix Digital",
    description:
      "Plain-English guides on Google Maps, reviews, website pricing in Mathura and WhatsApp catalogues from Rayvix Digital.",
    url: `${SITE_CONFIG.url}/insights`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
    images: [{ url: `${SITE_CONFIG.url}/opengraph-image`, width: 1200, height: 630, alt: SITE_CONFIG.name }],
  },
  alternates: {
    canonical: `${SITE_CONFIG.url}/insights`,
  },
};

export default function InsightsPage() {
  const featuredArticle = INSIGHT_ARTICLES[0];

  return (
    <div className={styles.pageWrapper}>
      {/* Hero */}
      <section className={styles.heroSection} aria-label="Guides introduction">
        <div className={styles.container}>
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb navigation">
            <Link href="/" className={styles.breadcrumbLink}>Home</Link>
            <span className={styles.breadcrumbSeparator} aria-hidden="true">/</span>
            <span className={styles.breadcrumbCurrent} aria-current="page">Guides</span>
          </nav>

          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <div className={styles.badge}>
                <span className={styles.badgeDot} aria-hidden="true" />
                <span>Plain-English Guides</span>
              </div>

              <h1 className={styles.heroTitle}>
                Helpful guides for{" "}
                <span className={styles.heroHighlight}>local business owners.</span>
              </h1>

              <p className={styles.heroLead}>
                Short, practical notes on Google Maps, reviews, website pricing in
                Mathura and WhatsApp orders — written without confusing tech words.
              </p>
            </div>

            <aside className={styles.topicsCard} aria-label="Guide topics">
              <p className={styles.topicsLabel}>Inside This Library</p>
              <ul className={styles.topicsList}>
                <li>Google Maps 5-step setup</li>
                <li>Getting genuine Google reviews</li>
                <li>Website pricing in Mathura</li>
                <li>WhatsApp catalogue orders</li>
                <li>Why competitors rank higher</li>
              </ul>
              <p className={styles.topicsNote}>Written by Ravi Thakur · 4–5 min reads</p>
            </aside>
          </div>
        </div>
      </section>

      {/* Featured Guide */}
      <section className={styles.featuredSection} aria-label="Featured guide">
        <div className={styles.container}>
          <div className={styles.featuredCard}>
            <div className={styles.featuredBody}>
              <div className={styles.featuredMeta}>
                <span className={styles.featuredBadge}>Start Here</span>
                <span className={styles.featuredCategory}>{featuredArticle.category}</span>
                <span>•</span>
                <span>{featuredArticle.readTime}</span>
              </div>

              <h2 className={styles.featuredTitle}>
                <Link href={`/insights/${featuredArticle.slug}`} style={{ color: "inherit", textDecoration: "none" }}>
                  {featuredArticle.title}
                </Link>
              </h2>

              <p className={styles.featuredExcerpt}>{featuredArticle.excerpt}</p>

              <p
                style={{
                  fontSize: "var(--text-xs)",
                  color: "var(--dm-text-muted)",
                  marginBottom: "var(--space-5)",
                }}
              >
                By {featuredArticle.author.name} · {featuredArticle.publishedDate}
              </p>

              <Link href={`/insights/${featuredArticle.slug}`} className={styles.readMoreLink}>
                Read guide →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* All Guides with Filter */}
      <section className={styles.feedSection} aria-label="All guides">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionEyebrow}>Browse By Topic</span>
            <h2 className={styles.sectionTitle}>More guides</h2>
          </div>

          <InsightsFeed excludeSlug={featuredArticle.slug} />
        </div>
      </section>

      {/* Honest WhatsApp CTA (replaces unconnected newsletter form) */}
      <section className={styles.newsletterSection} aria-label="Free presence check">
        <div className={styles.container}>
          <div className={styles.newsletterCard}>
            <div className={styles.newsletterContent}>
              <span className={styles.sectionEyebrow}>Need Help Doing This?</span>
              <h2 className={styles.newsletterTitle}>
                Ask us on WhatsApp — we will check your listing for free.
              </h2>
              <p className={styles.newsletterLead}>
                Send your business name or Google Maps link. You will get three
                clear things you can fix right away, in Hindi or English.
              </p>
              <Button
                href={`${STUDIO_TOUCHPOINTS.whatsappUrl}?text=${encodeURIComponent(
                  "Namaste, mujhe apne business ke liye free online presence check chahiye."
                )}`}
                variant="primary"
                size="lg"
              >
                Get My Free Check
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
