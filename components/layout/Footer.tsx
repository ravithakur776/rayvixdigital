"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { SITE_CONFIG, NAV_LINKS, SERVICE_CATEGORIES, SOCIAL_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { gsap, registerGsap, prefersReducedMotion } from "@/lib/motion";
import styles from "./Footer.module.css";

export function Footer() {
  const currentYear = 2026;
  const wordmarkRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = wordmarkRef.current;
    if (!el || prefersReducedMotion()) return;
    registerGsap();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { backgroundPosition: "0% 50%" },
        {
          backgroundPosition: "100% 50%",
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.45,
          },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.mainFooter}>
        <div className={cn("container", styles.grid)}>
          <div className={styles.brandCol}>
            <Logo variant="auto" size="md" layout="horizontal" />
            <p className={styles.brandDescription}>
              Websites, Google profiles and content for clinics, coaching
              institutes and local businesses in Mathura, Agra and Noida.
            </p>

            <div className={styles.statusIndicator}>
              <span className={styles.statusDot} aria-hidden="true" />
              <span>Based in Mathura, Uttar Pradesh</span>
            </div>

            <nav className={styles.serviceAreaNav} aria-label="Service areas">
              <Link href="/website-design-mathura">Mathura</Link>
              <span aria-hidden="true">·</span>
              <Link href="/website-design-vrindavan">Vrindavan</Link>
              <span aria-hidden="true">·</span>
              <Link href="/website-design-agra">Agra</Link>
              <span aria-hidden="true">·</span>
              <Link href="/contact">Noida</Link>
            </nav>
          </div>

          <div>
            <h3 className={styles.colHeading}>Explore</h3>
            <ul className={styles.linkList}>
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.footerLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={styles.colHeading}>Services</h3>
            <ul className={styles.linkList}>
              {SERVICE_CATEGORIES.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className={styles.footerLink}
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.connectCol}>
            <h3 className={styles.colHeading}>Connect</h3>
            <p className={styles.brandDescription}>
              Send your business name on WhatsApp or email us directly.
            </p>
            <a
              href="mailto:contact.rayvix@gmail.com"
              className={styles.connectEmail}
            >
              contact.rayvix@gmail.com
            </a>

            <div className={styles.socialRow}>
              <a
                href={SOCIAL_LINKS.instagram}
                className={styles.socialButton}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rayvix Digital on Instagram"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href={SOCIAL_LINKS.facebook}
                className={styles.socialButton}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rayvix Digital on Facebook"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className={cn("container", styles.bottomInner)}>
          <p className={styles.copyright}>
            © {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>

          <div className={styles.legalLinks}>
            <Link href="/privacy" className={styles.legalLink}>
              Privacy Policy
            </Link>
            <Link href="/terms" className={styles.legalLink}>
              Terms of Service
            </Link>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className={styles.backToTopButton}
            aria-label="Back to top of page"
          >
            <svg
              className={styles.featherIcon}
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 21c0-5 0-9 5-14 2-2 3-4 3-5-2 0-5 1-8 4-3 3-4 7-4 11" />
              <circle cx="15" cy="9" r="1.5" fill="currentColor" stroke="none" />
              <path d="M8 21l4-4" />
            </svg>
            <span>Back to top</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="12" y1="19" x2="12" y2="5" />
              <polyline points="5 12 12 5 19 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Oversized monumental footer wordmark with scroll-driven gold gradient sheen */}
      <div className={styles.wordmarkBand} aria-hidden="true">
        <span ref={wordmarkRef} className={styles.wordmarkText}>
          RAYVIX
        </span>
      </div>
    </footer>
  );
}
