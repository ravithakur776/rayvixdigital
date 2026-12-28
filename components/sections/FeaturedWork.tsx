"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import styles from "./FeaturedWork.module.css";

interface WorkItem {
  index: string;
  label: string;
  isConcept: boolean;
  title: string;
  city: string;
  result: string;
  screenshotNote: string;
  summary: string;
  href?: string;
}

const WORK_ITEMS: WorkItem[] = [
  {
    index: "01",
    label: "Live Demo",
    isConcept: false,
    title: "Pharmacy Website Demo",
    city: "Live Build",
    result: "Working mobile-first pharmacy site you can open right now",
    screenshotNote: "Drop in real screenshot of pharmacy-demo-lilac.vercel.app",
    summary:
      "A live sample pharmacy website with medicine enquiries, store hours and direct contact links.",
    href: "https://pharmacy-demo-lilac.vercel.app/",
  },
  {
    index: "02",
    label: "Client Project Placeholder",
    isConcept: false,
    title: "[Client Name]",
    city: "[Mathura / Agra / Noida]",
    result: "[One verified result line — e.g. enquiries, calls, or bookings]",
    screenshotNote: "Drop in real desktop or mobile screenshot",
    summary:
      "Replace this slot with a live client website or Google Business Profile project once approved for display.",
  },
  {
    index: "03",
    label: "Concept — Not a client",
    isConcept: true,
    title: "Aurora Integrative Health",
    city: "Demo build",
    result: "Concept showing clinic Google Maps setup and appointment requests",
    screenshotNote: "Replace with live demo screenshot",
    summary:
      "A sample clinic website built internally to show how local search listings, service pages and booking links fit together.",
    href: "/portfolio/aurora-health-clinic",
  },
  {
    index: "04",
    label: "Concept — Not a client",
    isConcept: true,
    title: "Lumina Luxury Living",
    city: "Demo build",
    result: "Concept showing mobile property browsing and enquiry forms",
    screenshotNote: "Replace with live demo screenshot",
    summary:
      "A sample real estate website built internally to show clean page structure, fast loading and direct enquiries.",
    href: "/portfolio/lumina-luxury-living",
  },
];

export function FeaturedWork() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateProgress = () => {
      const max = track.scrollWidth - track.clientWidth;
      setProgress(max > 0 ? Math.min(1, Math.max(0, track.scrollLeft / max)) : 0);
    };

    updateProgress();
    track.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });

    return () => {
      track.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const scrollByCard = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const distance = Math.min(track.clientWidth * 0.78, 680);
    track.scrollBy({
      left: direction * distance,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <section
      id="work"
      className={styles.featuredSection}
      aria-label="Selected work and concepts"
    >
      <div className="container">
        <div className={styles.headerGrid} data-reveal="">
          <div>
            <p className={styles.sectionLabel}>
              <span className={styles.sectionNum} aria-hidden="true">05</span>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              <span>Work &amp; Concepts</span>
            </p>
            <h2 className={styles.sectionHeading}>
              Real project slots. Honest labels.
            </h2>
          </div>

          <div className={styles.headerRight}>
            <p className={styles.sectionLead}>
              No fake logos, invented reviews or made-up numbers. Scroll
              sideways to inspect our live demo, client slots and concept builds.
            </p>

            <div className={styles.galleryControls}>
              <button
                type="button"
                className={styles.navBtn}
                onClick={() => scrollByCard(-1)}
                aria-label="Previous project"
              >
                ←
              </button>
              <button
                type="button"
                className={styles.navBtn}
                onClick={() => scrollByCard(1)}
                aria-label="Next project"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-bleed horizontal scroll gallery with large visuals */}
      <div
        ref={trackRef}
        className={styles.galleryTrack}
        tabIndex={0}
        aria-label="Horizontal project gallery"
      >
        {WORK_ITEMS.map((item, idx) => {
          const isExternal = item.href?.startsWith("http");

          return (
            <article key={item.index} className={styles.slideCard}>
              {/* Large 16:9 Screenshot Placeholder Visual */}
              <div
                className={styles.visualSlot}
                role="img"
                aria-label={`Screenshot placeholder for ${item.title}`}
              >
                <div className={styles.placeholderChrome} aria-hidden="true">
                  <span className={styles.chromeSlug}>
                    {item.index} / {item.isConcept ? "CONCEPT DEMO" : item.label}
                  </span>
                  <span className={styles.chromeDots}>
                    <span />
                    <span />
                    <span />
                  </span>
                </div>

                <div
                  className={`${styles.wireLayout} ${
                    styles[`wireVariant${idx % 4}`] || ""
                  }`}
                  aria-hidden="true"
                >
                  <span className={styles.wireAccent} />
                  <span className={styles.wireHeading} />
                  <span className={styles.wireSub} />
                  <div className={styles.wireGrid}>
                    <span />
                    <span />
                  </div>
                </div>

                <div className={styles.placeholderFooter} aria-hidden="true">
                  <span className={styles.placeholderLabel}>
                    Screenshot Placeholder
                  </span>
                  <span className={styles.placeholderMeta}>
                    {item.screenshotNote}
                  </span>
                </div>
              </div>

              {/* Project Details */}
              <div className={styles.slideBody}>
                <div className={styles.metaRow}>
                  <span className={styles.projectIndex}>{item.index}</span>
                  <span
                    className={
                      item.isConcept ? styles.conceptLabel : styles.clientSlotLabel
                    }
                  >
                    {item.label}
                  </span>
                  <span className={styles.metaCity}>· {item.city}</span>
                </div>

                <h3 className={styles.projectTitle}>
                  {item.href ? (
                    <Link
                      href={item.href}
                      className={styles.titleLink}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                    >
                      {item.title}
                    </Link>
                  ) : (
                    item.title
                  )}
                </h3>

                <p className={styles.resultLine}>{item.result}</p>
                <p className={styles.summary}>{item.summary}</p>

                {item.href && (
                  <Link
                    href={item.href}
                    className={styles.cardLink}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                  >
                    {isExternal ? "View Live Demo ↗" : "View concept details →"}
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Thin gold progress rule + link */}
      <div className="container">
        <div className={styles.footerRow}>
          <div className={styles.progressTrack} aria-hidden="true">
            <div
              className={styles.progressBar}
              style={{ transform: `scaleX(${Math.max(0.25, progress)})` }}
            />
          </div>

          <Button
            href="/portfolio"
            variant="outline"
            size="md"
            icon={
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            }
          >
            See All Work
          </Button>
        </div>
      </div>
    </section>
  );
}
