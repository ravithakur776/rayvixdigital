"use client";

import React, { useRef } from "react";
import Link from "next/link";
import styles from "./HomeServices.module.css";

interface ServiceGlowCardProps {
  href: string;
  featured?: boolean;
  children: React.ReactNode;
}

export function ServiceGlowCard({
  href,
  featured,
  children,
}: ServiceGlowCardProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--sx", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--sy", `${e.clientY - rect.top}px`);
  };

  return (
    <Link
      ref={ref}
      href={href}
      onPointerMove={onMove}
      className={`${styles.cell} ${featured ? styles.cellFeatured : ""}`}
    >
      <span className={styles.cursorGlow} aria-hidden="true" />
      <div className={styles.cellContent}>{children}</div>
    </Link>
  );
}
