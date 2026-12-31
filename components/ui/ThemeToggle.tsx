"use client";

import React, { useEffect, useState } from "react";
import styles from "./ThemeToggle.module.css";

const STORAGE_KEY = "color-scheme";

function getResolvedTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

function applyTheme(theme: "light" | "dark") {
  const html = document.documentElement;
  html.classList.add("theme-animating");
  html.setAttribute("data-theme", theme);

  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) meta.setAttribute("content", theme);

  const metaThemeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute("content", theme === "dark" ? "#0B090A" : "#FBF7F2");
  }

  window.setTimeout(() => {
    html.classList.remove("theme-animating");
  }, 340);
}

/**
 * Header sun/moon toggle with smooth animated icon morph.
 * Strict LIGHT default on every first visit; user toggle choice remembered in localStorage.
 */
export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const t = window.setTimeout(() => setTheme(getResolvedTheme()), 0);

    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return;
      const next = e.newValue === "dark" ? "dark" : "light";
      applyTheme(next);
      setTheme(next);
    };

    window.addEventListener("storage", onStorage);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const toggle = () => {
    const next: "light" | "dark" = getResolvedTheme() === "dark" ? "light" : "dark";
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {}
    applyTheme(next);
    setTheme(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={styles.toggleBtn}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      data-theme-toggle=""
    >
      <span className={styles.iconStack} aria-hidden="true">
        <span className={styles.iconSun}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
        </span>
        <span className={styles.iconMoon}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        </span>
      </span>
    </button>
  );
}
