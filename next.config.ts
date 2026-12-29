import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/services/web-development", destination: "/services/websites", permanent: true },
      { source: "/services/brand-identity", destination: "/services/branding", permanent: true },
      { source: "/services/creative-direction", destination: "/services/branding", permanent: true },
      { source: "/services/seo", destination: "/services/google-profile-local-seo", permanent: true },
      { source: "/services/content-strategy", destination: "/services/reels-content", permanent: true },
      { source: "/services/social-media", destination: "/services/reels-content", permanent: true },
      { source: "/services/digital-marketing", destination: "/services/ads", permanent: true },
      { source: "/services/ai-automation", destination: "/services/whatsapp-automation", permanent: true },
      { source: "/services/digital-systems", destination: "/services/whatsapp-automation", permanent: true },
      { source: "/portfolio/veloce-creative-studio", destination: "/portfolio", permanent: true },
      { source: "/portfolio/vanguard-capital-advisors", destination: "/portfolio", permanent: true },
      { source: "/portfolio/lumina-luxury-living", destination: "/portfolio", permanent: true },
      { source: "/portfolio/aurora-health-clinic", destination: "/portfolio", permanent: true },
      { source: "/portfolio/mathura-coaching-institute", destination: "/portfolio", permanent: true },
      { source: "/portfolio/agra-family-restaurant", destination: "/portfolio", permanent: true },
    ];
  },
};

export default nextConfig;
