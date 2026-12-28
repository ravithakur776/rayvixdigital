import React from "react";
import { Button } from "@/components/ui/Button";
import styles from "./StudioPillars.module.css";

const PILLARS = [
  {
    number: "01",
    tag: "Craftsmanship",
    title: "Custom Website Design & Clean Engineering",
    description:
      "No generic templates or fragile page builders. We design and build fast, reliable websites tailored to your business, giving visitors a seamless experience that builds confidence from the first click.",
    chips: [
      "Custom Code",
      "Fast Page Speeds",
      "Mobile Fluidity",
      "Clean Architecture",
    ],
  },
  {
    number: "02",
    tag: "Leverage",
    title: "Practical Automation & Smarter Workflows",
    description:
      "Save time and capture opportunities effortlessly. We connect your website directly to your email, CRM, and scheduling tools so enquiries are answered promptly and customer interactions run smoothly.",
    chips: [
      "Enquiry Routing",
      "Smart Notifications",
      "Workflow Automation",
      "CRM Integration",
    ],
  },
  {
    number: "03",
    tag: "Outcomes",
    title: "Distinctive Branding & Local Search Visibility",
    description:
      "Stand out in your market with a refined visual identity and search-optimized structure. We help prospective clients easily discover your business online and immediately recognize your professionalism.",
    chips: [
      "Visual Identity",
      "Local SEO Foundations",
      "Clear Messaging",
      "Brand Distinction",
    ],
  },
];

export function StudioPillars() {
  return (
    <section
      className={styles.pillarsSection}
      aria-label="Why Rayvix Digital — The Studio Standard"
    >
      <div className="container">
        {/* Asymmetric Section Header */}
        <div className={styles.headerGrid} data-reveal="">
          <div>
            <span className={styles.sectionLabel}>The Rayvix Standard</span>
            <h2 className={styles.sectionHeading}>
              We don’t just build websites. We build your digital reputation.
            </h2>
          </div>
          <p className={styles.sectionLead}>
            In a digital landscape crowded with generic templates, we create
            bespoke platforms that elevate your brand, simplify your workflows,
            and help you attract the right clients.
          </p>
        </div>

        {/* 3 Pillars Editorial Rows (Hairline Dividers, No Box Cards) */}
        <div className={styles.pillarsList}>
          {PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className={styles.pillarRow}
              data-reveal=""
            >
              <span className={styles.pillarNumber}>{pillar.number}</span>

              <div className={styles.pillarHeadingCol}>
                <span className={styles.pillarTag}>{pillar.tag}</span>
                <h3 className={styles.pillarTitle}>{pillar.title}</h3>
              </div>

              <div className={styles.pillarBodyCol}>
                <p className={styles.pillarDesc}>{pillar.description}</p>
                <p className={styles.featureLine}>
                  {pillar.chips.join("  ·  ")}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Device Showcase Feature Block — Real Screenshot Placeholder */}
        <div className={styles.showcaseFeature} data-reveal="">
          <div
            className={styles.devicePlaceholder}
            role="img"
            aria-label="Multi-device screenshot placeholder — replace with real desktop and mobile screenshots"
          >
            <div className={styles.desktopFrame} aria-hidden="true">
              <div className={styles.frameChrome}>
                <span className={styles.chromeDots}>
                  <span />
                  <span />
                  <span />
                </span>
                <span className={styles.chromeLabel}>DESKTOP / 1440px</span>
              </div>
              <div className={styles.desktopBody}>
                <div className={styles.skeletonEyebrow} />
                <div className={styles.skeletonTitle} />
                <div className={styles.skeletonTitleShort} />
                <div className={styles.skeletonBlocks}>
                  <span />
                  <span />
                </div>
                <span className={styles.placeholderTag}>
                  Screenshot Placeholder — Desktop View
                </span>
              </div>
            </div>

            <div className={styles.mobileFrame} aria-hidden="true">
              <div className={styles.mobileNotch} />
              <div className={styles.mobileBody}>
                <div className={styles.skeletonEyebrow} />
                <div className={styles.skeletonTitle} />
                <div className={styles.skeletonBlockSingle} />
                <span className={styles.placeholderTagSm}>Mobile 390px</span>
              </div>
            </div>
          </div>

          <div className={styles.showcaseContent}>
            <span className={styles.sectionLabel}>Strategic Execution</span>
            <h3 className={styles.quoteTitle}>
              Your brand deserves a bigger stage.
            </h3>
            <p className={styles.quoteText}>
              Every digital asset we produce is crafted to function cohesively
              across smartphones, tablets, and wide-format desktop displays. We
              eliminate friction, clarify your value, and make it easy for
              prospective clients to get in touch.
            </p>

            <ul className={styles.showcaseList}>
              <li className={styles.checkItem}>
                <span className={styles.checkMark} aria-hidden="true">
                  —
                </span>
                <span>
                  Optimized for Local Search & Google Business Visibility
                </span>
              </li>
              <li className={styles.checkItem}>
                <span className={styles.checkMark} aria-hidden="true">
                  —
                </span>
                <span>Seamless Inquiry & Direct Contact Pathways</span>
              </li>
              <li className={styles.checkItem}>
                <span className={styles.checkMark} aria-hidden="true">
                  —
                </span>
                <span>Fluid, Fast Performance on Every Screen Size</span>
              </li>
            </ul>

            <div className={styles.showcaseAction}>
              <Button
                href="/services"
                variant="outline"
                size="md"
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
                Explore Full Capabilities
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
