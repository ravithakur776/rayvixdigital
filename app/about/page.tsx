import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  FOUNDER_PROFILE,
  TEAM_MEMBERS,
  STUDIO_PRINCIPLES,
} from "@/lib/about-data";
import { Button } from "@/components/ui/Button";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About Our Team — Based in Mathura, Serving Agra & Noida",
  description:
    "Meet Ravi Thakur, Prakunj Sharma, Shivani Sharma, Sonia and Yashi Agrawal — the Mathura-based team behind Rayvix Digital serving Mathura, Agra and Noida.",
  openGraph: {
    title: "About Our Team | Rayvix Digital",
    description:
      "Meet Ravi Thakur and the Rayvix Digital team based in Mathura, serving local businesses in Mathura, Agra and Noida.",
    url: "https://rayvixdigital.com/about",
    siteName: "Rayvix Digital",
    locale: "en_IN",
    type: "website",
    images: [{ url: "https://rayvixdigital.com/opengraph-image", width: 1200, height: 630, alt: "Rayvix Digital" }],
  },
  alternates: {
    canonical: "https://rayvixdigital.com/about",
  },
};

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Rayvix Digital",
    description:
      "Meet Ravi Thakur and the Rayvix Digital team based in Mathura, serving Mathura, Agra and Noida.",
    publisher: {
      "@type": "Organization",
      name: "Rayvix Digital",
      url: "https://rayvixdigital.com",
    },
  };

  return (
    <div className={styles.pageWrapper}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ──────────────────────────────────────────────────
          1. PAGE HEADER
          ────────────────────────────────────────────────── */}
      <section className={styles.heroSection} aria-label="About Rayvix Digital">
        <div className={styles.container}>
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb navigation">
            <Link href="/" className={styles.breadcrumbLink}>
              Home
            </Link>
            <span className={styles.breadcrumbSeparator} aria-hidden="true">
              /
            </span>
            <span className={styles.breadcrumbCurrent} aria-current="page">
              About
            </span>
          </nav>

          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>About Rayvix Digital</span>
            <h1 className={styles.heroTitle}>
              Real people in Mathura helping local businesses show up online.
            </h1>
            <p className={styles.heroLead}>
              No big agency layers, no confusing jargon, and no passing your
              business around. You know the exact five people working on your
              website, design, content and Google profile.
            </p>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────
          2. FOUNDER SECTION
          ────────────────────────────────────────────────── */}
      <section className={styles.founderSection} aria-label="Founder story">
        <div className={styles.container}>
          <div className={styles.founderGrid}>
            <div
              className={styles.founderPhotoPlaceholder}
              role="img"
              aria-label="Photo placeholder for Ravi Thakur — Founder and Creative Director"
            >
              <div className={styles.photoMeta}>
                <span>PORTRAIT / 4:5</span>
                <span>MATHURA</span>
              </div>
              <div className={styles.photoCenter} aria-hidden="true">
                <span className={styles.initials}>RT</span>
                <span className={styles.photoRule} />
                <span className={styles.photoLabel}>Photo Placeholder</span>
                <span className={styles.photoHint}>
                  Replace with a real portrait of Ravi Thakur
                </span>
              </div>
              <div className={styles.photoFooter}>
                <span>Ravi Thakur</span>
              </div>
            </div>

            <div className={styles.founderCopy}>
              <span className={styles.sectionEyebrow}>Founder</span>
              <h2 className={styles.founderHeading}>{FOUNDER_PROFILE.heading}</h2>
              <p className={styles.founderLocation}>{FOUNDER_PROFILE.location}</p>

              <div className={styles.storyParagraphs}>
                {FOUNDER_PROFILE.story.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────
          3. TEAM SECTION (5 MEMBERS)
          ────────────────────────────────────────────────── */}
      <section className={styles.teamSection} aria-label="Our Team">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionEyebrow}>The Team</span>
            <h2 className={styles.sectionTitle}>
              Five people. Every project stays in-house.
            </h2>
            <p className={styles.sectionLead}>
              Design, video, development and local marketing under one roof — so
              nothing gets lost in handoffs.
            </p>
          </div>

          <div className={styles.teamGrid}>
            {TEAM_MEMBERS.map((member) => (
              <article key={member.name} className={styles.teamCard}>
                <div
                  className={styles.memberPhotoPlaceholder}
                  role="img"
                  aria-label={`Photo placeholder for ${member.name}`}
                >
                  <span className={styles.memberInitials} aria-hidden="true">
                    {member.initials}
                  </span>
                  <span className={styles.memberPlaceholderLabel}>
                    Photo Placeholder
                  </span>
                </div>

                <div className={styles.memberBody}>
                  <h3 className={styles.memberName}>{member.name}</h3>
                  <p className={styles.memberRole}>{member.role}</p>
                  <p className={styles.memberSummary}>{member.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────
          4. HOW WE WORK — PLAIN PRINCIPLES
          ────────────────────────────────────────────────── */}
      <section
        className={styles.principlesSection}
        aria-label="Our Working Principles"
      >
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionEyebrow}>What We Stand By</span>
            <h2 className={styles.sectionTitle}>
              Four simple rules we follow on every project.
            </h2>
          </div>

          <div className={styles.principlesList}>
            {STUDIO_PRINCIPLES.map((principle) => (
              <article key={principle.number} className={styles.principleRow}>
                <span className={styles.principleNumber} aria-hidden="true">
                  {principle.number}
                </span>
                <h3 className={styles.principleTitle}>{principle.title}</h3>
                <p className={styles.principleDescription}>
                  {principle.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────
          5. BOTTOM CTA
          ────────────────────────────────────────────────── */}
      <section className={styles.ctaSection} aria-label="Get a free check">
        <div className={styles.container}>
          <div className={styles.ctaInner}>
            <div>
              <h2 className={styles.ctaTitle}>
                Want to talk directly with our team?
              </h2>
              <p className={styles.ctaLead}>
                Send your business name on WhatsApp and get three honest fixes
                for your website or Google profile.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <Button href="/contact" variant="primary" size="lg">
                Get My Free Check
              </Button>
              <Button href="/portfolio" variant="outline" size="lg">
                See Our Work
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
