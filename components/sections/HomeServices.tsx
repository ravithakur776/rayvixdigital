import React from "react";
import Link from "next/link";
import { SERVICES_DATA } from "@/lib/services-data";
import styles from "./HomeServices.module.css";

export function HomeServices() {
  return (
    <section className={styles.section} aria-label="What we do">
      <div className="container">
        <div className={styles.headerGrid} data-reveal="">
          <div>
            <p className={styles.eyebrow}>
              <span aria-hidden="true">03</span>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              <span>What We Do</span>
            </p>
            <h2 className={styles.heading}>
              Six practical services that bring you enquiries.
            </h2>
          </div>

          <p className={styles.lead}>
            Start with one service or combine them. Everything is built for
            local owners who want clear results, not complicated dashboards.
          </p>
        </div>

        <div className={styles.grid} data-reveal="">
          {SERVICES_DATA.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className={styles.cell}
            >
              <div className={styles.cellTop}>
                <span className={styles.number}>{service.number}</span>
                <span className={styles.arrow} aria-hidden="true">
                  →
                </span>
              </div>
              <h3 className={styles.cellTitle}>{service.title}</h3>
              <p className={styles.cellLine}>{service.shortLine}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
