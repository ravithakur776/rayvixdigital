import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { SITE_CONFIG } from "@/lib/constants";
import { STUDIO_TOUCHPOINTS } from "@/lib/contact-data";
import type { LocalLandingData } from "@/lib/local-pages-data";
import styles from "./LocalLandingPage.module.css";

export function buildLocalMetadata(page: LocalLandingData): Metadata {
  const url = `${SITE_CONFIG.url}/${page.slug}`;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: `${page.metaTitle} | ${SITE_CONFIG.name}`,
      description: page.metaDescription,
      url,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      type: "website",
      images: [
        {
          url: `${SITE_CONFIG.url}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${page.metaTitle} — ${SITE_CONFIG.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.metaTitle} | ${SITE_CONFIG.name}`,
      description: page.metaDescription,
      images: [`${SITE_CONFIG.url}/opengraph-image`],
    },
  };
}

export function LocalLandingPage({ page }: { page: LocalLandingData }) {
  const pageUrl = `${SITE_CONFIG.url}/${page.slug}`;
  const waHref = `${STUDIO_TOUCHPOINTS.whatsappUrl}?text=${encodeURIComponent(
    page.whatsappMessage
  )}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
          { "@type": "ListItem", position: 2, name: `${page.serviceName} in ${page.city}`, item: pageUrl },
        ],
      },
      {
        "@type": "Service",
        name: `${page.serviceName} in ${page.city}`,
        serviceType: page.serviceName,
        description: page.metaDescription,
        url: pageUrl,
        provider: {
          "@type": ["LocalBusiness", "ProfessionalService"],
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
          telephone: STUDIO_TOUCHPOINTS.phoneRaw,
        },
        areaServed: [
          { "@type": "City", name: "Mathura" },
          { "@type": "City", name: "Vrindavan" },
          { "@type": "City", name: "Agra" },
          { "@type": "City", name: "Noida" },
        ],
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          price: page.slug === "digital-marketing-mathura" ? "7999" : page.slug === "google-business-profile-mathura" ? "2999" : "15000",
          description: page.priceSub,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Hero */}
      <section className={styles.hero} aria-label={`${page.serviceName} in ${page.city}`}>
        <div className="container">
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb navigation">
            <Link href="/" className={styles.crumbLink}>Home</Link>
            <span aria-hidden="true">/</span>
            <span className={styles.crumbCurrent} aria-current="page">
              {page.serviceName} in {page.city}
            </span>
          </nav>

          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className="eyebrow-pill">{page.eyebrow}</p>
              <h1 className={styles.h1}>
                {page.h1Before}
                <em>{page.h1Accent}</em>
                {page.h1After}
              </h1>
              <p className={styles.intro}>{page.intro}</p>

              <div className={styles.actions}>
                <Button href={waHref} variant="primary" size="lg">
                  Get My Free Check on WhatsApp
                </Button>
                <Button href="/portfolio" variant="outline" size="lg">
                  See Our Work
                </Button>
              </div>
            </div>

            <aside className={styles.summaryCard} aria-label="Quick facts">
              <p className={styles.cardLabel}>At a Glance</p>
              <p className={styles.priceBig}>{page.startingPrice}</p>
              <p className={styles.priceSub}>{page.priceSub}</p>
              <dl className={styles.facts}>
                <div>
                  <dt>Timeline</dt>
                  <dd>{page.timeline}</dd>
                </div>
                <div>
                  <dt>Service Areas</dt>
                  <dd>Mathura · Vrindavan · Agra · Noida</dd>
                </div>
                <div>
                  <dt>Working Hours</dt>
                  <dd>Mon–Sat, 10am–7pm</dd>
                </div>
                <div>
                  <dt>Direct Contact</dt>
                  <dd>Ravi Thakur · +91 95283 95833</dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. Local Context */}
      <section className={styles.sectionAlt} aria-label="Local context">
        <div className="container">
          <div className={styles.contextBox}>
            <p className="eyebrow-pill">Local Perspective · {page.city}</p>
            <h2 className={styles.h2}>{page.localContextHeading}</h2>
            <div className={styles.contextParas}>
              {page.localContextParagraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Who It Helps Locally */}
      <section className={styles.section} aria-label={`Local businesses in ${page.city}`}>
        <div className="container">
          <div className={styles.sectionHead}>
            <p className="eyebrow-pill">Who It Helps</p>
            <h2 className={styles.h2}>Built for businesses in {page.city}</h2>
          </div>

          <div className={styles.audienceGrid}>
            {page.whoItHelps.map((item) => (
              <article key={item.type} className={styles.audienceCard}>
                <h3 className={styles.cardTitle}>{item.type}</h3>
                <p className={styles.cardText}>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. What Is Included + Process */}
      <section className={styles.sectionAlt} aria-label="Scope and process">
        <div className="container">
          <div className={styles.splitTwo}>
            <div>
              <p className="eyebrow-pill">What Is Included</p>
              <h2 className={styles.h2}>Clear deliverables.</h2>
              <ul className={styles.includedList}>
                {page.included.map((inc) => (
                  <li key={inc}>
                    <span className={styles.tick} aria-hidden="true">✓</span>
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="eyebrow-pill">Process</p>
              <h2 className={styles.h2}>How we work together.</h2>
              <ol className={styles.processList}>
                {page.process.map((step) => (
                  <li key={step.step} className={styles.processCard}>
                    <span className={styles.stepNum}>{step.step}</span>
                    <div>
                      <h3 className={styles.stepTitle}>{step.title}</h3>
                      <p className={styles.cardText}>{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Related Work & Helpful Guides */}
      <section className={styles.section} aria-label="Related work and guides">
        <div className="container">
          <div className={styles.splitTwo}>
            <div>
              <p className="eyebrow-pill">Selected Work</p>
              <h2 className={styles.h2Small}>Live work &amp; studio concepts</h2>
              <div className={styles.linkCards}>
                {page.relatedWork.map((item) =>
                  item.external ? (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.linkCard}
                    >
                      <strong>{item.label} ↗</strong>
                      <span>{item.meta}</span>
                    </a>
                  ) : (
                    <Link key={item.label} href={item.href} className={styles.linkCard}>
                      <strong>{item.label} →</strong>
                      <span>{item.meta}</span>
                    </Link>
                  )
                )}
              </div>
            </div>

            <div>
              <p className="eyebrow-pill">Helpful Guides</p>
              <h2 className={styles.h2Small}>Practical reading for owners</h2>
              <div className={styles.linkCards}>
                {page.relatedArticles.map((art) => (
                  <Link key={art.label} href={art.href} className={styles.linkCard}>
                    <strong>{art.label} →</strong>
                    <span>{art.meta}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Local FAQ */}
      <section className={styles.sectionAlt} aria-label="Frequently asked questions">
        <div className="container">
          <div className={styles.faqWrap}>
            <div className={styles.sectionHead}>
              <p className="eyebrow-pill">FAQ · {page.city}</p>
              <h2 className={styles.h2}>Common questions.</h2>
            </div>
            <Accordion items={page.faqs} defaultOpenIndex={0} />
          </div>
        </div>
      </section>

      {/* 7. Bottom Maroon Contrast CTA + Nearby Areas */}
      <section className={styles.section} aria-label="WhatsApp call to action">
        <div className="container">
          <div className={styles.ctaPanel}>
            <div>
              <p className={styles.ctaEyebrow}>Free Presence Check · {page.city}</p>
              <h2 className={styles.ctaHeading}>
                Talk directly to Ravi Thakur on WhatsApp.
              </h2>
              <p className={styles.ctaSub}>
                {page.startingPrice} · Replies Mon–Sat, 10am–7pm (Hindi &amp; English).
              </p>
            </div>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaGoldBtn}
            >
              Get My Free Check ↗
            </a>
          </div>

          <div className={styles.siblingLinks}>
            <span className={styles.siblingLabel}>Nearby service pages:</span>
            {page.relatedLocalLinks.map((s) => (
              <Link key={s.href} href={s.href} className={styles.siblingLink}>
                {s.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
