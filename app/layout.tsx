import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { playfairDisplay, inter, jetbrainsMono } from "@/lib/fonts";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/lib/constants";
import { STUDIO_TOUCHPOINTS } from "@/lib/contact-data";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { BrandFlash } from "@/components/motion/BrandFlash";
import { PageTransitionCurtain } from "@/components/motion/PageTransitionCurtain";
import { CustomCursor } from "@/components/motion/CustomCursor";
import "@/styles/globals.css";
import "@/styles/fonts.css";

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const GSC_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  metadataBase: new URL(SITE_CONFIG.url),
  openGraph: {
    type: "website",
    locale: SITE_CONFIG.locale,
    siteName: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    images: [
      {
        url: `${SITE_CONFIG.url}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    images: [`${SITE_CONFIG.url}/opengraph-image`],
  },
  verification: GSC_VERIFICATION ? { google: GSC_VERIFICATION } : undefined,
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0B090A",
  width: "device-width",
  initialScale: 1,
};

const LOCAL_BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE_CONFIG.name,
  description: SITE_CONFIG.description,
  url: SITE_CONFIG.url,
  image: `${SITE_CONFIG.url}/opengraph-image`,
  telephone: STUDIO_TOUCHPOINTS.phoneRaw,
  email: STUDIO_TOUCHPOINTS.email,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mathura",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  areaServed: [
    { "@type": "City", name: "Mathura" },
    { "@type": "City", name: "Agra" },
    { "@type": "City", name: "Noida" },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: STUDIO_TOUCHPOINTS.phoneRaw,
    availableLanguage: ["English", "Hindi"],
    url: STUDIO_TOUCHPOINTS.whatsappUrl,
  },
  sameAs: [
    SOCIAL_LINKS.instagram,
    SOCIAL_LINKS.facebook,
    STUDIO_TOUCHPOINTS.whatsappUrl,
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        {/* LocalBusiness structured data for Mathura, Agra & Noida */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(LOCAL_BUSINESS_SCHEMA),
          }}
        />

        {/* Google Analytics 4 (loads only when NEXT_PUBLIC_GA_MEASUREMENT_ID is set) */}
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}');
              `}
            </Script>
          </>
        )}

        {/* Skip to main content — accessibility */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {/* Global Sticky Header */}
        <Header />

        {/* Main Content Area */}
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>

        {/* Global Editorial Footer */}
        <Footer />

        {/* Sticky WhatsApp Action (mobile-safe, all pages) */}
        <WhatsAppFloat />

        {/* Once-only scroll reveal observer */}
        <ScrollReveal />

        {/* First-visit RV brand flash (max 600ms, skippable) */}
        <BrandFlash />

        {/* Route transition maroon curtain wipe (500ms) */}
        <PageTransitionCurtain />

        {/* Desktop custom cursor accent (native cursor stays visible) */}
        <CustomCursor />
      </body>
    </html>
  );
}
