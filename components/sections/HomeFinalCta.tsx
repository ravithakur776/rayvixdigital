import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { STUDIO_TOUCHPOINTS, FREE_CHECK_WHATSAPP_URL } from "@/lib/contact-data";
import styles from "./HomeFinalCta.module.css";

const CTA_WORDS = ["Get", "your", "free", "check", "on", "WhatsApp."];

export function HomeFinalCta() {
  return (
    <section
      id="free-check"
      className={styles.section}
      aria-label="Get a free presence check on WhatsApp"
    >
      <div className={styles.glow} aria-hidden="true" />
      <div className="container">
        <div className={styles.inner} data-reveal="">
          <div className={styles.mascotWrap}>
            <Image
              src="/images/mascot-hero.webp"
              alt="Rayvix Digital mascot"
              width={720}
              height={821}
              sizes="(max-width: 639px) 170px, 240px"
              className={styles.mascotImg}
            />
          </div>

          <p className={styles.eyebrow}>
            <span aria-hidden="true">09</span>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            <span>Free Presence Check</span>
          </p>

          <h2
            className={styles.heading}
            aria-label="Get your free check on WhatsApp."
          >
            <span className="visually-hidden">
              Get your free check on WhatsApp.
            </span>
            <span aria-hidden="true">
              {CTA_WORDS.map((word, idx) => (
                <React.Fragment key={word}>
                  <span
                    className={styles.word}
                    style={{ animationDelay: `${idx * 45}ms` }}
                  >
                    {word}
                  </span>
                  {idx < CTA_WORDS.length - 1 ? " " : ""}
                </React.Fragment>
              ))}
            </span>
          </h2>

          <p className={styles.lead}>
            Send your business name or Google Maps link. I will reply with three
            honest things you can fix right away to show up better online — no
            obligation, no sales pitch.
          </p>

          <div className={styles.actions}>
            <span className={styles.pulseWrap}>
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
            </span>

            <Button href="/contact" variant="outline" size="lg">
              Or Send a Note by Email
            </Button>
          </div>

          <div className={styles.contactLine}>
            <a href={`tel:${STUDIO_TOUCHPOINTS.phoneRaw}`}>
              {STUDIO_TOUCHPOINTS.phone}
            </a>
            <span aria-hidden="true">·</span>
            <a href={`mailto:${STUDIO_TOUCHPOINTS.email}`}>
              {STUDIO_TOUCHPOINTS.email}
            </a>
            <span aria-hidden="true">·</span>
            <span>Mathura, Agra &amp; Noida</span>
          </div>
        </div>
      </div>
    </section>
  );
}
