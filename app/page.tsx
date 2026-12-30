import React from "react";
import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { ProofBand } from "@/components/sections/ProofBand";
import { ServicesMarquee } from "@/components/sections/ServicesMarquee";
import { HomeProblem } from "@/components/sections/HomeProblem";
import { HomeServices } from "@/components/sections/HomeServices";
import { HomeProcess } from "@/components/sections/HomeProcess";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { HomeConceptBanner } from "@/components/sections/HomeConceptBanner";
import { ProofArtefacts } from "@/components/sections/ProofArtefacts";
import { HomeFounder } from "@/components/sections/HomeFounder";
import { HomePricing } from "@/components/sections/HomePricing";
import { HomeFaq } from "@/components/sections/HomeFaq";
import { HomeFinalCta } from "@/components/sections/HomeFinalCta";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: {
    absolute:
      "Rayvix Digital — Websites, Google Profiles & Content in Mathura, Agra & Noida",
  },
  description:
    "Websites that bring you calls, not just compliments. Rayvix Digital builds websites, Google Business profiles and content for clinics, coaching institutes and local businesses in Mathura, Agra and Noida.",
  alternates: {
    canonical: SITE_CONFIG.url,
  },
  openGraph: {
    url: SITE_CONFIG.url,
    locale: SITE_CONFIG.locale,
    siteName: SITE_CONFIG.name,
    type: "website",
    title:
      "Rayvix Digital — Websites, Google Profiles & Content in Mathura, Agra & Noida",
    description:
      "Rayvix Digital builds websites, Google Business profiles and content for clinics, coaching institutes and local businesses in Mathura, Agra and Noida.",
    images: [
      {
        url: `${SITE_CONFIG.url}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Rayvix Digital — Websites, Google Profiles & Content in Mathura, Agra & Noida",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Rayvix Digital — Websites, Google Profiles & Content in Mathura, Agra & Noida",
    description:
      "Rayvix Digital builds websites, Google Business profiles and content for clinics, coaching institutes and local businesses in Mathura, Agra and Noida.",
    images: [`${SITE_CONFIG.url}/opengraph-image`],
  },
};

export default function Home() {
  return (
    <div data-theme="dark-minimal">
      {/* Desktop-only subtle cursor-follow gold glow */}
      <CursorGlow />

      {/* 1. Hero */}
      <Hero />

      {/* Slim Proof Band */}
      <ProofBand />

      {/* Slow Services Marquee Strip */}
      <ServicesMarquee />

      {/* 2. The Problem */}
      <HomeProblem />

      {/* 3. What We Do */}
      <HomeServices />

      {/* 4. How It Works */}
      <HomeProcess />

      {/* 5. Work & Concepts */}
      <FeaturedWork />

      {/* Mid-page visual peak: Free Concept Banner */}
      <HomeConceptBanner />

      {/* Honest Proof Artefacts: Sample 3-point check & service area map strip */}
      <ProofArtefacts />

      {/* 6. Founder */}
      <HomeFounder />

      {/* 7. Pricing Teaser */}
      <HomePricing />

      {/* 8. FAQ */}
      <HomeFaq />

      {/* 9. Final CTA (WhatsApp Free Check) */}
      <HomeFinalCta />
    </div>
  );
}
