import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/lib/constants";

export const alt =
  "Rayvix Digital — Websites, Google Profiles & Content for Mathura, Agra & Noida";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "76px 84px",
          backgroundColor: "#0B090A",
          backgroundImage:
            "radial-gradient(ellipse 75% 65% at 88% 12%, rgba(74, 14, 23, 0.58) 0%, rgba(11, 9, 10, 0) 68%)",
          color: "#F4EFE6",
          fontFamily: "sans-serif",
          border: "1px solid rgba(200, 173, 141, 0.25)",
        }}
      >
        {/* Top Row: Eyebrow + Accent Line */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "2px",
              backgroundColor: "#C8AD8D",
            }}
          />
          <div
            style={{
              fontSize: "20px",
              fontWeight: 600,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "#C8AD8D",
            }}
          >
            WEBSITES • BRANDING • GOOGLE • ADS
          </div>
        </div>

        {/* Center Wordmark */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: "16px",
            }}
          >
            <span
              style={{
                fontSize: "96px",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: "#F4EFE6",
                lineHeight: 1,
              }}
            >
              RAYVIX
            </span>
            <span
              style={{
                fontSize: "96px",
                fontWeight: 300,
                letterSpacing: "0.08em",
                color: "#C8AD8D",
                lineHeight: 1,
              }}
            >
              DIGITAL
            </span>
          </div>

          <div
            style={{
              fontSize: "30px",
              fontWeight: 400,
              color: "#A9A29B",
              maxWidth: "820px",
              lineHeight: 1.35,
            }}
          >
            Websites, Google profiles and content for local businesses in
            Mathura, Agra and Noida.
          </div>
        </div>

        {/* Bottom Domain + Gold Rule */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "28px",
            borderTop: "1px solid rgba(200, 173, 141, 0.3)",
            fontSize: "22px",
            color: "#A9A29B",
          }}
        >
          <span style={{ color: "#C8AD8D", fontWeight: 600 }}>
            {SITE_CONFIG.domain}
          </span>
          <span>WhatsApp: +91 9528395833</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
