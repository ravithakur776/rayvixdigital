"use client";

import React, { useEffect, useState } from "react";
import styles from "./ThemeToggle.module.css";

const STORAGE_KEY = "color-scheme";

function getResolvedTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "dark" || attr === "light") return attr;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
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
 * Header sun/moon theme toggle:
 * - Syncs <meta name="color-scheme">, data-theme, and localStorage
 * - Smooth 300ms transition (applied only on toggle, never on load)
 * - Listens to storage events across tabs and OS scheme changes when unpinned
 */
export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const syncTimer = window.setTimeout(() => setTheme(getResolvedTheme()), 0);

    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return;
      const next =
        e.newValue === "dark" || e.newValue === "light"
          ? e.newValue
          : window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light";
      applyTheme(next);
      setTheme(next);
    };

    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = (ev: MediaQueryListEvent) => {
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored === "light" || stored === "dark") return;
      } catch {}
      const next = ev.matches ? "dark" : "light";
      applyTheme(next);
      setTheme(next);
    };

    window.addEventListener("storage", onStorage);
    mql.addEventListener("change", onSystemChange);

    return () => {
      window.clearTimeout(syncTimer);
      window.removeEventListener("storage", onStorage);
      mql.removeEventListener("change", onSystemChange);
    };
  }, []);

  const toggle = () => {
    const current = getResolvedTheme();
    const target: "light" | "dark" = current === "dark" ? "light" : "dark";
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const systemTheme: "light" | "dark" = systemPrefersDark ? "dark" : "light";

    try {
      if (target === systemTheme) {
        window.localStorage.removeItem(STORAGE_KEY);
      } else {
        window.localStorage.setItem(STORAGE_KEY, target);
      }
    } catch {}

    applyTheme(target);
    setTheme(target);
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
      {/* Sun icon shown in dark mode; moon icon shown in light mode (CSS-synced for zero flash) */}
      <span className={styles.iconSun} aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      </span>
      <span className={styles.iconMoon} aria-hidden="true">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      </span>
    </button>
  );
}
