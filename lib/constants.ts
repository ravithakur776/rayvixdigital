/* ============================================================
   RAYVIX DIGITAL — Site Constants & Configuration
   Single source of truth for brand copy, navigation, services.
   ============================================================ */

function resolveSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (envUrl) {
    const normalized = envUrl.replace(/\/+$/, "");
    const isLocal = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(
      normalized
    );
    if (!isLocal) {
      return normalized.replace(
        /^https?:\/\/rayvixdigital\.com$/i,
        "https://www.rayvixdigital.com"
      );
    }
  }
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    const cleaned = vercelProd.replace(/^https?:\/\//i, "").replace(/\/+$/, "");
    if (/^rayvixdigital\.com$/i.test(cleaned)) {
      return "https://www.rayvixdigital.com";
    }
    return `https://${cleaned}`;
  }
  return "https://www.rayvixdigital.com";
}

const SITE_URL = resolveSiteUrl();

export const SITE_CONFIG = {
  name: "Rayvix Digital",
  tagline: "Websites, Google Profiles & Content for Mathura, Agra & Noida",
  description:
    "Rayvix Digital builds websites, Google Business profiles and content for clinics, coaching institutes and local businesses in Mathura, Agra and Noida.",
  url: SITE_URL,
  domain: SITE_URL.replace(/^https?:\/\//i, ""),
  locale: "en_IN",
  creator: "Rayvix Digital",
} as const;

export const BRAND_COLORS = {
  bg: "#0B090A",
  maroon: "#4A0E17",
  gold: "#C8AD8D",
  warmWhite: "#F4EFE6",
  softGrey: "#A9A29B",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
] as const;

export const SERVICE_CATEGORIES = [
  { slug: "websites", label: "Websites" },
  { slug: "branding", label: "Branding" },
  { slug: "google-profile-local-seo", label: "Google Profile & Local SEO" },
  { slug: "reels-content", label: "Reels & Content" },
  { slug: "ads", label: "Ads" },
  { slug: "whatsapp-automation", label: "WhatsApp Automation" },
] as const;

export const SOCIAL_LINKS = {
  instagram: "https://instagram.com/rayvixdigital",
  facebook: "https://www.facebook.com/rayvixdigital",
} as const;
