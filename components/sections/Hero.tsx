import React from "react";
import { Button } from "@/components/ui/Button";
import { HeroMascot } from "@/components/sections/HeroMascot";
import { HeroMotion } from "@/components/sections/HeroMotion";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { ScrollParallax } from "@/components/ui/ScrollParallax";
import { FREE_CHECK_WHATSAPP_URL } from "@/lib/contact-data";
import styles from "./Hero.module.css";

const GOLD_MOTES = [
  { left: "12%", top: "24%", size: 4, delay: "0s", dur: "14s" },
  { left: "38%", top: "14%", size: 3, delay: "-3s", dur: "18s" },
  { left: "64%", top: "28%", size: 4, delay: "-6s", dur: "16s" },
  { left: "86%", top: "18%", size: 3, delay: "-9s", dur: "15s" },
  { left: "56%", top: "74%", size: 3.5, delay: "-4s", dur: "19s" },
  { left: "24%", top: "82%", size: 2.5, delay: "-11s", dur: "17s" },
];

export function Hero() {
  return (
    <section
      className={styles.heroSection}
      aria-label="Rayvix Digital Overview"
    >
      <div className={styles.grainOverlay} aria-hidden="true" />
      <div className={styles.breathingGlow} aria-hidden="true" />

      {/* Subtle slow-drifting gold motes (desktop only, reduced-motion safe) */}
      <div className={styles.motes} aria-hidden="true">
        {GOLD_MOTES.map((m, idx) => (
          <span
            key={idx}
            className={styles.mote}
            style={{
              left: m.left,
              top: m.top,
              width: `${m.size}px`,
              height: `${m.size}px`,
              animationDelay: m.delay,
              animationDuration: m.dur,
            }}
          />
        ))}
      </div>

      <HeroMotion>
        <div className={`container ${styles.inner}`}>
          <div className={styles.heroGrid}>
            {/* Left Editorial Column */}
            <div className={styles.copyCol}>
              <p className="eyebrow-pill" data-hero="eyebrow">
                <span>01 · Websites • Branding • Google • Ads</span>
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
                      <em className={styles.accent}>calls</em>
                      <span
                        className={styles.underlineDraw}
                        data-hero="underline"
                        aria-hidden="true"
                      />
                    </span>{", not"}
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
                <MagneticButton strength={10} radius={72}>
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
                </MagneticButton>

                <Button href="#work" variant="outline" size="lg">
                  See Our Work
                </Button>
              </div>

              <p className={styles.proofStrip} data-hero="meta">
                Live demo available • Mathura • Agra • Noida • Websites from ₹15,000
              </p>
            </div>

            {/* Right Peacock Mascot with scroll parallax & living motion */}
            <div className={styles.visualCol} data-hero="mascot">
              <ScrollParallax speed={0.07}>
                <HeroMascot />
              </ScrollParallax>
            </div>
          </div>
        </div>
      </HeroMotion>

      {/* Crisp Animated Scroll Indicator (desktop only) */}
      <div className={styles.scrollCue} aria-hidden="true">
        <span className={styles.scrollLabel}>Scroll</span>
        <span className={styles.scrollRail}>
          <span className={styles.scrollLine} />
        </span>
      </div>
    </section>
  );
}
