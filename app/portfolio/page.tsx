import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { LIVE_PROJECTS, PORTFOLIO_DATA } from "@/lib/portfolio-data";
import { Button } from "@/components/ui/Button";
import styles from "./portfolio.module.css";

export const metadata: Metadata = {
  title: "Work & Live Demos — Websites Built for Local Businesses",
  description:
    "Inspect live website builds including our pharmacy website demo, client project slots across Mathura, Agra and Noida, and clearly labelled studio concepts.",
  openGraph: {
    title: "Work & Live Demos | Rayvix Digital",
    description:
      "Live website builds, client project slots across Mathura, Agra and Noida, and clearly labelled studio concepts by Rayvix Digital.",
    url: "https://rayvixdigital.com/portfolio",
    siteName: "Rayvix Digital",
    locale: "en_IN",
    type: "website",
    images: [{ url: "https://rayvixdigital.com/opengraph-image", width: 1200, height: 630, alt: "Rayvix Digital" }],
  },
  alternates: {
    canonical: "https://rayvixdigital.com/portfolio",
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
              See real live work below, with space reserved strictly for
              verified client projects. Internal demo builds sit separately so
              you always know what is real and what is a concept.
            </p>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────
          2. RESULTS STRIP (PLACEHOLDERS ONLY)
          ────────────────────────────────────────────────── */}
      <section
        className={styles.resultsSection}
        aria-label="Studio results placeholders"
      >
        <div className="container">
          <div className={styles.resultsGrid}>
            <div className={styles.resultItem}>
              <span className={styles.resultValue}>[X]</span>
              <span className={styles.resultLabel}>projects</span>
            </div>
            <div className={styles.resultItem}>
              <span className={styles.resultValue}>[X]</span>
              <span className={styles.resultLabel}>cities</span>
            </div>
            <div className={styles.resultItem}>
              <span className={styles.resultValue}>[X]</span>
              <span className={styles.resultLabel}>average rating</span>
            </div>
          </div>
          <p className={styles.resultsNote}>
            Placeholder strip — only real, verified numbers will be filled in here.
          </p>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────
          3. LIVE PROJECTS & CLIENT PROOF
          ────────────────────────────────────────────────── */}
      <section
        className={styles.projectsSection}
        aria-label="Live projects and client work"
      >
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionEyebrow}>Live Work &amp; Client Proof</span>
            <h2 className={styles.sectionHeading}>
              Real projects you can inspect right now.
            </h2>
          </div>

          <div className={styles.projectGrid}>
            {LIVE_PROJECTS.map((project, idx) => (
              <article
                key={project.id}
                className={`${styles.projectCard} ${
                  project.isPlaceholder ? styles.projectCardPlaceholder : ""
                }`}
              >
                {/* Screenshot Slot (No AI-generated poster image) */}
                <div
                  className={styles.screenshotSlot}
                  role="img"
                  aria-label={`Screenshot slot for ${project.businessName}`}
                >
                  <div className={styles.slotTop}>
                    <span>
                      {String(idx + 1).padStart(2, "0")} /{" "}
                      {project.liveUrl ? "LIVE SITE" : "SCREENSHOT SLOT"}
                    </span>
                    <span className={styles.slotBadge}>
                      {project.statusLabel}
                    </span>
                  </div>

                  <div className={styles.slotCenter} aria-hidden="true">
                    <span className={styles.slotRule} />
                    <span className={styles.slotTitle}>Screenshot Placeholder</span>
                    <span className={styles.slotHint}>
                      {project.screenshotNote}
                    </span>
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
                    {project.liveUrl ? (
                      <Button
                        href={project.liveUrl}
                        variant="primary"
                        size="sm"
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
                    ) : (
                      <span className={styles.slotActionNote}>
                        Reserved for verified client launch
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────
          4. STUDIO CONCEPTS (SEPARATE, CLEARLY LABELLED)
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
                {/* Screenshot Placeholder (Replaces AI poster images) */}
                <div
                  className={styles.conceptSlot}
                  role="img"
                  aria-label={`Screenshot placeholder for concept ${concept.title}`}
                >
                  <span className={styles.conceptTag}>Concept — Not a client</span>
                  <span className={styles.slotTitle}>Screenshot Placeholder</span>
                  <span className={styles.slotHint}>
                    {concept.slug} — replace with demo capture
                  </span>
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
          5. BOTTOM CTA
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
