import React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import styles from "./Logo.module.css";

export interface LogoProps {
  variant?: "light" | "dark" | "auto";
  size?: "sm" | "md" | "lg";
  layout?: "horizontal" | "stacked" | "monogram";
  withLink?: boolean;
  priority?: boolean;
  className?: string;
}

export function Logo({
  variant = "auto",
  size = "md",
  layout = "horizontal",
  withLink = true,
  priority = false,
  className,
}: LogoProps) {
  const monogramDimensions = {
    sm: { width: 32, height: 32 },
    md: { width: 40, height: 40 },
    lg: { width: 54, height: 54 },
  }[size];

  const stackedDimensions = {
    sm: { width: 140, height: 150 },
    md: { width: 180, height: 195 },
    lg: { width: 240, height: 260 },
  }[size];

  const sizeClass = {
    sm: styles.sizeSm,
    md: styles.sizeMd,
    lg: styles.sizeLg,
  }[size];

  const renderMonogram = () => {
    if (variant === "dark") {
      return (
        <Image
          src="/images/monogram-dark.png"
          alt="Rayvix Digital Monogram"
          width={monogramDimensions.width}
          height={monogramDimensions.height}
          priority={priority}
        />
      );
    }
    if (variant === "light") {
      return (
        <Image
          src="/images/monogram-light.png"
          alt="Rayvix Digital Monogram"
          width={monogramDimensions.width}
          height={monogramDimensions.height}
          priority={priority}
        />
      );
    }
    // Auto theme-aware swap with zero hydration flash
    return (
      <>
        <Image
          src="/images/monogram-light.png"
          alt="Rayvix Digital Monogram"
          width={monogramDimensions.width}
          height={monogramDimensions.height}
          priority={priority}
          className="logo-for-light"
        />
        <Image
          src="/images/monogram-dark.png"
          alt="Rayvix Digital Monogram"
          width={monogramDimensions.width}
          height={monogramDimensions.height}
          priority={priority}
          className="logo-for-dark"
        />
      </>
    );
  };

  let logoContent: React.ReactNode;

  if (layout === "monogram") {
    logoContent = (
      <div className={cn(styles.monogram, className)}>{renderMonogram()}</div>
    );
  } else if (layout === "stacked") {
    logoContent = (
      <div className={cn(styles.logoWrapper, sizeClass, className)}>
        {variant === "auto" ? (
          <>
            <Image
              src="/images/logo-light.png"
              alt="Rayvix Digital"
              width={stackedDimensions.width}
              height={stackedDimensions.height}
              priority={priority}
              className="logo-for-light"
            />
            <Image
              src="/images/logo-dark.png"
              alt="Rayvix Digital"
              width={stackedDimensions.width}
              height={stackedDimensions.height}
              priority={priority}
              className="logo-for-dark"
            />
          </>
        ) : (
          <Image
            src={variant === "dark" ? "/images/logo-dark.png" : "/images/logo-light.png"}
            alt="Rayvix Digital"
            width={stackedDimensions.width}
            height={stackedDimensions.height}
            priority={priority}
          />
        )}
      </div>
    );
  } else {
    logoContent = (
      <div className={cn(styles.horizontalLockup, sizeClass, className)}>
        <div className={styles.monogram}>{renderMonogram()}</div>
        <div className={styles.textGroup}>
          <span className={styles.brandName}>Rayvix</span>
          <span className={styles.brandTag}>Digital</span>
        </div>
      </div>
    );
  }

  if (withLink) {
    return (
      <Link
        href="/"
        className={styles.logoLink}
        aria-label="Rayvix Digital — Return to homepage"
      >
        {logoContent}
      </Link>
    );
  }

  return logoContent;
}
