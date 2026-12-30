import React from "react";
import Image from "next/image";
import { ScrollParallax } from "@/components/ui/ScrollParallax";
import styles from "./HomeFounder.module.css";

const TRUST_CHIPS = [
  "Mathura · Agra · Noida",
  "Direct with founder",
  "Hindi & English",
];

export function HomeFounder() {
  return (
    <section className={styles.section} aria-label="About the founder">
      <div className="container">
        <div className={styles.grid} data-reveal="">
          {/* Founder Photo with slow scroll parallax & gold frame */}
          <ScrollParallax speed={0.05} className={styles.photoOuter}>
            <div className={styles.photoFrame}>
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

          {/* Story with large gold pull-quote + 3 trust chips */}
          <div className={styles.copy}>
            <p className={styles.eyebrow}>
              <span aria-hidden="true">06</span>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              <span>Founder</span>
            </p>

            <h2 className={styles.heading}>Ravi Thakur, Founder</h2>

            <blockquote className={styles.pullQuote}>
              “When you message Rayvix Digital, you talk directly to me from day
              one to launch.”
            </blockquote>

            <p className={styles.storyLine}>
              I started Rayvix Digital because too many good clinics, coaching
              centres and local businesses lose customers simply because they
              look hard to find or outdated online. Strategy, design and
              delivery — with no hand-offs and no junior team learning on your
              budget.
            </p>

            <div className={styles.chips}>
              {TRUST_CHIPS.map((chip) => (
                <span key={chip} className={styles.chip}>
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
