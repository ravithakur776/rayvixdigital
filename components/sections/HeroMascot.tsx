"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, registerGsap, isDesktopFinePointer, prefersReducedMotion } from "@/lib/motion";
import styles from "./HeroMascot.module.css";

/**
 * Living Mascot:
 * - Idle: gentle breathing float (y ±8px, 3s, sine.inOut, yoyo) + slight rotation (±1.5deg)
 * - Cursor tracking (desktop): rotateY/rotateX max ±10deg, translate max ±12px with GSAP quickTo;
 *   resets smoothly when cursor leaves the hero section
 * - Blink: two matched eyelid shapes positioned over the peacock's eyes + subtle scaleY 0.985 squash every 4s
 * - CTA hover: hovering the primary hero CTA triggers a happy bounce (y -14px, rotation, elastic ease back)
 * - prefers-reduced-motion: all animations disabled, static image
 */
export function HeroMascot() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const bounceRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const eyelidLRef = useRef<HTMLSpanElement>(null);
  const eyelidRRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const tilt = tiltRef.current;
    const bounce = bounceRef.current;
    const floater = floatRef.current;
    const eyeL = eyelidLRef.current;
    const eyeR = eyelidRRef.current;

    if (!stage || !tilt || !bounce || !floater) return;
    if (prefersReducedMotion()) return;

    registerGsap();
    const isDesktop = isDesktopFinePointer();
    const heroSection = stage.closest("section");

    const ctx = gsap.context(() => {
      // 1. Idle breathing float: y ±8px, ±1.5deg, 3s, sine.inOut, yoyo
      gsap.fromTo(
        floater,
        { y: 8, rotation: -1.5 },
        {
          y: -8,
          rotation: 1.5,
          duration: 3,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        }
      );

      // 2. Blink every 4s: two eyelid overlays + subtle scaleY 0.98 squash
      if (eyeL && eyeR) {
        gsap.set([eyeL, eyeR], { scaleY: 0, transformOrigin: "50% 0%" });
        const blinkTl = gsap.timeline({ repeat: -1, repeatDelay: 3.65 });
        blinkTl
          .to([eyeL, eyeR], {
            scaleY: 1,
            duration: 0.085,
            ease: "power2.in",
          })
          .to(
            stage,
            {
              scaleY: 0.98,
              duration: 0.085,
              ease: "power2.in",
              transformOrigin: "50% 90%",
            },
            "<"
          )
          .to([eyeL, eyeR], {
            scaleY: 0,
            duration: 0.12,
            ease: "power2.out",
          })
          .to(
            stage,
            {
              scaleY: 1,
              duration: 0.16,
              ease: "power2.out",
            },
            "<"
          );
      }

      // 3. Happy bounce when hovering the hero's primary CTA
      const ctaBtn = document.querySelector("[data-hero='ctas'] a");
      let bounceTl: gsap.core.Timeline | null = null;
      const onCtaEnter = () => {
        bounceTl?.kill();
        bounceTl = gsap.timeline();
        bounceTl
          .to(bounce, {
            y: -14,
            rotation: 4.5,
            scale: 1.03,
            duration: 0.2,
            ease: "power2.out",
          })
          .to(bounce, {
            y: 0,
            rotation: 0,
            scale: 1,
            duration: 0.72,
            ease: "elastic.out(1.2, 0.38)",
          });
      };
      ctaBtn?.addEventListener("pointerenter", onCtaEnter);

      // 4. Desktop cursor tracking with GSAP quickTo
      if (isDesktop && heroSection) {
        gsap.set(tilt, { transformPerspective: 900, transformStyle: "preserve-3d" });

        const qx = gsap.quickTo(tilt, "x", { duration: 0.45, ease: "power3.out" });
        const qy = gsap.quickTo(tilt, "y", { duration: 0.45, ease: "power3.out" });
        const qRotY = gsap.quickTo(tilt, "rotateY", { duration: 0.45, ease: "power3.out" });
        const qRotX = gsap.quickTo(tilt, "rotateX", { duration: 0.45, ease: "power3.out" });

        const onHeroMove = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          const rect = heroSection.getBoundingClientRect();
          const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2));
          const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2));
          qx(nx * 12);
          qy(ny * 12);
          qRotY(nx * 10);
          qRotX(-ny * 10);
        };

        const onHeroLeave = () => {
          qx(0);
          qy(0);
          qRotY(0);
          qRotX(0);
        };

        heroSection.addEventListener("pointermove", onHeroMove, { passive: true });
        heroSection.addEventListener("pointerleave", onHeroLeave);
        document.addEventListener("pointerleave", onHeroLeave);

        return () => {
          ctaBtn?.removeEventListener("pointerenter", onCtaEnter);
          heroSection.removeEventListener("pointermove", onHeroMove);
          heroSection.removeEventListener("pointerleave", onHeroLeave);
          document.removeEventListener("pointerleave", onHeroLeave);
        };
      }

      return () => {
        ctaBtn?.removeEventListener("pointerenter", onCtaEnter);
      };
    }, stage);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={stageRef} className={styles.stage} data-mascot="hero">
      <div className={styles.glow} aria-hidden="true" />
      <div ref={tiltRef} className={styles.tiltLayer} data-mascot-tilt="">
        <div ref={bounceRef} className={styles.bounceLayer} data-mascot-bounce="">
          <div ref={floatRef} className={styles.floatLayer} data-mascot-float="">
            <Image
              src="/images/mascot-hero.webp"
              alt="Rayvix Digital mascot"
              width={720}
              height={821}
              priority
              fetchPriority="high"
              sizes="(max-width: 639px) 220px, (max-width: 1023px) 290px, 410px"
              className={styles.img}
            />
            {/* Two peacock-teal eyelid overlays positioned over the mascot's eyes */}
            <span
              ref={eyelidLRef}
              className={`${styles.eyelid} ${styles.eyelidLeft}`}
              data-mascot-eyelid="left"
              aria-hidden="true"
            />
            <span
              ref={eyelidRRef}
              className={`${styles.eyelid} ${styles.eyelidRight}`}
              data-mascot-eyelid="right"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
