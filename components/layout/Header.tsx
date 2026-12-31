"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/lib/constants";
import { FREE_CHECK_WHATSAPP_URL } from "@/lib/contact-data";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { MobileNav } from "./MobileNav";
import styles from "./Header.module.css";

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Sliding active-link gold underline
  useEffect(() => {
    const nav = navRef.current;
    const indicator = indicatorRef.current;
    if (!nav || !indicator) return;

    const moveTo = (el: HTMLElement | null) => {
      if (!el) {
        indicator.style.opacity = "0";
        return;
      }
      const navRect = nav.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      indicator.style.opacity = "1";
      indicator.style.width = `${elRect.width}px`;
      indicator.style.transform = `translate3d(${elRect.left - navRect.left}px, 0, 0)`;
    };

    const activeEl = nav.querySelector<HTMLElement>("[aria-current='page']");
    moveTo(activeEl);

    const onResize = () => moveTo(nav.querySelector<HTMLElement>("[aria-current='page']"));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(styles.header, isScrolled && styles.headerScrolled)}
      >
        <div className={cn("container", styles.inner)}>
          <Logo variant="auto" size="md" layout="horizontal" priority />

          <nav
            ref={navRef}
            className={styles.desktopNav}
            aria-label="Main Navigation"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    styles.navLink,
                    isActive && styles.navLinkActive
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
            <span
              ref={indicatorRef}
              className={styles.slidingUnderline}
              aria-hidden="true"
            />
          </nav>

          <div className={styles.actions}>
            <ThemeToggle />

            <div className={styles.desktopCta}>
              <Button href={FREE_CHECK_WHATSAPP_URL} variant="primary" size="sm">
                Get My Free Check
              </Button>
            </div>

            <button
              type="button"
              className={cn(
                styles.hamburger,
                isMobileOpen && styles.hamburgerOpen
              )}
              onClick={() => setIsMobileOpen((prev) => !prev)}
              aria-label={isMobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMobileOpen}
              aria-controls="mobile-nav-menu"
            >
              <span className={styles.hamburgerLine} />
              <span className={styles.hamburgerLine} />
              <span className={styles.hamburgerLine} />
            </button>
          </div>
        </div>
      </header>

      <MobileNav
        isOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
      />
    </>
  );
}
