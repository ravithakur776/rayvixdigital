import React from "react";
import Link from "next/link";
import { SERVICES_DATA } from "@/lib/services-data";
import { Button } from "@/components/ui/Button";
import styles from "./ServicesGrid.module.css";

export function ServicesGrid() {
  return (
    <section
      className={styles.servicesSection}
      aria-label="Studio Capabilities and Service Offerings"
    >
      <div className="container">
        {/* Asymmetric Section Header */}
        <div className={styles.headerGrid} data-reveal="">
          <div>
            <span className={styles.sectionLabel}>Capabilities & Disciplines</span>
            <h2 className={styles.sectionHeading}>
              End-to-End Digital Capabilities. Built Without Compromise.
            </h2>
          </div>
          <p className={styles.sectionLead}>
            We combine strategic vision, creative direction, and custom
            engineering to deliver websites, brand identities, and automated
            systems that help businesses grow.
          </p>
        </div>

        {/* 9-Cell Flat Hairline Architectural Grid */}
        <div className={styles.grid} data-reveal="">
          {SERVICES_DATA.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className={styles.card}
              aria-label={`Explore ${service.title} services`}
            >
              <div className={styles.cardHeader}>
                <span className={styles.number}>{service.number}</span>
                <span className={styles.tag}>{service.shortTag}</span>
              </div>

              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDescription}>{service.description}</p>

              {/* Top Deliverables (plain text, no pills) */}
              <p className={styles.deliverables}>
                {service.deliverables.slice(0, 3).join("  ·  ")}
              </p>

              {/* Action Link Footer */}
              <div className={styles.cardFooter}>
                <span>Explore Capability</span>
                <svg
                  className={styles.arrowIcon}
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </div>
            </Link>
          ))}
        </div>

        {/* Open Bottom Action Row (No Box Card) */}
        <div className={styles.bottomBar} data-reveal="">
          <div>
            <h4 className={styles.bottomTitle}>
              Require a Custom Multi-Disciplinary Partnership?
            </h4>
            <p className={styles.bottomText}>
              We craft tailored engagement models combining web architecture,
              brand identity, and automated systems for scaling enterprises.
            </p>
          </div>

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
            Full Capabilities & Methodology
          </Button>
        </div>
      </div>
    </section>
  );
}
