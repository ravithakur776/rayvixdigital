import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  FOUNDER_PROFILE,
  TEAM_MEMBERS,
  STUDIO_PRINCIPLES,
} from "@/lib/about-data";
import { SITE_CONFIG } from "@/lib/constants";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About the Founder — Based in Mathura, Serving Agra & Noida",
  description:
    "Meet Ravi Thakur, Prakunj Sharma, Shivani Sharma, Sonia and Yashi Agrawal — the Mathura-based team behind Rayvix Digital serving Mathura, Agra and Noida.",
  openGraph: {
    title: "About the Founder | Rayvix Digital",
    description:
      "Meet Ravi Thakur and the Rayvix Digital team based in Mathura, serving local businesses in Mathura, Agra and Noida.",
    url: `${SITE_CONFIG.url}/about`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
    images: [{ url: `${SITE_CONFIG.url}/opengraph-image`, width: 1200, height: 630, alt: SITE_CONFIG.name }],
  },
  alternates: {
    canonical: `${SITE_CONFIG.url}/about`,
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
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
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
            <div className={styles.founderPhotoFrame}>
              <Image
                src="/images/ravi-thakur-v2.jpg"
                alt="Ravi Thakur, Founder of Rayvix Digital, Mathura"
                fill
                loading="lazy"
                sizes="(max-width: 900px) 100vw, 380px"
                className={styles.founderPhotoImg}
              />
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
                {member.photo ? (
                  <div className={styles.memberPhotoFrame}>
                    <Image
                      src={member.photo}
                      alt={member.photoAlt ?? `${member.name} — ${member.role}`}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 380px"
                      className={styles.founderPhotoImg}
                      style={
                        member.objectPosition
                          ? { objectPosition: member.objectPosition }
                          : undefined
                      }
                    />
                  </div>
                ) : (
                  <div
                    className={styles.memberPhotoPlaceholder}
                    role="img"
                    aria-label={`${member.name} — ${member.role}`}
                  >
                    <span className={styles.memberInitials} aria-hidden="true">
                      {member.initials}
                    </span>
                  </div>
                )}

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
    </div>
  );
}
