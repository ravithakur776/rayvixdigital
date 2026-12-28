"use client";

import React, { useState } from "react";
import { STUDIO_TOUCHPOINTS } from "@/lib/contact-data";
import styles from "./QuickEnquiryForm.module.css";

const NEED_OPTIONS = [
  "Website",
  "Google Business Profile",
  "Branding & Design",
  "Content & Reels",
  "Google & Instagram Ads",
  "WhatsApp Follow-Up",
  "Complete Setup / Not Sure Yet",
];

export function QuickEnquiryForm() {
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [need, setNeed] = useState(NEED_OPTIONS[0]);
  const [error, setError] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const digits = whatsapp.replace(/\D/g, "");

    if (!trimmedName) {
      setError("Please enter your name.");
      return;
    }

    if (digits.length < 10) {
      setError("Please enter a valid WhatsApp number (at least 10 digits).");
      return;
    }

    setError("");

    const message = [
      `Hi Ravi, I'd like a free online presence check.`,
      `Name: ${trimmedName}`,
      `WhatsApp: ${whatsapp.trim()}`,
      `Need: ${need}`,
    ].join("\n");

    const url = `${STUDIO_TOUCHPOINTS.whatsappUrl}?text=${encodeURIComponent(message)}`;
    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.eyebrow}>Fastest Reply — WhatsApp</span>
        <h2 className={styles.title}>Quick Enquiry</h2>
        <p className={styles.subtitle}>
          Fill 3 details below. It opens WhatsApp directly with your message ready to send.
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
          <label htmlFor="quick-whatsapp" className={styles.label}>
            WhatsApp number
          </label>
          <input
            id="quick-whatsapp"
            name="whatsapp"
            type="tel"
            autoComplete="tel"
            placeholder="Your 10-digit WhatsApp number"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            className={styles.input}
            required
          />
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
