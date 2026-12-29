"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import styles from "./FeaturedWork.module.css";

interface WorkItem {
  index: string;
  label: string;
  isConcept: boolean;
  title: string;
  city: string;
  result: string;
  category: string;
  summary: string;
  href: string;
  image: string;
  imagePosition?: string;
}

const WORK_ITEMS: WorkItem[] = [
  {
    index: "01",
    label: "Live Demo",
    isConcept: false,
    title: "Shree Krishna Medicos & Pharmacy",
    city: "Mathura · Live Demo",
    result: "Working mobile-first pharmacy site you can open right now",
    category: "Website · Enquiries",
    summary:
      "A live sample pharmacy website with medicine enquiries, store hours and direct contact links.",
    href: "https://pharmacy-demo-lilac.vercel.app/",
    image: "/images/pharmacy-demo-phone.jpg",
    imagePosition: "center top",
  },
  {
    index: "02",
    label: "STUDIO CONCEPT — NOT A CLIENT",
    isConcept: true,
    title: "Mathura Coaching Institute",
    city: "Studio Concept",
    result: "Concept showing courses, batch timings and WhatsApp enquiries",
    category: "Coaching · Website",
    summary:
      "A sample coaching institute website built internally so parents can check courses, timings and location before calling.",
    href: "/portfolio/mathura-coaching-institute",
    image: "",
  },
  {
    index: "03",
    label: "STUDIO CONCEPT — NOT A CLIENT",
    isConcept: true,
    title: "Agra Family Restaurant",
    city: "Studio Concept",
    result: "Concept showing menu with prices, hours and table enquiries",
    category: "Restaurant · Website",
    summary:
      "A sample restaurant website built internally with a clean mobile menu, Google Maps link and WhatsApp table enquiries.",
    href: "/portfolio/agra-family-restaurant",
    image: "",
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
              Live work and studio concepts.
            </h2>
          </div>

          <div className={styles.headerRight}>
            <p className={styles.sectionLead}>
              No fake logos, invented reviews or made-up numbers. Scroll
              sideways to inspect our live pharmacy demo and studio concepts.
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
        {WORK_ITEMS.map((item) => {
          const isExternal = item.href?.startsWith("http");

          return (
            <article key={item.index} className={styles.slideCard}>
              {/* Bright Visible Project Preview */}
              {item.image ? (
                <div className={`${styles.visualSlot} ${styles.liveStage}`}>
                  <div className={styles.thumbTop} aria-hidden="true">
                    <span className={styles.thumbBadge}>LIVE DEMO</span>
                    <span className={styles.thumbCategory}>{item.category}</span>
                  </div>
                  <div className={styles.miniPhoneWrap}>
                    <Image
                      src={item.image}
                      alt={`${item.title} — ${item.label}`}
                      width={240}
                      height={492}
                      loading="eager"
                      sizes="240px"
                      className={styles.miniPhoneImg}
                    />
                  </div>
                </div>
              ) : (
                <div
                  className={`${styles.visualSlot} ${styles.conceptStage}`}
                  role="img"
                  aria-label={`${item.title} — ${item.label}`}
                >
                  <div className={styles.thumbTop} aria-hidden="true">
                    <span className={styles.thumbBadge}>
                      STUDIO CONCEPT — NOT A CLIENT
                    </span>
                    <span className={styles.thumbCategory}>{item.index}</span>
                  </div>
                  <div className={styles.conceptCenter} aria-hidden="true">
                    <span className={styles.conceptTitle}>{item.title}</span>
                    <span className={styles.conceptRule} />
                    <span className={styles.conceptMeta}>{item.category}</span>
                  </div>
                </div>
              )}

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
