import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES_DATA, getServiceBySlug } from "@/lib/services-data";
import { STUDIO_TOUCHPOINTS } from "@/lib/contact-data";
import { Button } from "@/components/ui/Button";
import { ServiceHeroVisual } from "@/components/services/ServiceHeroVisual";
import { SITE_CONFIG } from "@/lib/constants";
import styles from "./service-detail.module.css";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: `${service.title} — Mathura, Agra & Noida`,
    description: `${service.shortLine} ${service.startingPrice}. Timeline: ${service.timeline}.`,
    openGraph: {
      title: `${service.title} | Rayvix Digital`,
      description: service.shortLine,
      url: `${SITE_CONFIG.url}/services/${service.slug}`,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      type: "website",
      images: [{ url: `${SITE_CONFIG.url}/opengraph-image`, width: 1200, height: 630, alt: SITE_CONFIG.name }],
    },
    alternates: {
      canonical: `${SITE_CONFIG.url}/services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const whatsappHref = `${STUDIO_TOUCHPOINTS.whatsappUrl}?text=${encodeURIComponent(
    service.whatsappMessage
  )}`;
  const serviceUrl = `${SITE_CONFIG.url}/services/${service.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_CONFIG.url}/services` },
          { "@type": "ListItem", position: 3, name: service.title, item: serviceUrl },
        ],
      },
      {
        "@type": "Service",
        name: service.title,
        serviceType: service.title,
        description: service.shortLine,
        url: serviceUrl,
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
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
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
      {/* Hero */}
      <section className={styles.hero} aria-label={`${service.title} Overview`}>
        <div className="container">
          <Link href="/services" className={styles.backLink}>
            ← Back to all six services
          </Link>

          <div className={styles.heroGrid}>
            <div>
              <p className={styles.eyebrow}>
                <span className={styles.eyebrowLine} aria-hidden="true" />
                <span>SERVICES — {service.number}</span>
              </p>

              <h1 className={styles.title}>{service.title}</h1>
              <p className={styles.intro}>{service.intro}</p>

              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.78rem",
                  color: "var(--dm-gold)",
                  marginBottom: "var(--space-6)",
                  letterSpacing: "0.06em",
                }}
              >
                {service.startingPrice} · Timeline: {service.timeline} · Replies 9am–9pm
              </p>

              <div className={styles.heroActions}>
                <Button href={whatsappHref} variant="primary" size="lg">
                  Get My Free Check on WhatsApp
                </Button>
                <Button href={`/contact?service=${service.slug}`} variant="outline" size="lg">
                  Use Contact Form
                </Button>
              </div>
            </div>

            {/* Distinct visual identity unique to this service */}
            <div>
              <ServiceHeroVisual slug={service.slug} />
            </div>
          </div>
        </div>
      </section>

      {/* Who It Is For */}
      <section className={styles.section} aria-label="Who it is for">
        <div className="container">
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            <span>Who It Is For</span>
          </p>
          <h2 className={styles.sectionHeading}>
            Built for local businesses in Mathura, Agra and Noida.
          </h2>

          <div className={styles.audienceGrid}>
            {service.whoItIsFor.map((item) => (
              <article key={item.audience} className={styles.audienceCard}>
                <h3 className={styles.audienceTitle}>{item.audience}</h3>
                <p className={styles.audienceText}>{item.need}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* What Is Included */}
      <section id="scope" className={styles.sectionAlt} aria-label="What is included">
        <div className="container">
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            <span>What Is Included</span>
          </p>
          <h2 className={styles.sectionHeading}>Everything covered clearly.</h2>

          <ul className={styles.includedList}>
            {service.included.map((item) => (
              <li key={item} className={styles.includedRow}>
                <span className={styles.dash} aria-hidden="true">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Quick FAQs */}
      <section className={styles.section} aria-label="Common questions">
        <div className="container">
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            <span>Questions</span>
          </p>
          <h2 className={styles.sectionHeading}>Good to know first.</h2>

          <div className={styles.faqGrid}>
            {service.faqs.map((faq) => (
              <article key={faq.question} className={styles.faqCard}>
                <h3 className={styles.faqQuestion}>{faq.question}</h3>
                <p className={styles.faqAnswer}>{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className={styles.ctaSection} aria-label="WhatsApp call to action">
        <div className="container">
          <div className={styles.ctaRow}>
            <div>
              <h2 className={styles.ctaHeading}>
                Ask about {service.title} on WhatsApp.
              </h2>
              <p className={styles.ctaText}>
                {service.startingPrice} · Timeline: {service.timeline}. Message
                us directly for a plain answer and a written quote.
              </p>
            </div>
            <Button href={whatsappHref} variant="primary" size="lg">
              Get My Free Check
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
