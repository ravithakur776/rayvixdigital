import React from "react";
import type { Metadata } from "next";
import { SERVICES_DATA } from "@/lib/services-data";
import { Button } from "@/components/ui/Button";
import styles from "./services.module.css";

export const metadata: Metadata = {
  title: "Websites, Google Profiles, Ads & Design Services — Mathura, Agra & Noida",
  description:
    "Practical websites, Google Business setup, branding, reels, local ads and WhatsApp follow-up for clinics, coaching institutes and shops in Mathura, Agra and Noida.",
  openGraph: {
    title: "Websites, Google Profiles, Ads & Design Services | Rayvix Digital",
    description:
      "Practical websites, Google Business setup, branding, reels, local ads and WhatsApp follow-up for businesses in Mathura, Agra and Noida.",
    url: "https://rayvixdigital.com/services",
    siteName: "Rayvix Digital",
    locale: "en_IN",
    type: "website",
    images: [{ url: "https://rayvixdigital.com/opengraph-image", width: 1200, height: 630, alt: "Rayvix Digital" }],
  },
  alternates: {
    canonical: "https://rayvixdigital.com/services",
  },
};

const PROCESS_STEPS = [
  {
    step: "01",
    phase: "Phase 1: Discovery",
    title: "Strategy & Positioning",
    desc: "We analyze your market, target audience, and business goals to define a clear, competitive digital roadmap.",
  },
  {
    step: "02",
    phase: "Phase 2: Design",
    title: "Brand & Experience Design",
    desc: "Crafting bespoke wireframes, refined typography, and intuitive user interfaces tailored to your clientele.",
  },
  {
    step: "03",
    phase: "Phase 3: Development",
    title: "Custom Engineering",
    desc: "Clean Next.js architecture, fast page loads, responsive layouts, and seamless tool integrations.",
  },
  {
    step: "04",
    phase: "Phase 4: Launch",
    title: "Deployment & Visibility",
    desc: "Carefully tested launch, search engine indexing, enquiry workflows, and ongoing optimization.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* ──────────────────────────────────────────────────
          PAGE HERO
          ────────────────────────────────────────────────── */}
      <section className={styles.pageHeader} aria-label="Services Header">
        <div className="container">
          <div className={styles.headerContent}>
            <span className={styles.pageLabel}>Our Capabilities</span>
            <h1 className={styles.pageTitle}>
              Full-Spectrum Digital Services Designed to Grow Your Business.
            </h1>
            <p className={styles.pageLead}>
              We partner with growing businesses to build fast, custom websites,
              distinctive brand identities, and reliable digital systems that attract
              customers, build trust, and drive consistent enquiries.
            </p>
            <div className={styles.headerActions}>
              <Button href="/contact" variant="primary" size="lg">
                Get My Free Check
              </Button>
              <Button href="#catalog" variant="outline" size="lg">
                Browse All Services
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────
          4-STAGE METHODOLOGY
          ────────────────────────────────────────────────── */}
      <section className={styles.methodologySection} aria-label="The Rayvix Execution Framework">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.pageLabel}>Execution Framework</span>
            <h2 className={styles.sectionHeading}>
              Precision at Every Stage of Development.
            </h2>
            <p style={{ color: "var(--color-warm-gray)", fontSize: "var(--text-base)" }}>
              A disciplined, transparent delivery framework engineered to eliminate guesswork and ensure exceptional outcomes.
            </p>
          </div>

          <div className={styles.processGrid}>
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className={styles.processCard}>
                <span className={styles.stepNumber}>{item.step}</span>
                <span className={styles.stepPhase}>{item.phase}</span>
                <h3 className={styles.stepTitle}>{item.title}</h3>
                <p className={styles.stepDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────
          DETAILED SERVICES CATALOG
          ────────────────────────────────────────────────── */}
      <section id="catalog" className={styles.catalogSection} aria-label="Services Catalog">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.pageLabel}>Disciplines Catalog</span>
            <h2 className={styles.sectionHeading}>
              Explore Our Core Capabilities
            </h2>
            <p style={{ color: "var(--color-warm-gray)", fontSize: "var(--text-base)" }}>
              Nine specialized disciplines available as standalone engagements or synchronized into an all-inclusive growth ecosystem.
            </p>
          </div>

          <div className={styles.servicesList}>
            {SERVICES_DATA.map((service) => (
              <article key={service.slug} className={styles.serviceRow}>
                <div className={styles.serviceMain}>
                  <div className={styles.serviceRowHeader}>
                    <span className={styles.serviceIndex}>{service.number}</span>
                    <span className={styles.serviceTagline}>{service.tagline}</span>
                  </div>

                  <h3 className={styles.serviceHeading}>{service.title}</h3>
                  <p className={styles.serviceDescription}>{service.longDescription}</p>

                  <div>
                    <Button
                      href={`/services/${service.slug}`}
                      variant="primary"
                      size="md"
                      icon={
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                      }
                    >
                      View Details & Deliverables
                    </Button>
                  </div>
                </div>

                <div className={styles.serviceSidebar}>
                  <h4 className={styles.sidebarTitle}>Key Deliverables</h4>
                  <ul className={styles.deliverablesList}>
                    {service.deliverables.map((item) => (
                      <li key={item} className={styles.deliverableItem}>
                        <span className={styles.checkMark}>✦</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    href={`/contact?service=${service.slug}`}
                    variant="outline"
                    size="sm"
                    fullWidth
                  >
                    Inquire About {service.title}
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
