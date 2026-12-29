import React from "react";
import type { Metadata } from "next";
import { SelectedWorkShowcase } from "@/components/sections/SelectedWorkShowcase";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Selected Work — Real Websites & Studio Concepts",
  description:
    "Live client work and studio concepts for coaching institutes, clinics, gyms, resorts and online stores: Emprise Academy, Vedanta Dental, Lion's Fitness, XEVORAS, Lakshya Academy and Amar Resort.",
  openGraph: {
    title: "Selected Work | Rayvix Digital",
    description:
      "Real websites and studio concepts for coaching institutes, clinics, gyms, resorts and online stores by Rayvix Digital.",
    url: `${SITE_CONFIG.url}/portfolio`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
    images: [{ url: `${SITE_CONFIG.url}/opengraph-image`, width: 1200, height: 630, alt: SITE_CONFIG.name }],
  },
  alternates: {
    canonical: `${SITE_CONFIG.url}/portfolio`,
  },
};

export default function PortfolioPage() {
  return <SelectedWorkShowcase mode="portfolio" />;
}
