"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { STUDIO_TOUCHPOINTS, FREE_CHECK_WHATSAPP_URL } from "@/lib/contact-data";
import { isDesktopFinePointer, prefersReducedMotion } from "@/lib/motion";
import styles from "./HomeFinalCta.module.css";

const CTA_WORDS = ["Get", "your", "free", "check", "on", "WhatsApp."];

export function HomeFinalCta() {
  const sectionRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const glow = glowRef.current;
    if (!section || !glow || !isDesktopFinePointer() || prefersReducedMotion()) {
      return;
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = section.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
      const y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
      glow.style.background = `radial-gradient(ellipse 46% 52% at ${x.toFixed(1)}% ${y.toFixed(1)}%, rgba(92, 26, 36, 0.16) 0%, rgba(201, 162, 39, 0.08) 45%, transparent 74%)`;
    };

    section.addEventListener("pointermove", onMove, { passive: true });
    return () => section.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="free-check"
      className={styles.section}
      aria-label="Get a free presence check on WhatsApp"
    >
      <div ref={glowRef} className={styles.glow} aria-hidden="true" />
      <div className="container">
        <div className={styles.inner} data-reveal="">
          {/* Unique peacock pose (mascot-peek-v2.webp — distinct from Hero & Concept Banner!) */}
          <div className={styles.mascotMedallion}>
            <Image
              src="/images/mascot-peek-v2.webp"
              alt="Rayvix Digital mascot"
              width={256}
              height={256}
              sizes="112px"
              className={styles.mascotImg}
            />
          </div>

          <p className="eyebrow-pill">09 · Free Presence Check</p>

          <h2
            className={styles.heading}
            aria-label="Get your free check on WhatsApp."
          >
            {CTA_WORDS.map((word, idx) => (
              <React.Fragment key={word}>
                {word === "WhatsApp." ? (
                  <em className={styles.italicWord}>{word}</em>
                ) : (
                  <span className={styles.word}>{word}</span>
                )}
                {idx < CTA_WORDS.length - 1 ? " " : ""}
              </React.Fragment>
            ))}
          </h2>

          <p className={styles.lead}>
            Send your business name or Google Maps link. I will reply with three
            honest things you can fix right away to show up better online — no
            obligation, no sales pitch.
          </p>

          <div className={styles.actions}>
            <MagneticButton strength={12} radius={80}>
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

            <Button href="/contact" variant="outline" size="lg">
              Or Send a Note by Email
            </Button>
          </div>

          <p className={styles.responsePromise}>
            Replies on WhatsApp · 9am–9pm · Hindi &amp; English
          </p>

          <div className={styles.contactLine}>
            <a href={`tel:${STUDIO_TOUCHPOINTS.phoneRaw}`}>{STUDIO_TOUCHPOINTS.phone}</a>
            <span aria-hidden="true">·</span>
            <a href={`mailto:${STUDIO_TOUCHPOINTS.email}`}>{STUDIO_TOUCHPOINTS.email}</a>
            <span aria-hidden="true">·</span>
            <span>Mathura, Agra &amp; Noida</span>
          </div>
        </div>
      </div>
    </section>
  );
}
