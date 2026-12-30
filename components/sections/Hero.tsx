import React from "react";
import { Button } from "@/components/ui/Button";
import { HeroMascot } from "@/components/sections/HeroMascot";
import { HeroMotion } from "@/components/sections/HeroMotion";
import { ScrollParallax } from "@/components/ui/ScrollParallax";
import { FREE_CHECK_WHATSAPP_URL } from "@/lib/contact-data";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section
      className={styles.heroSection}
      aria-label="Rayvix Digital Overview"
    >
      <div className={styles.breathingGlow} aria-hidden="true" />
      <HeroMotion>
        <div className={`container ${styles.inner}`}>
          <div className={styles.heroGrid}>
            {/* Left Editorial Column */}
            <div className={styles.copyCol}>
              <p className={styles.eyebrow} data-hero="eyebrow">
                <span className={styles.sectionNum} aria-hidden="true">01</span>
                <span className={styles.eyebrowLine} aria-hidden="true" />
                <span>WEBSITES • BRANDING • GOOGLE • ADS</span>
              </p>

              {/* Real spaces between every word and line in markup */}
              <h1
                className={styles.title}
                aria-label="Websites that bring you calls, not just compliments."
              >
                <span className={styles.lineMask}>
                  <span className={styles.lineInner} data-hero="line">
                    Websites that
                  </span>
                </span>{" "}
                <span className={styles.lineMask}>
                  <span className={styles.lineInner} data-hero="line">
                    bring you{" "}
                    <span className={styles.goldUnderlineWord}>
                      <span className={styles.accent}>calls</span>
                      <span
                        className={styles.underlineDraw}
                        data-hero="underline"
                        aria-hidden="true"
                      />
                    </span>
                    , not
                  </span>
                </span>{" "}
                <span className={styles.lineMask}>
                  <span className={styles.lineInner} data-hero="line">
                    just compliments.
                  </span>
                </span>
              </h1>

              <p className={styles.description} data-hero="desc">
                Rayvix Digital builds websites, Google profiles and content for
                clinics, coaching institutes and local businesses in Mathura, Agra
                and Noida — so customers find you first, not your competitor.
              </p>

              <div className={styles.actions} data-hero="ctas">
                <Button
                  href={FREE_CHECK_WHATSAPP_URL}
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

              <p className={styles.proofStrip} data-hero="meta">
                Live demo available • Mathura • Agra • Noida • Websites from ₹15,000
              </p>
            </div>

            {/* Right Peacock Mascot with scroll parallax & intro feather-fan rotation */}
            <div className={styles.visualCol} data-hero="mascot">
              <ScrollParallax speed={0.07}>
                <HeroMascot />
              </ScrollParallax>
            </div>
          </div>

          {/* Simple Local Info Strip */}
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
      </HeroMotion>
    </section>
  );
}
