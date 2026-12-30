import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES_DATA } from "@/lib/services-data";
import { STUDIO_TOUCHPOINTS } from "@/lib/contact-data";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/lib/constants";
import styles from "./services.module.css";

export const metadata: Metadata = {
  title: "Services — Websites, Branding, Google Profile, Reels, Ads & WhatsApp",
  description:
    "Six practical digital services for clinics, coaching institutes and local businesses in Mathura, Agra and Noida: Websites, Branding, Google Profile & Local SEO, Reels & Content, Ads and WhatsApp Automation.",
  openGraph: {
    title: "Services | Rayvix Digital",
    description:
      "Websites, Branding, Google Profile & Local SEO, Reels & Content, Ads and WhatsApp Automation for Mathura, Agra and Noida.",
    url: `${SITE_CONFIG.url}/services`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
    images: [{ url: `${SITE_CONFIG.url}/opengraph-image`, width: 1200, height: 630, alt: SITE_CONFIG.name }],
  },
  alternates: {
    canonical: `${SITE_CONFIG.url}/services`,
  },
};

export default function ServicesPage() {
  return (
    <div className={styles.page}>
      {/* Header */}
      <section className={styles.hero} aria-label="Services Header">
        <div className="container">
          <div className={styles.heroGrid}>
            <div>
              <p className={styles.eyebrow}>
                <span className={styles.eyebrowLine} aria-hidden="true" />
                <span>Services</span>
              </p>
              <h1 className={styles.title}>
                Six practical services that help customers find and call you.
              </h1>
              <p className={styles.lead}>
                Clear scope, fixed written quote upfront and direct WhatsApp support
                for clinics, coaching institutes and local businesses in Mathura,
                Agra and Noida.
              </p>
              <div className={styles.heroActions}>
                <Button
                  href={`${STUDIO_TOUCHPOINTS.whatsappUrl}?text=${encodeURIComponent(
                    "Hi Ravi, I'd like a free online presence check for my business."
                  )}`}
                  variant="primary"
                  size="lg"
                >
                  Get My Free Check
                </Button>
                <Button href="/pricing" variant="outline" size="lg">
                  See Starting Prices
                </Button>
              </div>
            </div>

            <aside className={styles.heroFactsCard} aria-label="Services at a glance">
              <p className={styles.factsEyebrow}>At a Glance</p>
              <dl className={styles.factsList}>
                <div className={styles.factsItem}>
                  <dt>Services</dt>
                  <dd>6 focused offerings</dd>
                </div>
                <div className={styles.factsItem}>
                  <dt>Websites</dt>
                  <dd>From ₹15,000 (2–4 weeks)</dd>
                </div>
                <div className={styles.factsItem}>
                  <dt>Monthly Plans</dt>
                  <dd>Care ₹2,999 · Growth ₹7,999</dd>
                </div>
                <div className={styles.factsItem}>
                  <dt>Service Area</dt>
                  <dd>Mathura · Agra · Noida</dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* 6 Services Grid */}
      <section id="catalog" className={styles.catalog} aria-label="All six services">
        <div className="container">
          <div className={styles.grid}>
            {SERVICES_DATA.map((service) => (
              <article key={service.slug} className={styles.card}>
                <div className={styles.cardTop}>
                  <span className={styles.number}>{service.number}</span>
                  <span className={styles.price}>{service.startingPrice}</span>
                </div>

                <h2 className={styles.cardTitle}>
                  <Link href={`/services/${service.slug}`} className={styles.titleLink}>
                    {service.title}
                  </Link>
                </h2>

                <p className={styles.cardDesc}>{service.shortLine}</p>

                <div className={styles.metaRow}>
                  <span>Timeline: {service.timeline}</span>
                </div>

                <div className={styles.cardActions}>
                  <Link
                    href={`/services/${service.slug}`}
                    className={styles.detailLink}
                  >
                    See what is included →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
