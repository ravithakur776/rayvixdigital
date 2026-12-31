"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  gsap,
  ScrollTrigger,
  registerGsap,
  prefersReducedMotion,
  MOTION,
} from "@/lib/motion";

/**
 * Bulletproof GSAP ScrollTrigger reveal system across all pages:
 * - Individual ScrollTrigger per [data-reveal] with toggleActions: "play none none none", start: "top 90%"
 * - Safety fallback #1: any element already in OR above the viewport on load/refresh is immediately visible
 * - Safety fallback #2: rAF-throttled scroll check guarantees fast/jump scrolling NEVER leaves any element invisible
 * - [data-mask-img]: clip-path reveal + inner parallax scale 1.12 -> 1
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    registerGsap();

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );

    const revealImmediately = (el: HTMLElement) => {
      if (el.getAttribute("data-reveal-state") === "visible") return;
      el.setAttribute("data-reveal-state", "visible");
      gsap.killTweensOf(el);
      gsap.to(el, {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 0.45,
        ease: MOTION.easeEntrance,
        overwrite: "auto",
        clearProps: "transform",
      });
    };

    const forceVisibleInstant = (el: HTMLElement) => {
      el.setAttribute("data-reveal-state", "visible");
      gsap.killTweensOf(el);
      gsap.set(el, { opacity: 1, y: 0, rotateX: 0, clearProps: "transform" });
    };

    if (prefersReducedMotion()) {
      targets.forEach(forceVisibleInstant);
      return;
    }

    const isDesktop = window.innerWidth >= 1024;
    const triggers: ScrollTrigger[] = [];

    const ctx = gsap.context(() => {
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        // Already visible OR already scrolled past on load/navigation -> show immediately
        if (rect.top <= window.innerHeight * 0.92) {
          forceVisibleInstant(el);
          return;
        }

        el.setAttribute("data-reveal-state", "hidden");
        gsap.set(el, {
          opacity: 0,
          y: isDesktop ? 22 : 14,
          rotateX: isDesktop ? 3 : 0,
          transformPerspective: 1000,
        });

        const tween = gsap.to(el, {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: MOTION.durationEntrance,
          ease: MOTION.easeEntrance,
          paused: true,
          clearProps: "transform",
          onStart: () => el.setAttribute("data-reveal-state", "visible"),
        });

        const st = ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          onEnter: () => {
            el.setAttribute("data-reveal-state", "visible");
            tween.play();
          },
          onEnterBack: () => revealImmediately(el),
          // If a jump-scroll skips past the entire element, reveal instantly
          onLeave: () => forceVisibleInstant(el),
          toggleActions: "play none none none",
        });
        triggers.push(st);
      });

      // Clip-path mask reveals + subtle inner image scale parallax
      const maskImgs = Array.from(
        document.querySelectorAll<HTMLElement>("[data-mask-img]")
      );
      maskImgs.forEach((wrap) => {
        const img = wrap.querySelector("img");
        const rect = wrap.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.95) {
          gsap.set(wrap, { clipPath: "inset(0% 0% 0% 0%)" });
        } else {
          gsap.fromTo(
            wrap,
            { clipPath: "inset(8% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: MOTION.durationMask,
              ease: MOTION.easeMask,
              scrollTrigger: {
                trigger: wrap,
                start: "top 90%",
                toggleActions: "play none none none",
              },
            }
          );
        }
        if (img && isDesktop) {
          gsap.fromTo(
            img,
            { scale: 1.12 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: wrap,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.5,
              },
            }
          );
        }
      });
    });

    // Safety sweep: on any fast/jump scroll or resize, guarantee nothing in/above viewport stays hidden
    let rafId = 0;
    const sweepVisible = () => {
      rafId = 0;
      const vh = window.innerHeight;
      for (const el of targets) {
        if (el.getAttribute("data-reveal-state") === "visible") continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh * 0.94) {
          if (rect.bottom < 0) {
            forceVisibleInstant(el);
          } else {
            revealImmediately(el);
          }
        }
      }
    };

    const scheduleSweep = () => {
      if (!rafId) rafId = window.requestAnimationFrame(sweepVisible);
    };

    window.addEventListener("scroll", scheduleSweep, { passive: true });
    window.addEventListener("resize", scheduleSweep, { passive: true });
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      sweepVisible();
    }, 180);
    const lateTimer = window.setTimeout(sweepVisible, 700);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(refreshTimer);
      window.clearTimeout(lateTimer);
      window.removeEventListener("scroll", scheduleSweep);
      window.removeEventListener("resize", scheduleSweep);
      triggers.forEach((st) => st.kill());
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
