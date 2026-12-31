"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Flip, registerGsap, prefersReducedMotion, MOTION } from "@/lib/motion";
import { ScrollParallax } from "@/components/ui/ScrollParallax";
import {
  SELECTED_WORK,
  WORK_CATEGORIES,
  WHATSAPP_CONCEPT_URL,
  type ProjectItem,
} from "@/lib/portfolio-data";
import styles from "./SelectedWorkShowcase.module.css";

interface SelectedWorkShowcaseProps {
  mode: "homepage" | "portfolio";
}

export function SelectedWorkShowcase({ mode }: SelectedWorkShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const gridRef = useRef<HTMLDivElement>(null);
  const flipStateRef = useRef<ReturnType<typeof Flip.getState> | null>(null);
  const isHomepage = mode === "homepage";

  const handleCategoryChange = (category: string) => {
    if (category === activeCategory) return;
    if (gridRef.current && !prefersReducedMotion()) {
      registerGsap();
      flipStateRef.current = Flip.getState(
        gridRef.current.querySelectorAll("[data-flip-card]")
      );
    }
    setActiveCategory(category);
  };

  useLayoutEffect(() => {
    const state = flipStateRef.current;
    if (!state || !gridRef.current || prefersReducedMotion()) return;
    registerGsap();
    Flip.from(state, {
      duration: 0.55,
      ease: MOTION.easeMask,
      stagger: 0.03,
      scale: true,
      absolute: false,
    });
    flipStateRef.current = null;
  }, [activeCategory]);

  const visibleItems =
    activeCategory === "All"
      ? isHomepage
        ? SELECTED_WORK.slice(0, 4)
        : SELECTED_WORK
      : SELECTED_WORK.filter((item) => item.category === activeCategory);

  return (
    <section
      id={isHomepage ? "work" : "selected-work"}
      className={isHomepage ? styles.sectionHome : styles.sectionPortfolio}
      aria-label="Selected Work"
    >
      {!isHomepage && (
        <ScrollParallax speed={-0.06} className={styles.bgWordWrap}>
          <span className={styles.bgWord} aria-hidden="true">
            WORK
          </span>
        </ScrollParallax>
      )}
      <div className={`container ${styles.innerContainer}`}>
        {/* Header */}
        <div className={styles.header}>
          <p className="eyebrow-pill">
            {isHomepage ? "05 · Selected Work" : "Selected Work"}
          </p>

          {isHomepage ? (
            <h2 className={styles.heading}>
              Real websites. Real <em>businesses.</em>
            </h2>
          ) : (
            <h1 className={styles.headingPage}>
              Real websites. Real <em>businesses.</em>
            </h1>
          )}

          <p className={styles.sub}>
            Live client work and studio concepts for coaching institutes,
            clinics, gyms, resorts and online stores — built to bring calls,
            bookings and orders, not just compliments.
          </p>
        </div>

        {/* Category Filter Chips (interactive filtering) */}
        <div
          className={styles.filterBar}
          role="tablist"
          aria-label="Filter projects by category"
        >
          {WORK_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`${styles.filterChip} ${
                  isActive ? styles.filterChipActive : ""
                }`}
                onClick={() => handleCategoryChange(category)}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        {visibleItems.length > 0 ? (
          <div ref={gridRef} className={styles.grid}>
            {visibleItems.map((project: ProjectItem) => {
              const isFlagshipWide =
                Boolean(project.isFlagship) && activeCategory === "All";
              const caseHref = project.caseStudy
                ? `/portfolio/${project.caseStudy.slug}`
                : null;

              return (
                <article
                  key={project.id}
                  data-flip-card={project.id}
                  data-cursor="VIEW"
                  className={`${styles.card} ${
                    isFlagshipWide ? styles.cardFlagship : ""
                  }`}
                >
                  {/* Clean Browser Frame with Real Screenshot */}
                  <div className={styles.browserFrame}>
                    <div className={styles.browserTop} aria-hidden="true">
                      <span className={styles.browserDots}>
                        <span />
                        <span />
                        <span />
                      </span>
                      <span className={styles.browserUrl}>
                        {project.displayHost}
                      </span>
                    </div>

                    <div
                      className={styles.screenArea}
                      style={
                        project.screenshotFit === "contain"
                          ? { backgroundColor: "#ffffff" }
                          : undefined
                      }
                    >
                      {project.screenshot ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.screenLink}
                          tabIndex={-1}
                          aria-hidden="true"
                        >
                          <Image
                            src={project.screenshot}
                            alt={project.screenshotAlt}
                            fill
                            sizes={
                              isFlagshipWide
                                ? "(max-width: 900px) 100vw, 760px"
                                : "(max-width: 900px) 100vw, 560px"
                            }
                            className={
                              project.screenshotFit === "contain"
                                ? styles.screenshotImgContain
                                : styles.screenshotImg
                            }
                          />
                        </a>
                      ) : (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.checkpointFallback}
                        >
                          <span className={styles.checkpointEyebrow}>
                            {project.metaLine}
                          </span>
                          <span className={styles.checkpointName}>
                            {project.name}
                          </span>
                          <span className={styles.checkpointNote}>
                            {project.displayHost} · Open live site ↗
                          </span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className={styles.cardBody}>
                    <div className={styles.metaTop}>
                      <span
                        className={
                          project.isLiveClient
                            ? styles.badgeLive
                            : styles.badgeConcept
                        }
                      >
                        {project.badge}
                      </span>
                      <span className={styles.metaLine}>{project.metaLine}</span>
                    </div>

                    <h3 className={styles.cardTitle}>
                      {caseHref ? (
                        <Link href={caseHref} className={styles.titleLink}>
                          {project.name}
                        </Link>
                      ) : (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.titleLink}
                        >
                          {project.name}
                        </a>
                      )}
                    </h3>

                    <p className={styles.description}>{project.description}</p>

                    <div className={styles.proofChip}>{project.proofChip}</div>

                    <div className={styles.actions}>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.liveLink}
                      >
                        {project.isLiveClient
                          ? "View live site ↗"
                          : "View concept site ↗"}
                      </a>

                      {caseHref && (
                        <Link href={caseHref} className={styles.caseLink}>
                          Read case study →
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}

            {/* Fill empty slot beside the 4th card on homepage All view */}
            {isHomepage && activeCategory === "All" && (
              <a
                href={WHATSAPP_CONCEPT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.yourBusinessCard}
              >
                <span className={styles.yourBusinessEyebrow}>Next Slot</span>
                <h3 className={styles.yourBusinessTitle}>Your business here</h3>
                <p className={styles.yourBusinessDesc}>
                  Message me on WhatsApp and get a free homepage concept built
                  for your clinic, coaching class or shop.
                </p>
                <span className={styles.yourBusinessCta}>
                  Get Free Concept on WhatsApp ↗
                </span>
              </a>
            )}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <p>
              No project in this category on the homepage preview.{" "}
              {isHomepage && (
                <Link href="/portfolio" className={styles.emptyLink}>
                  See all work →
                </Link>
              )}
            </p>
          </div>
        )}

        {/* Homepage Link to Full Portfolio */}
        {isHomepage && (
          <div className={styles.seeAllRow}>
            <Link href="/portfolio" className={styles.seeAllLink}>
              See all work →
            </Link>
          </div>
        )}

        {/* Bottom CTA Strip (Portfolio page only — Homepage uses HomeConceptBanner) */}
        {!isHomepage && (
          <div className={styles.ctaStrip}>
            <div>
              <p className={styles.ctaEyebrow}>Free Concept</p>
              <h2 className={styles.ctaHeading}>
                Your business next — get a free homepage concept on WhatsApp
              </h2>
            </div>

            <a
              href={WHATSAPP_CONCEPT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaButton}
            >
              Get Free Concept on WhatsApp
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
