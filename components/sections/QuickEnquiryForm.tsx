"use client";

import React, { useState } from "react";
import { SERVICE_CATEGORIES } from "@/lib/constants";
import { STUDIO_TOUCHPOINTS } from "@/lib/contact-data";
import styles from "./QuickEnquiryForm.module.css";

const BUSINESS_TYPES = [
  "Clinic / Doctor",
  "Coaching Institute",
  "Local Shop / Retail",
  "Restaurant / Cafe",
  "Real Estate",
  "Salon / Fitness",
  "Other Local Business",
];

const NEED_OPTIONS = [
  ...SERVICE_CATEGORIES.map((s) => s.label),
  "Not Sure Yet",
];

export function QuickEnquiryForm() {
  const [name, setName] = useState("");
  const [businessType, setBusinessType] = useState(BUSINESS_TYPES[0]);
  const [need, setNeed] = useState(NEED_OPTIONS[0]);
  const [error, setError] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedName = name.trim();
    if (!trimmedName) {
      setError("Please enter your name.");
      return;
    }

    setError("");

    const message = [
      "Namaste, mujhe apne business ke liye free online presence check chahiye.",
      `Name: ${trimmedName}`,
      `Business type: ${businessType}`,
      `What I need: ${need}`,
    ].join("\n");

    const url = `${STUDIO_TOUCHPOINTS.whatsappUrl}?text=${encodeURIComponent(message)}`;
    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.eyebrow}>Fastest Reply — WhatsApp</span>
        <h2 className={styles.title}>Quick WhatsApp Form</h2>
        <p className={styles.subtitle}>
          Fill these 3 details. It opens WhatsApp directly with your message ready to send.
        </p>
      </div>

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <div className={styles.field}>
          <label htmlFor="quick-name" className={styles.label}>
            Name
          </label>
          <input
            id="quick-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={styles.input}
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="quick-business-type" className={styles.label}>
            Business type
          </label>
          <select
            id="quick-business-type"
            name="businessType"
            value={businessType}
            onChange={(e) => setBusinessType(e.target.value)}
            className={styles.select}
          >
            {BUSINESS_TYPES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="quick-need" className={styles.label}>
            What do you need?
          </label>
          <select
            id="quick-need"
            name="need"
            value={need}
            onChange={(e) => setNeed(e.target.value)}
            className={styles.select}
          >
            {NEED_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

        <button type="submit" className={styles.submitBtn}>
          <span>Get My Free Check</span>
          <span aria-hidden="true">→</span>
        </button>

        {whatsappUrl && (
          <p className={styles.fallback} role="status">
            WhatsApp did not open?{" "}
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              Tap here to send your message on WhatsApp
            </a>
            .
          </p>
        )}
      </form>
    </div>
  );
}
