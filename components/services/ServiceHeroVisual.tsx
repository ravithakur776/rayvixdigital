import React from "react";
import Image from "next/image";
import styles from "./ServiceHeroVisual.module.css";

/**
 * Distinct visual identity for each of the 6 service pages:
 * - websites: layered real portfolio browser mockups
 * - google-profile-local-seo: stylised dark map with pin cluster & ranking card
 * - reels-content: 3 vertical 9:16 reel frames in a slight arc
 * - branding: logo / colour / typography specimen board
 * - ads: clean dashboard card with chart line drawing
 * - whatsapp-automation: chat thread with appearing bubbles
 */
export function ServiceHeroVisual({ slug }: { slug: string }) {
  switch (slug) {
    case "websites":
      return (
        <div className={styles.webStack} aria-label="Layered website previews">
          <div className={`${styles.webCard} ${styles.webBack}`}>
            <Image
              src="/images/work-xevoras.jpg"
              alt="XEVORAS website preview"
              fill
              sizes="360px"
              className={styles.coverImg}
            />
          </div>
          <div className={`${styles.webCard} ${styles.webFront}`}>
            <div className={styles.miniBar} aria-hidden="true">
              <span /><span /><span />
              <small>empriseacademy.com</small>
            </div>
            <div className={styles.miniScreen}>
              <Image
                src="/images/work-emprise-academy.jpg"
                alt="Emprise Academy website preview"
                fill
                sizes="420px"
                className={styles.containTop}
              />
            </div>
          </div>
        </div>
      );

    case "google-profile-local-seo":
      return (
        <div className={styles.mapPanel} aria-label="Stylised local ranking map">
          <span className={styles.sampleTag}>SAMPLE PREVIEW</span>
          <div className={styles.mapGrid}>
            <span className={styles.pinMain} title="Your Shop">
              <i />
              <b>#1 Local</b>
            </span>
            <span className={styles.pinOther} style={{ top: "24%", left: "22%" }} />
            <span className={styles.pinOther} style={{ top: "68%", left: "72%" }} />
            <span className={styles.pinOther} style={{ top: "30%", left: "76%" }} />
          </div>
          <div className={styles.rankCard}>
            <strong>Google Business Profile</strong>
            <span>Photos · Hours · Categories · Reviews</span>
          </div>
        </div>
      );

    case "reels-content":
      return (
        <div className={styles.reelArc} aria-label="Vertical reel frames preview">
          <div className={`${styles.reelFrame} ${styles.reelLeft}`}>
            <span>TIPS</span>
            <small>0:30</small>
          </div>
          <div className={`${styles.reelFrame} ${styles.reelCenter}`}>
            <span className={styles.playDot}>▶</span>
            <strong>Your Story</strong>
            <small>9:16 REEL</small>
          </div>
          <div className={`${styles.reelFrame} ${styles.reelRight}`}>
            <span>OFFER</span>
            <small>0:15</small>
          </div>
        </div>
      );

    case "branding":
      return (
        <div className={styles.brandBoard} aria-label="Brand specimen board">
          <div className={styles.brandTop}>
            <span className={styles.brandMono}>RV</span>
            <div>
              <strong>Playfair Display</strong>
              <small>Inter · JetBrains Mono</small>
            </div>
          </div>
          <div className={styles.swatches}>
            <span style={{ backgroundColor: "#0B090A" }}><small>#0B090A</small></span>
            <span style={{ backgroundColor: "#4A0E17" }}><small>#4A0E17</small></span>
            <span style={{ backgroundColor: "#DFC9AB", color: "#0B090A" }}><small>#DFC9AB</small></span>
            <span style={{ backgroundColor: "#F4EFE6", color: "#0B090A" }}><small>#F4EFE6</small></span>
          </div>
        </div>
      );

    case "ads":
      return (
        <div className={styles.adsCard} aria-label="Local ads campaign chart layout">
          <div className={styles.adsHead}>
            <span className={styles.sampleTag}>SAMPLE LAYOUT</span>
            <small>Calls &amp; WhatsApp Focus</small>
          </div>
          <svg viewBox="0 0 320 120" className={styles.adsChart} fill="none" aria-hidden="true">
            <line x1="0" y1="95" x2="320" y2="95" stroke="rgba(244,239,230,0.12)" />
            <line x1="0" y1="55" x2="320" y2="55" stroke="rgba(244,239,230,0.08)" strokeDasharray="4 4" />
            <path
              d="M 8 92 C 58 84, 78 66, 124 62 C 170 58, 198 34, 248 28 C 276 24, 296 16, 312 12"
              stroke="#DFC9AB"
              strokeWidth="2.5"
              strokeLinecap="round"
              className={styles.chartPath}
            />
            <circle cx="312" cy="12" r="4.5" fill="#DFC9AB" />
          </svg>
          <p className={styles.adsFoot}>Transparent spend directly inside your own ad account.</p>
        </div>
      );

    default:
      return (
        <div className={styles.waThread} aria-label="WhatsApp automation preview">
          <div className={styles.waHead}>
            <span className={styles.waDot} />
            <strong>WhatsApp Business Flow</strong>
          </div>
          <div className={styles.waIn}>Hi, timings kya hain?</div>
          <div className={styles.waOut}>Namaste! Hum subah 9am–9pm open hain. Location pin ya fee details chahiye?</div>
          <div className={styles.waChips}>
            <span>Location</span>
            <span>Fees</span>
            <span>Book Call</span>
          </div>
        </div>
      );
  }
}
