import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { WHATSAPP_CONCEPT_URL } from "@/lib/portfolio-data";
import styles from "./HomeConceptBanner.module.css";

export function HomeConceptBanner() {
  return (
    <section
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

          {/* Right Visual Peak: Mascot + Floating WhatsApp Concept Phone */}
          <div className={styles.visualCol}>
            <div className={styles.phoneMock} aria-hidden="true">
              <div className={styles.phoneBar}>
                <span className={styles.phoneDot} />
                <span>WhatsApp Preview</span>
              </div>
              <div className={styles.chatArea}>
                <div className={styles.chatIn}>
                  Namaste! Free homepage concept chahiye.
                </div>
                <div className={styles.chatOut}>
                  Sending your custom mobile layout preview shortly ✨
                </div>
                <div className={styles.previewCard}>
                  <span className={styles.previewLabel}>DRAFT</span>
                  <span className={styles.previewTitle}>Your Business</span>
                  <span className={styles.previewLine} />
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
        </div>
      </div>
    </section>
  );
}
