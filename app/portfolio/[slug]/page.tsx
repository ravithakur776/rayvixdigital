import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  CASE_STUDY_PROJECTS,
  WHATSAPP_CONCEPT_URL,
  getCaseStudyBySlug,
} from "@/lib/portfolio-data";
import { SITE_CONFIG } from "@/lib/constants";
import styles from "./case-study.module.css";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CASE_STUDY_PROJECTS.map((item) => ({
    slug: item.caseStudy.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudyBySlug(slug);

  if (!project) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: `${project.name} — Case Study`,
    description: project.description,
    openGraph: {
      title: `${project.name} | Rayvix Digital`,
      description: project.description,
      url: `${SITE_CONFIG.url}/portfolio/${project.caseStudy.slug}`,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      type: "website",
      images: [
        {
          url: `${SITE_CONFIG.url}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: SITE_CONFIG.name,
        },
      ],
    },
    alternates: {
      canonical: `${SITE_CONFIG.url}/portfolio/${project.caseStudy.slug}`,
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getCaseStudyBySlug(slug);

  if (!project) {
    notFound();
  }

  const cs = project.caseStudy;

  return (
    <div className={styles.page}>
      <section className={styles.heroSection} aria-label={`${project.name} Case Study`}>
        <div className="container">
          <Link href="/portfolio" className={styles.backLink}>
            ← Back to Selected Work
          </Link>

          <div className={styles.metaRow}>
            <span
              className={
                project.isLiveClient ? styles.badgeLive : styles.badgeConcept
              }
            >
              {project.badge}
            </span>
            <span className={styles.metaText}>{project.metaLine}</span>
          </div>

          <h1 className={styles.title}>{project.name}</h1>
          <p className={styles.description}>{project.description}</p>

          <div className={styles.heroActions}>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryBtn}
            >
              {project.isLiveClient ? "View live site ↗" : "View concept site ↗"}
            </a>
            <span className={styles.proofChip}>{project.proofChip}</span>
          </div>
        </div>
      </section>

      {/* Browser Frame Screenshot */}
      <section className={styles.previewSection} aria-label="Website preview">
        <div className="container">
          <div className={styles.browserFrame}>
            <div className={styles.browserTop} aria-hidden="true">
              <span className={styles.browserDots}>
                <span />
                <span />
                <span />
              </span>
              <span className={styles.browserUrl}>{project.displayHost}</span>
            </div>

            <div
              className={styles.screenArea}
              style={
                project.screenshotFit === "contain"
                  ? { backgroundColor: "#ffffff" }
                  : undefined
              }
            >
              {project.screenshot ? (
                <Image
                  src={project.screenshot}
                  alt={project.screenshotAlt}
                  fill
                  sizes="(max-width: 1200px) 100vw, 1200px"
                  className={
                    project.screenshotFit === "contain"
                      ? styles.screenshotImgContain
                      : styles.screenshotImg
                  }
                />
              ) : (
                <div className={styles.fallbackPanel}>
                  <p className={styles.fallbackEyebrow}>{project.metaLine}</p>
                  <p className={styles.fallbackTitle}>{project.name}</p>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.fallbackLink}
                  >
                    Open {project.displayHost} ↗
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Problem -> What We Built -> Key Features */}
      <section className={styles.bodySection} aria-label="Case study details">
        <div className="container">
          <div className={styles.storyGrid}>
            <article className={styles.storyCard}>
              <span className={styles.blockLabel}>01 — The Problem</span>
              <h2 className={styles.blockHeading}>What needed solving</h2>
              <p className={styles.blockText}>{cs.problem}</p>
            </article>

            <article className={styles.storyCard}>
              <span className={styles.blockLabel}>02 — What We Built</span>
              <h2 className={styles.blockHeading}>How the website works</h2>
              <p className={styles.blockText}>{cs.whatWeBuilt}</p>
            </article>
          </div>

          <div className={styles.featuresBlock}>
            <span className={styles.blockLabel}>03 — Key Features</span>
            <h2 className={styles.blockHeading}>Included in this build</h2>
            <ul className={styles.featuresList}>
              {cs.keyFeatures.map((feat) => (
                <li key={feat} className={styles.featureItem}>
                  <span className={styles.featureDash} aria-hidden="true">—</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
            <p className={styles.designNote}>{cs.designNotes}</p>
          </div>

          <div className={styles.bottomCta}>
            <div>
              <h2 className={styles.ctaHeading}>
                Want to inspect the live build yourself?
              </h2>
              <p className={styles.ctaSub}>
                Open {project.displayHost} or message us on WhatsApp for a free
                homepage concept for your business.
              </p>
            </div>

            <div className={styles.ctaButtons}>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.primaryBtn}
              >
                {project.isLiveClient ? "View live site ↗" : "View concept site ↗"}
              </a>
              <a
                href={WHATSAPP_CONCEPT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.outlineBtn}
              >
                Get Free Concept
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
