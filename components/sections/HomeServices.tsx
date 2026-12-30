"use client";

import React, { useEffect, useRef } from "react";
import { SERVICES_DATA } from "@/lib/services-data";
import { ServiceGlowCard } from "@/components/sections/ServiceGlowCard";
import { gsap, registerGsap, prefersReducedMotion, MOTION } from "@/lib/motion";
import styles from "./HomeServices.module.css";

function ServiceIcon({ slug }: { slug: string }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    "data-draw-icon": "true",
  };

  switch (slug) {
    case "websites":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <line x1="3" y1="9" x2="21" y2="9" />
          <circle cx="7" cy="6.5" r="0.6" fill="currentColor" />
        </svg>
      );
    case "branding":
      return (
        <svg {...common}>
          <path d="M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7z" />
        </svg>
      );
    case "google-profile-local-seo":
      return (
        <svg {...common}>
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case "reels-content":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <polygon points="10 9 15 12 10 15 10 9" />
        </svg>
      );
    case "ads":
      return (
        <svg {...common}>
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
          <polyline points="17 6 23 6 23 12" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      );
  }
}

export function HomeServices() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;
    registerGsap();

    const ctx = gsap.context(() => {
      // Stroke icons draw on scroll via stroke-dashoffset
      const shapes = Array.from(
        section.querySelectorAll<SVGGeometryElement>(
          "svg[data-draw-icon] path, svg[data-draw-icon] rect, svg[data-draw-icon] line, svg[data-draw-icon] polyline, svg[data-draw-icon] polygon, svg[data-draw-icon] circle"
        )
      );

      shapes.forEach((shape) => {
        try {
          const len = shape.getTotalLength();
          if (!len || !Number.isFinite(len)) return;
          gsap.set(shape, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(shape, {
            strokeDashoffset: 0,
            duration: 0.9,
            ease: MOTION.easeMask,
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              once: true,
            },
          });
        } catch {
          // Skip elements without getTotalLength support
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} aria-label="What we do">
      <div className="container">
        <div className={styles.headerGrid} data-reveal="">
          <div>
            <p className={styles.eyebrow}>
              <span aria-hidden="true">03</span>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              <span>What We Do</span>
            </p>
            <h2 className={styles.heading}>
              Six practical services that bring you enquiries.
            </h2>
          </div>

          <p className={styles.lead}>
            Start with one service or combine them. Everything is built for
            local owners who want clear results, not complicated dashboards.
          </p>
        </div>

        <div className={styles.grid} data-reveal="">
          {SERVICES_DATA.map((service) => {
            const isFeatured = service.slug === "websites";
            return (
              <ServiceGlowCard
                key={service.slug}
                href={`/services/${service.slug}`}
                featured={isFeatured}
              >
                <div className={styles.cellTop}>
                  <span className={styles.iconBox}>
                    <ServiceIcon slug={service.slug} />
                  </span>
                  <span className={styles.topRight}>
                    {isFeatured && (
                      <span className={styles.featuredTag}>Core Build</span>
                    )}
                    <span className={styles.number}>{service.number}</span>
                    <span className={styles.arrow} aria-hidden="true">
                      →
                    </span>
                  </span>
                </div>
                <h3
                  className={`${styles.cellTitle} ${
                    isFeatured ? styles.cellTitleFeatured : ""
                  }`}
                >
                  {service.title}
                </h3>
                <p className={styles.cellLine}>{service.shortLine}</p>
                {isFeatured && (
                  <p className={styles.featuredMeta}>
                    From ₹15,000 · 2–4 weeks · Mobile-first
                  </p>
                )}
              </ServiceGlowCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
