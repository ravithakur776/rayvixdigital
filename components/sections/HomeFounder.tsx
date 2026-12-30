"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ScrollParallax } from "@/components/ui/ScrollParallax";
import { gsap, registerGsap, prefersReducedMotion, MOTION } from "@/lib/motion";
import styles from "./HomeFounder.module.css";

const PULL_QUOTE_WORDS =
  "“When you message Rayvix Digital, you talk directly to me from day one to launch.”".split(
    " "
  );

const TRUST_CHIPS = [
  "Mathura · Agra · Noida",
  "Direct with founder",
  "Hindi & English",
];

export function HomeFounder() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;
    registerGsap();

    const ctx = gsap.context(() => {
      // Pull-quote words scrub from dim -> bright gold
      const words = section.querySelectorAll("[data-quote-word]");
      if (words.length) {
        gsap.fromTo(
          words,
          { opacity: 0.25 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: section.querySelector("[data-quote-block]"),
              start: "top 82%",
              end: "bottom 55%",
              scrub: 0.4,
            },
          }
        );
      }

      // Trust chips stagger
      const chips = section.querySelectorAll("[data-trust-chip]");
      if (chips.length) {
        gsap.fromTo(
          chips,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: MOTION.easeEntrance,
            stagger: 0.09,
            scrollTrigger: {
              trigger: chips[0],
              start: "top 90%",
              once: true,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-label="About the founder"
    >
      {/* Oversized outlined background type with slow parallax */}
      <ScrollParallax speed={-0.06} className={styles.bgWordWrap}>
        <span className={styles.bgWord} aria-hidden="true">
          MATHURA
        </span>
      </ScrollParallax>

      <div className="container">
        <div className={styles.grid}>
          {/* Founder Photo with clip-path mask reveal & slow parallax */}
          <ScrollParallax speed={0.05} className={styles.photoOuter}>
            <div className={styles.photoFrame} data-mask-img="">
              <Image
                src="/images/ravi-thakur-v2.jpg"
                alt="Ravi Thakur, Founder of Rayvix Digital, Mathura"
                fill
                loading="lazy"
                sizes="(max-width: 900px) 100vw, 400px"
                className={styles.photoImg}
              />
            </div>
          </ScrollParallax>

          {/* Story with scrubbed pull-quote + staggered trust chips */}
          <div className={styles.copy}>
            <p className={styles.eyebrow} data-reveal="">
              <span aria-hidden="true">06</span>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              <span>Founder</span>
            </p>

            <h2 className={styles.heading} data-reveal="">
              Ravi Thakur, Founder
            </h2>

            <blockquote className={styles.pullQuote} data-quote-block="">
              {PULL_QUOTE_WORDS.map((word, idx) => (
                <React.Fragment key={`${word}-${idx}`}>
                  <span data-quote-word="">{word}</span>
                  {idx < PULL_QUOTE_WORDS.length - 1 ? " " : ""}
                </React.Fragment>
              ))}
            </blockquote>

            <p className={styles.storyLine} data-reveal="">
              I started Rayvix Digital because too many good clinics, coaching
              centres and local businesses lose customers simply because they
              look hard to find or outdated online. Strategy, design and
              delivery — with no hand-offs and no junior team learning on your
              budget.
            </p>

            <div className={styles.chips}>
              {TRUST_CHIPS.map((chip) => (
                <span key={chip} className={styles.chip} data-trust-chip="">
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
