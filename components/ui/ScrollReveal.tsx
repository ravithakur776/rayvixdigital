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
 * Global GSAP ScrollTrigger.batch choreography across all pages:
 * - [data-reveal]: staggered depth settle (slight rotateX on desktop + rise + fade, once)
 * - [data-mask-img]: clip-path reveal + inner image scale parallax 1.12 -> 1
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    registerGsap();

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );

    if (prefersReducedMotion()) {
      targets.forEach((el) => {
        el.setAttribute("data-reveal-state", "visible");
        gsap.set(el, { clearProps: "all", opacity: 1, y: 0, rotateX: 0 });
      });
      return;
    }

    const isDesktop = window.innerWidth >= 1024;

    const ctx = gsap.context(() => {
      const belowFold: HTMLElement[] = [];
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.94) {
          el.setAttribute("data-reveal-state", "visible");
        } else {
          el.setAttribute("data-reveal-state", "hidden");
          gsap.set(el, {
            opacity: 0,
            y: isDesktop ? 26 : 16,
            rotateX: isDesktop ? 3.5 : 0,
            transformPerspective: 1000,
          });
          belowFold.push(el);
        }
      });

      if (belowFold.length) {
        ScrollTrigger.batch(belowFold, {
          start: "top 88%",
          once: true,
          onEnter: (batch) => {
            batch.forEach((el) =>
              el.setAttribute("data-reveal-state", "visible")
            );
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              rotateX: 0,
              duration: MOTION.durationEntrance,
              ease: MOTION.easeEntrance,
              stagger: { amount: 0.24, from: "start" },
              clearProps: "transform",
            });
          },
        });
      }

      const maskImgs = Array.from(
        document.querySelectorAll<HTMLElement>("[data-mask-img]")
      );
      maskImgs.forEach((wrap) => {
        const img = wrap.querySelector("img");
        gsap.fromTo(
          wrap,
          { clipPath: "inset(8% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: MOTION.durationMask,
            ease: MOTION.easeMask,
            scrollTrigger: {
              trigger: wrap,
              start: "top 86%",
              once: true,
            },
          }
        );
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

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 140);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
