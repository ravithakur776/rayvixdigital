import React from "react";
import { Accordion, type AccordionEntry } from "@/components/ui/Accordion";
import { FREE_CHECK_WHATSAPP_URL } from "@/lib/contact-data";
import styles from "./HomeFaq.module.css";

const HOME_FAQS: AccordionEntry[] = [
  {
    question: "How much does a website cost?",
    answer:
      "Websites start from ₹15,000. Care plans start from ₹2,999/month, and Growth plans start from ₹7,999/month. The final price depends on how many pages, photos and features you need, and you always get a fixed written quote before we begin.",
  },
  {
    question: "How long does it take to go live?",
    answer:
      "Most local business websites go live in 2 to 4 weeks. If your photos, services list and phone numbers are ready early, we can usually move even faster.",
  },
  {
    question: "Do you offer support in Hindi?",
    answer:
      "Yes. You can talk to us on WhatsApp, phone calls and reviews in Hindi or English — whichever is comfortable for you and your staff.",
  },
  {
    question: "Who updates the site after it goes live?",
    answer:
      "You have two simple choices: send us changes on WhatsApp anytime under a monthly care plan, or let us show your team how to edit basic details like hours, notices and prices yourselves.",
  },
  {
    question: "What if I already have an Instagram page?",
    answer:
      "Keep using Instagram — it is great for staying visible to people who already follow you. A website and Google profile catch people who search on Google when they need a clinic, class or shop right now, even if they never saw your posts.",
  },
];

export function HomeFaq() {
  return (
    <section className={styles.section} aria-label="Frequently Asked Questions">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.headerCol} data-reveal="">
            <p className="eyebrow-pill">08 · FAQ</p>
            <h2 className={styles.heading}>
              Questions local owners <em>ask us.</em>
            </h2>
            <p className={styles.lead}>
              Straight answers about pricing, timelines, Hindi support and how
              updates work after launch.
            </p>

            {/* Clean uncluttered WhatsApp card (no extra mascot here) */}
            <a
              href={FREE_CHECK_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.unsureCard}
            >
              <span className={styles.unsureIcon} aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </span>
              <div className={styles.unsureCopy}>
                <span className={styles.unsureTitle}>Still unsure? WhatsApp me</span>
                <span className={styles.unsureSub}>Ask directly in Hindi or English →</span>
              </div>
            </a>
          </div>

          <div className={styles.accordionWrap} data-reveal="">
            <Accordion items={HOME_FAQS} defaultOpenIndex={0} />
          </div>
        </div>
      </div>
    </section>
  );
}
