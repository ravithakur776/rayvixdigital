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
  const nextProject =
    CASE_STUDY_PROJECTS.find((p) => p.caseStudy.slug !== cs.slug) ||
    CASE_STUDY_PROJECTS[0];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      { "@type": "ListItem", position: 2, name: "Portfolio", item: `${SITE_CONFIG.url}/portfolio` },
      { "@type": "ListItem", position: 3, name: project.name, item: `${SITE_CONFIG.url}/portfolio/${cs.slug}` },
    ],
  };

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Oversized Story Hero */}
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

      {/* Full-Width Browser Chrome Screenshot with Scroll Mask Parallax */}
      <section className={styles.previewSection} aria-label="Website preview">
        <div className="container">
          <div
            className={styles.browserFrame}
            {...(project.screenshotFit !== "contain" ? { "data-mask-img": "" } : {})}
          >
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
                  priority
                  sizes="(max-width: 1400px) 100vw, 1400px"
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
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Story Flow: The Problem -> What Was Built -> The Result */}
      <section className={styles.bodySection} aria-label="Case study story">
        <div className="container">
          <div className={styles.storyGrid}>
            <article className={styles.storyCard} data-reveal="">
              <span className={styles.blockLabel}>01 — The Problem</span>
              <h2 className={styles.blockHeading}>What needed solving</h2>
              <p className={styles.blockText}>{cs.problem}</p>
            </article>

            <article className={styles.storyCard} data-reveal="">
              <span className={styles.blockLabel}>02 — What Was Built</span>
              <h2 className={styles.blockHeading}>How the website works</h2>
              <p className={styles.blockText}>{cs.whatWeBuilt}</p>
            </article>
          </div>

          <div className={styles.featuresBlock} data-reveal="">
            <span className={styles.blockLabel}>03 — The Result &amp; Verified Build</span>
            <h2 className={styles.blockHeading}>What is live right now</h2>
            <ul className={styles.featuresList}>
              {cs.keyFeatures.map((feat) => (
                <li key={feat} className={styles.featureItem}>
                  <span className={styles.featureDash} aria-hidden="true">—</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
            <p className={styles.designNote}>{cs.designNotes}</p>

            {/* Honest Result Placeholder — never invent metrics */}
            <div className={styles.metricPlaceholder}>
              <span className={styles.blockLabel}>Verified Outcome Metric</span>
              <p className={styles.metricText}>
                {project.isLiveClient
                  ? `Live publicly at ${project.displayHost}. [RESULT — add real number]`
                  : `Interactive studio concept live at ${project.displayHost} — not a client engagement.`}
              </p>
            </div>
          </div>

          {/* Next Project Footer with Big Imagery & Hover Reveal */}
          <Link
            href={`/portfolio/${nextProject.caseStudy.slug}`}
            className={styles.nextProject}
            data-cursor="VIEW"
          >
            <div className={styles.nextCopy}>
              <span className={styles.blockLabel}>Next Case Study →</span>
              <h2 className={styles.nextTitle}>{nextProject.name}</h2>
              <p className={styles.nextMeta}>{nextProject.metaLine}</p>
            </div>
            {nextProject.screenshot && (
              <div className={styles.nextThumb}>
                <Image
                  src={nextProject.screenshot}
                  alt={nextProject.screenshotAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 480px"
                  className={
                    nextProject.screenshotFit === "contain"
                      ? styles.screenshotImgContain
                      : styles.screenshotImg
                  }
                />
              </div>
            )}
          </Link>

          <div className={styles.bottomCta}>
            <div>
              <h2 className={styles.ctaHeading}>
                Want something similar for your business?
              </h2>
              <p className={styles.ctaSub}>
                Replies on WhatsApp · 9am–9pm · Hindi &amp; English.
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
