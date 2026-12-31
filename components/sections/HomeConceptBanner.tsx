"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { WhatsAppQualifier } from "@/components/sections/WhatsAppQualifier";
import { WHATSAPP_CONCEPT_URL } from "@/lib/portfolio-data";
import { gsap, ScrollTrigger, registerGsap, isDesktopFinePointer, prefersReducedMotion } from "@/lib/motion";
import styles from "./HomeConceptBanner.module.css";

/**
 * Phases for sequential WhatsApp typing bubbles:
 * 1: typing dots before bubble 1
 * 2: bubble 1 visible ("Namaste! Free homepage concept chahiye.")
 * 3: typing dots before bubble 2
 * 4: bubble 2 visible ("Sending your custom mobile layout preview shortly")
 * 5: typing dots before draft preview card
 * 6: all bubbles + draft card visible
 */
export function HomeConceptBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const phoneScrollRef = useRef<HTMLDivElement>(null);
  const phoneHoverRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef<boolean>(false);
  // Start with typing dots visible so the phone screen is NEVER a blank black rectangle
  const [phase, setPhase] = useState<number>(1);

  useEffect(() => {
    const section = sectionRef.current;
    const phoneScroll = phoneScrollRef.current;
    const phoneHover = phoneHoverRef.current;
    if (!section) return;

    const timers: number[] = [];

    if (prefersReducedMotion()) {
      timers.push(window.setTimeout(() => setPhase(6), 0));
      return () => {
        timers.forEach((t) => window.clearTimeout(t));
      };
    }

    registerGsap();
    const isDesktop = window.innerWidth >= 1024;

    const startBubbleSequence = (instant = false) => {
      if (startedRef.current) return;
      startedRef.current = true;

      if (instant) {
        setPhase(6);
        return;
      }

      if (!isDesktop) {
        setPhase(2);
        timers.push(window.setTimeout(() => setPhase(4), 400));
        timers.push(window.setTimeout(() => setPhase(6), 800));
        return;
      }

      // Desktop: animated 3-dot typing indicator before each message bubble
      setPhase(1);
      timers.push(window.setTimeout(() => setPhase(2), 650));
      timers.push(window.setTimeout(() => setPhase(3), 950));
      timers.push(window.setTimeout(() => setPhase(4), 1600));
      timers.push(window.setTimeout(() => setPhase(5), 1900));
      timers.push(window.setTimeout(() => setPhase(6), 2450));
    };

    const checkImmediate = () => {
      const rect = section.getBoundingClientRect();
      if (rect.bottom < 0) {
        // Already jump-scrolled past -> show complete chat immediately
        startBubbleSequence(true);
      } else if (rect.top <= window.innerHeight * 0.92) {
        startBubbleSequence(false);
      }
    };

    const ctx = gsap.context(() => {
      // 1. Trigger sequence on entry, re-entry from bottom, or immediate visibility
      ScrollTrigger.create({
        trigger: section,
        start: "top 92%",
        toggleActions: "play none none none",
        onEnter: () => startBubbleSequence(false),
        onEnterBack: () => startBubbleSequence(false),
        onLeave: () => startBubbleSequence(true),
      });

      // 2. Desktop ScrollTrigger scrub 3D tilt: rotateY -18deg -> -6deg, rotateX 6deg -> 2deg
      if (phoneScroll && isDesktop) {
        gsap.set(phoneScroll, {
          transformPerspective: 1000,
          transformStyle: "preserve-3d",
        });

        gsap.fromTo(
          phoneScroll,
          { rotateY: -18, rotateX: 6 },
          {
            rotateY: -6,
            rotateX: 2,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 95%",
              end: "bottom 20%",
              scrub: 0.45,
            },
          }
        );
      }

      // 3. Desktop hover adds slight extra tilt toward cursor
      if (phoneHover && isDesktop && isDesktopFinePointer()) {
        gsap.set(phoneHover, { transformPerspective: 1000, transformStyle: "preserve-3d" });
        const qRY = gsap.quickTo(phoneHover, "rotateY", { duration: 0.35, ease: "power3.out" });
        const qRX = gsap.quickTo(phoneHover, "rotateX", { duration: 0.35, ease: "power3.out" });

        const onMove = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          const rect = phoneHover.getBoundingClientRect();
          const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2));
          const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2));
          qRY(nx * 6);
          qRX(-ny * 6);
        };

        const onLeave = () => {
          qRY(0);
          qRX(0);
        };

        phoneHover.addEventListener("pointermove", onMove, { passive: true });
        phoneHover.addEventListener("pointerleave", onLeave);

        return () => {
          phoneHover.removeEventListener("pointermove", onMove);
          phoneHover.removeEventListener("pointerleave", onLeave);
        };
      }
    }, section);

    // Safety fallback for fast/jump scrolling
    const initTimer = window.setTimeout(checkImmediate, 150);
    const onScroll = () => checkImmediate();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.clearTimeout(initTimer);
      window.removeEventListener("scroll", onScroll);
      timers.forEach((t) => window.clearTimeout(t));
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-label="Free homepage concept on WhatsApp"
    >
      <div className="container">
        <div className={styles.panel} data-reveal="">
          <div className={styles.glow} aria-hidden="true" />

          {/* Left Copy */}
          <div className={styles.copyCol}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              <span>Free Concept Preview</span>
            </p>
            <h2 className={styles.heading}>
              See how your website could look before you spend a rupee.
            </h2>
            <p className={styles.lead}>
              Send your business name on WhatsApp. I will reply with a clean
              homepage preview tailored for your clinic, coaching class or shop.
            </p>

            <div className={styles.actions}>
              <Button
                href={WHATSAPP_CONCEPT_URL}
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
                Get My Free Concept
              </Button>
            </div>
          </div>

          {/* Right Visual Peak: 3D Scroll-Tilting Phone + Mascot */}
          <div className={styles.visualCol}>
            <div ref={phoneScrollRef} className={styles.phoneScrollWrap} data-concept-phone="">
              <div ref={phoneHoverRef} className={styles.phoneMock} aria-hidden="true">
                <div className={styles.phoneBar}>
                  <span className={styles.phoneDot} />
                  <span>Rayvix Digital · online</span>
                </div>

                <div className={styles.chatArea}>
                  {phase === 1 && (
                    <div className={`${styles.typingBubble} ${styles.typingIn}`} data-typing="1">
                      <span />
                      <span />
                      <span />
                    </div>
                  )}

                  {phase >= 2 && (
                    <div className={`${styles.chatIn} ${styles.bubblePop}`} data-chat-step="1">
                      Namaste! Free homepage concept chahiye.
                    </div>
                  )}

                  {phase === 3 && (
                    <div className={`${styles.typingBubble} ${styles.typingOut}`} data-typing="2">
                      <span />
                      <span />
                      <span />
                    </div>
                  )}

                  {phase >= 4 && (
                    <div className={`${styles.chatOut} ${styles.bubblePop}`} data-chat-step="2">
                      Sending your custom mobile layout preview shortly
                    </div>
                  )}

                  {phase === 5 && (
                    <div className={`${styles.typingBubble} ${styles.typingOut}`} data-typing="3">
                      <span />
                      <span />
                      <span />
                    </div>
                  )}

                  {phase >= 6 && (
                    <div className={`${styles.previewCard} ${styles.bubblePop}`} data-chat-step="3">
                      <span className={styles.previewLabel}>DRAFT</span>
                      <span className={styles.previewTitle}>Your Business</span>
                      <span className={styles.previewLine} />
                    </div>
                  )}

                  {phase < 6 && <div className={styles.heightReserve} />}
                </div>
              </div>
            </div>

            <div className={styles.mascotWrap}>
              <Image
                src="/images/mascot-contact.webp"
                alt="Rayvix Digital mascot"
                width={640}
                height={734}
                sizes="(max-width: 767px) 150px, 210px"
                className={styles.mascotImg}
              />
            </div>
          </div>

          {/* Bottom band inside panel: Zero-backend qualifying WhatsApp chip micro-form */}
          <div className={styles.qualifierBand}>
            <WhatsAppQualifier compact />
          </div>
        </div>
      </div>
    </section>
  );
}
