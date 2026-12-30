import React from "react";
import Image from "next/image";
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
            <p className={styles.eyebrow}>
              <span aria-hidden="true">08</span>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              <span>FAQ</span>
            </p>
            <h2 className={styles.heading}>
              Questions local owners ask us.
            </h2>
            <p className={styles.lead}>
              Straight answers about pricing, timelines, Hindi support and how
              updates work after launch.
            </p>

            {/* "Still unsure? WhatsApp me" card with mascot */}
            <a
              href={FREE_CHECK_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.unsureCard}
            >
              <span className={styles.unsureAvatar}>
                <Image
                  src="/images/mascot-peek-v2.webp"
                  alt="Rayvix Digital mascot"
                  width={120}
                  height={120}
                  sizes="56px"
                  className={styles.unsureImg}
                />
              </span>
              <div className={styles.unsureCopy}>
                <span className={styles.unsureTitle}>
                  Still unsure? WhatsApp me
                </span>
                <span className={styles.unsureSub}>
                  Ask directly in Hindi or English →
                </span>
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
