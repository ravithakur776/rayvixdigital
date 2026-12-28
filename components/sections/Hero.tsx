import React from "react";
import { Button } from "@/components/ui/Button";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section
      className={styles.heroSection}
      aria-label="Rayvix Digital Overview"
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.heroGrid}>
          {/* Left Editorial Column */}
          <div className={styles.copyCol}>
            <p className={styles.eyebrow}>
              <span className={styles.sectionNum} aria-hidden="true">01</span>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              <span>WEBSITES • BRANDING • GOOGLE • ADS</span>
            </p>

            {/* Masked word/line reveal with self-drawing gold underline */}
            <h1 className={styles.title}>
              <span className={styles.maskLine}>
                <span className={styles.revealWord} style={{ animationDelay: "0ms" }}>
                  Websites that bring
                </span>
              </span>{" "}
              <span className={styles.maskLine}>
                <span className={styles.revealWord} style={{ animationDelay: "90ms" }}>
                  you{" "}
                  <span className={styles.goldUnderlineWord}>
                    <span className={styles.accent}>calls</span>
                    <span className={styles.underlineDraw} aria-hidden="true" />
                  </span>
                  ,
                </span>
              </span>{" "}
              <span className={styles.maskLine}>
                <span className={styles.revealWord} style={{ animationDelay: "180ms" }}>
                  not just compliments.
                </span>
              </span>
            </h1>

            <p className={styles.description}>
              Rayvix Digital builds websites, Google profiles and content for
              clinics, coaching institutes and local businesses in Mathura, Agra
              and Noida — so customers find you first, not your competitor.
            </p>

            <div className={styles.actions}>
              <Button
                href="#free-check"
                variant="primary"
                size="lg"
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
                Get My Free Check
              </Button>

              <Button href="#work" variant="outline" size="lg">
                See Our Work
              </Button>
            </div>
          </div>

          {/* Right Typographic & Placeholder Frame (No AI poster image) */}
          <div className={styles.visualCol}>
            <div
              className={styles.placeholderFrame}
              role="img"
              aria-label="Website screenshot placeholder — replace with real client website preview"
            >
              <div className={styles.frameGrid} aria-hidden="true" />
              <div className={styles.frameMonogram} aria-hidden="true">
                RV
              </div>

              <div className={styles.frameTopBar} aria-hidden="true">
                <span className={styles.frameIndex}>00 / HERO PREVIEW</span>
                <span className={styles.frameDots}>
                  <span />
                  <span />
                  <span />
                </span>
              </div>

              <div className={styles.frameCenter} aria-hidden="true">
                <span className={styles.frameRule} />
                <span className={styles.framePlaceholderLabel}>
                  Screenshot Placeholder
                </span>
                <span className={styles.framePlaceholderHint}>
                  Replace with a real client website or Google Maps preview
                </span>
                <span className={styles.frameRule} />
              </div>

              <div className={styles.frameWireframe} aria-hidden="true">
                <span className={styles.wireBarWide} />
                <span className={styles.wireBarShort} />
              </div>
            </div>
          </div>
        </div>

        {/* Simple Local Info Strip (No fake numbers or badges) */}
        <div className={styles.metaStrip}>
          <div className={styles.metaItem}>
            <span className={styles.metaDot} aria-hidden="true" />
            <span>Mathura · Agra · Noida</span>
          </div>
          <div className={styles.metaItem}>
            <span>Direct work with the founder</span>
          </div>
          <div className={styles.metaItem}>
            <span>Hindi &amp; English support</span>
          </div>
        </div>
      </div>
    </section>
  );
}
