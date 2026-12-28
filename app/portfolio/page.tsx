import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { LIVE_PROJECTS, PORTFOLIO_DATA } from "@/lib/portfolio-data";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/lib/constants";
import styles from "./portfolio.module.css";

export const metadata: Metadata = {
  title: "Work & Live Demos — Websites Built for Local Businesses",
  description:
    "Inspect our Shree Krishna Medicos & Pharmacy live demo and clearly labelled studio concepts built by Rayvix Digital for businesses in Mathura, Agra and Noida.",
  openGraph: {
    title: "Work & Live Demos | Rayvix Digital",
    description:
      "Shree Krishna Medicos & Pharmacy live demo and clearly labelled studio concepts by Rayvix Digital in Mathura, Agra and Noida.",
    url: `${SITE_CONFIG.url}/portfolio`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
    images: [{ url: `${SITE_CONFIG.url}/opengraph-image`, width: 1200, height: 630, alt: SITE_CONFIG.name }],
  },
  alternates: {
    canonical: `${SITE_CONFIG.url}/portfolio`,
  },
};

export default function PortfolioPage() {
  return (
    <div className={styles.pageWrapper}>
      {/* ──────────────────────────────────────────────────
          1. PAGE HEADER
          ────────────────────────────────────────────────── */}
      <section className={styles.pageHeader} aria-label="Portfolio Header">
        <div className="container">
          <div className={styles.headerContent}>
            <span className={styles.pageLabel}>Work &amp; Live Demos</span>
            <h1 className={styles.pageTitle}>
              Proof first. Concepts labelled honestly.
            </h1>
            <p className={styles.pageLead}>
              Explore our live pharmacy demo right below. Internal demo builds
              sit in a separate section so you always know what is live and what
              is a studio concept.
            </p>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────
          2. LIVE PROJECTS
          ────────────────────────────────────────────────── */}
      <section
        className={styles.projectsSection}
        aria-label="Live projects"
      >
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionEyebrow}>Live Demo</span>
            <h2 className={styles.sectionHeading}>
              A real build you can inspect right now.
            </h2>
          </div>

          <div className={styles.liveList}>
            {LIVE_PROJECTS.map((project, idx) => (
              <article key={project.id} className={styles.liveCard}>
                {/* Clean Dark Typographic Panel */}
                <div
                  className={styles.typePanel}
                  role="img"
                  aria-label={`${project.businessName} — ${project.statusLabel}`}
                >
                  <div className={styles.panelTop}>
                    <span>{String(idx + 1).padStart(2, "0")} / LIVE SITE</span>
                    <span className={styles.panelBadge}>
                      {project.statusLabel}
                    </span>
                  </div>

                  <div className={styles.panelCenter} aria-hidden="true">
                    <span className={styles.panelTitle}>
                      {project.businessName}
                    </span>
                    <span className={styles.panelRule} />
                  </div>

                  <div className={styles.panelBottom} aria-hidden="true">
                    <span>{project.category}</span>
                    <span>pharmacy-demo-lilac.vercel.app</span>
                  </div>
                </div>

                {/* Project Info */}
                <div className={styles.cardBody}>
                  <div className={styles.metaLine}>
                    <span className={styles.category}>{project.category}</span>
                    <span className={styles.dot} aria-hidden="true">·</span>
                    <span className={styles.city}>{project.city}</span>
                  </div>

                  <h3 className={styles.cardTitle}>{project.businessName}</h3>

                  <dl className={styles.detailsList}>
                    <div className={styles.detailRow}>
                      <dt>What we did</dt>
                      <dd>{project.whatWeDid}</dd>
                    </div>
                    <div className={styles.detailRow}>
                      <dt>Result</dt>
                      <dd>{project.resultLine}</dd>
                    </div>
                  </dl>

                  <div className={styles.cardFooter}>
                    <Button
                      href={project.liveUrl}
                      variant="primary"
                      size="md"
                      icon={
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                          <polyline points="15 3 21 3 21 9" />
                          <line x1="10" y1="14" x2="21" y2="3" />
                        </svg>
                      }
                    >
                      View Live Demo
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────
          3. STUDIO CONCEPTS (SEPARATE, CLEARLY LABELLED)
          ────────────────────────────────────────────────── */}
      <section
        className={styles.conceptsSection}
        aria-label="Studio Concepts"
      >
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionEyebrow}>Internal Demo Builds</span>
            <h2 className={styles.sectionHeading}>
              Studio Concepts — ideas we built to show our craft
            </h2>
            <p className={styles.sectionLead}>
              These are sample websites built internally by Rayvix Digital. They
              are not client engagements and do not report client results.
            </p>
          </div>

          <div className={styles.conceptGrid}>
            {PORTFOLIO_DATA.map((concept, idx) => (
              <article key={concept.slug} className={styles.conceptCard}>
                {/* Clean Dark Typographic Panel */}
                <div
                  className={styles.conceptPanel}
                  role="img"
                  aria-label={`${concept.title} — Studio Concept`}
                >
                  <span className={styles.panelBadge}>
                    STUDIO CONCEPT — NOT A CLIENT
                  </span>
                  <span className={styles.conceptPanelTitle}>
                    {concept.title}
                  </span>
                  <span className={styles.panelRule} />
                </div>

                <div className={styles.cardBody}>
                  <div className={styles.metaLine}>
                    <span className={styles.category}>{concept.category}</span>
                    <span className={styles.dot} aria-hidden="true">·</span>
                    <span className={styles.city}>
                      Concept {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className={styles.cardTitle}>
                    <Link
                      href={`/portfolio/${concept.slug}`}
                      className={styles.titleLink}
                    >
                      {concept.title}
                    </Link>
                  </h3>

                  <dl className={styles.detailsList}>
                    <div className={styles.detailRow}>
                      <dt>City</dt>
                      <dd>Internal demo</dd>
                    </div>
                    <div className={styles.detailRow}>
                      <dt>What we did</dt>
                      <dd>{concept.tagline}</dd>
                    </div>
                    <div className={styles.detailRow}>
                      <dt>Result</dt>
                      <dd>Concept build only — no client outcome claimed.</dd>
                    </div>
                  </dl>

                  <div className={styles.cardFooter}>
                    <Link
                      href={`/portfolio/${concept.slug}`}
                      className={styles.conceptLink}
                    >
                      See concept notes →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────
          4. BOTTOM CTA
          ────────────────────────────────────────────────── */}
      <section className={styles.ctaSection} aria-label="Get a free check">
        <div className="container">
          <div className={styles.ctaInner}>
            <div>
              <h2 className={styles.ctaHeading}>
                Want a website built like our live demo?
              </h2>
              <p className={styles.ctaText}>
                Send your business name on WhatsApp and get three honest fixes
                for your current website or Google profile.
              </p>
            </div>
            <Button href="/contact" variant="primary" size="lg">
              Get My Free Check
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
