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
      glow.style.background = `radial-gradient(ellipse 52% 58% at ${x.toFixed(1)}% ${y.toFixed(1)}%, rgba(116, 26, 40, 0.5) 0%, rgba(74, 14, 23, 0.18) 45%, transparent 74%)`;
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
          </h2>

          <p className={styles.lead}>
            Send your business name or Google Maps link. I will reply with three
            honest things you can fix right away to show up better online — no
            obligation, no sales pitch.
          </p>

          <div className={styles.actions}>
            <MagneticButton strength={12} className={styles.pulseWrap}>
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
