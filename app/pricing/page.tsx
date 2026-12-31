import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PricingSection } from "@/components/sections/PricingSection";
import { PricingComparison } from "@/components/sections/PricingComparison";
import { Accordion } from "@/components/ui/Accordion";
import { PAYMENT_TERMS, PRICING_FAQS } from "@/lib/pricing-data";
import { STUDIO_TOUCHPOINTS } from "@/lib/contact-data";
import { SITE_CONFIG } from "@/lib/constants";
import { ScrollParallax } from "@/components/ui/ScrollParallax";
import styles from "./pricing.module.css";

export const metadata: Metadata = {
  title: "Pricing — Websites from ₹15,000, Care & Growth Plans",
  description:
    "Website Build from ₹15,000 (2–4 weeks), Care Plan ₹2,999/month and Growth Plan ₹7,999/month. 50% advance, UPI or bank transfer, cancel monthly plans anytime.",
  openGraph: {
    title: `Pricing | ${SITE_CONFIG.name}`,
    description:
      "Website Build from ₹15,000, Care Plan ₹2,999/month and Growth Plan ₹7,999/month for local businesses in Mathura, Agra and Noida.",
    url: `${SITE_CONFIG.url}/pricing`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
    images: [{ url: `${SITE_CONFIG.url}/opengraph-image`, width: 1200, height: 630, alt: SITE_CONFIG.name }],
  },
  alternates: {
    canonical: `${SITE_CONFIG.url}/pricing`,
  },
};

export default function PricingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
          { "@type": "ListItem", position: 2, name: "Pricing", item: `${SITE_CONFIG.url}/pricing` },
        ],
      },
      {
        "@type": "WebPage",
        name: `${SITE_CONFIG.name} Pricing`,
        description:
          "Website Build from ₹15,000 (2–4 weeks), Care Plan ₹2,999/month and Growth Plan ₹7,999/month.",
        url: `${SITE_CONFIG.url}/pricing`,
        provider: {
          "@type": ["LocalBusiness", "ProfessionalService"],
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: PRICING_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  const whatsappCheckHref = `${STUDIO_TOUCHPOINTS.whatsappUrl}?text=${encodeURIComponent(
    "Namaste, mujhe apne business ke liye free online presence check chahiye."
  )}`;

  return (
    <div className={styles.pageWrapper}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className={styles.heroSection} aria-label="Pricing introduction">
        <ScrollParallax speed={-0.06} className={styles.heroBgWrap}>
          <span className={styles.heroBgWord} aria-hidden="true">
            ₹15,000
          </span>
        </ScrollParallax>
        <div className={styles.container}>
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb navigation">
            <Link href="/" className={styles.breadcrumbLink}>Home</Link>
            <span className={styles.breadcrumbSeparator} aria-hidden="true">/</span>
            <span className={styles.breadcrumbCurrent} aria-current="page">Pricing</span>
          </nav>

          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <p className={styles.eyebrow}>
                <span className={styles.eyebrowLine} aria-hidden="true" />
                <span>Pricing</span>
              </p>

              <h1 className={styles.heroTitle}>
                Simple pricing. <span className={styles.heroHighlight}>No hidden charges.</span>
              </h1>

              <p className={styles.heroLead}>
                One website package to get your business online properly, and two
                monthly plans if you want us to keep it updated. You always get a
                written quote before work starts.
              </p>

              <div className={styles.factsRow}>
                <span className={styles.factItem}>
                  <span className={styles.factDot} aria-hidden="true" />
                  First month of Care free with a website
                </span>
                <span className={styles.factItem}>
                  <span className={styles.factDot} aria-hidden="true" />
                  50% advance, balance on launch
                </span>
                <span className={styles.factItem}>
                  <span className={styles.factDot} aria-hidden="true" />
                  Cancel monthly plans anytime
                </span>
              </div>
            </div>

            <aside className={styles.snapshotCard} aria-label="Starting prices snapshot">
              <p className={styles.snapshotLabel}>Starting Prices</p>
              <div className={styles.snapshotRow}>
                <span>Website Build</span>
                <strong>From ₹15,000</strong>
              </div>
              <div className={styles.snapshotRow}>
                <span>Care Plan</span>
                <strong>₹2,999/month</strong>
              </div>
              <div className={styles.snapshotRow}>
                <span>Growth Plan</span>
                <strong>₹7,999/month</strong>
              </div>
              <p className={styles.snapshotNote}>
                UPI or bank transfer · Fixed written quote before starting.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* 01 Website Build + 02 Monthly Plans */}
      <section className={styles.pricingSection} aria-label="Website build and monthly plans">
        <div className={styles.container}>
          <PricingSection />
        </div>
      </section>

      {/* 03 Monthly Plan Comparison Table */}
      <section className={styles.comparisonSection} aria-label="Compare Care and Growth plans">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>
              <span aria-hidden="true">03</span>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              <span>Compare Monthly Plans</span>
            </p>
            <h2 className={styles.sectionTitle}>Care Plan vs Growth Plan</h2>
            <p className={styles.sectionLead}>
              A side-by-side look at what is included in each monthly plan.
            </p>
          </div>

          <PricingComparison />
        </div>
      </section>

      {/* 04 Payment Terms */}
      <section className={styles.termsSection} aria-label="Payment terms">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>
              <span aria-hidden="true">04</span>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              <span>Payment Terms</span>
            </p>
            <h2 className={styles.sectionTitle}>Straightforward terms.</h2>
          </div>

          <div className={styles.termsGrid}>
            {PAYMENT_TERMS.map((term) => (
              <article key={term.number} className={styles.termCard}>
                <span className={styles.termNumber}>{term.number}</span>
                <h3 className={styles.termTitle}>{term.title}</h3>
                <p className={styles.termText}>{term.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 05 FAQs */}
      <section className={styles.faqSection} aria-label="Pricing questions">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>
              <span aria-hidden="true">05</span>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              <span>Questions</span>
            </p>
            <h2 className={styles.sectionTitle}>Common questions.</h2>
          </div>

          <div className={styles.faqWrapper}>
            <Accordion
              items={PRICING_FAQS}
              allowMultiple={false}
              defaultOpenIndex={0}
            />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className={styles.ctaSection} aria-label="Free online presence check">
        <div className={styles.container}>
          <div className={styles.ctaCard}>
            <div className={styles.ctaContent}>
              <p className={styles.eyebrow}>
                <span className={styles.eyebrowLine} aria-hidden="true" />
                <span>Free Check</span>
              </p>

              <h2 className={styles.ctaTitle}>
                Not sure which plan fits your shop?
              </h2>

              <p className={styles.ctaLead}>
                Send your business name on WhatsApp. We will check your Google
                profile and suggest the simplest next step in Hindi or English.
              </p>

              <div className={styles.ctaActions}>
                <a
                  href={whatsappCheckHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.ctaPrimaryLink}
                >
                  Get My Free Check
                </a>
                <Link href="/portfolio" className={styles.ctaSecondaryLink}>
                  See Our Work
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
