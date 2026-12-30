import React from "react";
import styles from "./ProofArtefacts.module.css";

/**
 * Honest Proof Artefacts:
 * 1. Sample 3-point free online presence check (clearly labelled SAMPLE — no fake client)
 * 2. Service-area map strip: Mathura · Agra · Noida
 */
export function ProofArtefacts() {
  return (
    <section className={styles.section} aria-label="Sample free check and service area">
      <div className="container">
        <div className={styles.grid}>
          {/* Sample 3-point Free Check Card */}
          <article className={styles.sampleCard} data-reveal="">
            <div className={styles.topRow}>
              <span className={styles.sampleBadge}>SAMPLE</span>
              <span className={styles.sampleMeta}>3-Point Online Presence Check</span>
            </div>
            <h2 className={styles.heading}>
              What you actually receive on WhatsApp
            </h2>
            <ol className={styles.checks}>
              <li>
                <span className={styles.num}>01</span>
                <div>
                  <strong>Google Maps &amp; Reviews Check</strong>
                  <p>Are categories, timings, photos and your direct review link properly set up?</p>
                </div>
              </li>
              <li>
                <span className={styles.num}>02</span>
                <div>
                  <strong>Mobile Speed &amp; Contact Check</strong>
                  <p>Can someone on a phone find your number and message you on WhatsApp in one tap?</p>
                </div>
              </li>
              <li>
                <span className={styles.num}>03</span>
                <div>
                  <strong>One Clear Next Step</strong>
                  <p>Plain Hindi or English summary — what to fix free yourself and what we can build.</p>
                </div>
              </li>
            </ol>
          </article>

          {/* Service Area Map Strip: Mathura · Agra · Noida */}
          <article className={styles.mapCard} data-reveal="">
            <span className={styles.mapEyebrow}>SERVICE AREA</span>
            <h2 className={styles.mapHeading}>Mathura · Agra · Noida</h2>
            <p className={styles.mapDesc}>
              Based in Mathura, working directly with clinics, coaching institutes,
              hotels and shops across the corridor — remote or over WhatsApp.
            </p>

            <div className={styles.routeMap} role="img" aria-label="Route connecting Mathura, Agra and Noida">
              <svg viewBox="0 0 360 120" className={styles.routeSvg} fill="none">
                <path
                  d="M 42 74 Q 130 22, 184 62 T 318 46"
                  stroke="rgba(223, 201, 171, 0.5)"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                />
                {/* Mathura (Home Base) */}
                <circle cx="42" cy="74" r="9" fill="rgba(223, 201, 171, 0.22)" />
                <circle cx="42" cy="74" r="4.5" fill="#DFC9AB" />
                <text x="42" y="102" textAnchor="middle" fill="#F4EFE6" fontSize="12" fontFamily="monospace">
                  MATHURA
                </text>

                {/* Agra */}
                <circle cx="184" cy="62" r="7" fill="rgba(223, 201, 171, 0.16)" />
                <circle cx="184" cy="62" r="4" fill="#DFC9AB" />
                <text x="184" y="90" textAnchor="middle" fill="#D2CBC2" fontSize="12" fontFamily="monospace">
                  AGRA
                </text>

                {/* Noida */}
                <circle cx="318" cy="46" r="7" fill="rgba(223, 201, 171, 0.16)" />
                <circle cx="318" cy="46" r="4" fill="#DFC9AB" />
                <text x="318" y="74" textAnchor="middle" fill="#D2CBC2" fontSize="12" fontFamily="monospace">
                  NOIDA
                </text>
              </svg>
            </div>

            <p className={styles.responseNote}>
              Replies on WhatsApp · 9am–9pm · Hindi &amp; English
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
