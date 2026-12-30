import React from "react";
import { Button } from "@/components/ui/Button";
import { HeroMascot } from "@/components/sections/HeroMascot";
import { ScrollParallax } from "@/components/ui/ScrollParallax";
import { FREE_CHECK_WHATSAPP_URL } from "@/lib/contact-data";
import styles from "./Hero.module.css";

const WORDS_BEFORE = ["Websites", "that", "bring", "you"];
const WORDS_AFTER = ["not", "just", "compliments."];

export function Hero() {
  return (
    <section
      className={styles.heroSection}
      aria-label="Rayvix Digital Overview"
    >
      <div className={styles.breathingGlow} aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        <div className={styles.heroGrid}>
          {/* Left Editorial Column */}
          <div className={styles.copyCol}>
            <p className={styles.eyebrow}>
              <span className={styles.sectionNum} aria-hidden="true">01</span>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              <span>WEBSITES • BRANDING • GOOGLE • ADS</span>
            </p>

            {/* Accessible full text + staggered animated word reveal */}
            <h1
              className={styles.title}
              aria-label="Websites that bring you calls, not just compliments."
            >
              <span className="visually-hidden">
                Websites that bring you calls, not just compliments.
              </span>
              <span aria-hidden="true">
                {WORDS_BEFORE.map((word, idx) => (
                  <React.Fragment key={word}>
                    <span
                      className={styles.revealWord}
                      style={{ animationDelay: `${idx * 20}ms` }}
                    >
                      {word}
                    </span>{" "}
                  </React.Fragment>
                ))}
                <span
                  className={styles.revealWord}
                  style={{ animationDelay: `${WORDS_BEFORE.length * 20}ms` }}
                >
                  <span className={styles.goldUnderlineWord}>
                    <span className={styles.accent}>calls</span>
                    <span className={styles.underlineDraw} aria-hidden="true" />
                  </span>
                  ,
                </span>{" "}
                {WORDS_AFTER.map((word, idx) => (
                  <React.Fragment key={word}>
                    <span
                      className={styles.revealWord}
                      style={{
                        animationDelay: `${(WORDS_BEFORE.length + 1 + idx) * 20}ms`,
                      }}
                    >
                      {word}
                    </span>
                    {idx < WORDS_AFTER.length - 1 ? " " : ""}
                  </React.Fragment>
                ))}
              </span>
            </h1>

            <p className={styles.description}>
              Rayvix Digital builds websites, Google profiles and content for
              clinics, coaching institutes and local businesses in Mathura, Agra
              and Noida — so customers find you first, not your competitor.
            </p>

            <div className={styles.actions}>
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

            <p className={styles.proofStrip}>
              Live demo available • Mathura • Agra • Noida • Websites from ₹15,000
            </p>
          </div>

          {/* Right Peacock Mascot with subtle scroll parallax slower than headline */}
          <div className={styles.visualCol}>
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
    </section>
  );
}
