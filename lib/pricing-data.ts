export interface WebsiteOffer {
  name: string;
  price: string;
  period: string;
  timeline: string;
  bonus: string;
  summary: string;
  included: string[];
  ctaLabel: string;
  ctaHref: string;
  whatsappMessage: string;
}

export interface MonthlyPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  summary: string;
  includesIntro?: string;
  features: string[];
  note: string;
  featured?: boolean;
  ctaLabel: string;
  ctaHref: string;
  whatsappMessage: string;
}

export interface ComparisonRow {
  feature: string;
  detail: string;
  care: boolean | string;
  growth: boolean | string;
}

export interface PaymentTerm {
  number: string;
  title: string;
  description: string;
}

export interface PricingFAQ {
  question: string;
  answer: string;
}

export const WEBSITE_OFFER: WebsiteOffer = {
  name: "Website Build",
  price: "From ₹15,000",
  period: "One-time",
  timeline: "2–4 weeks",
  bonus: "First month of Care Plan free",
  summary:
    "One clear website package built for clinics, coaching institutes and local businesses in Mathura, Agra and Noida. Final quote depends on how many pages and features you need.",
  included: [
    "Mobile-friendly website designed around your business",
    "Click-to-call and WhatsApp enquiry buttons on key pages",
    "Google Business Profile & Maps connection",
    "Clear service pages so Google understands what you offer",
    "Your domain name and website stay in your own name",
    "Simple walkthrough on launch so you know how everything works",
  ],
  ctaLabel: "Get My Free Check",
  ctaHref: "/contact?service=websites",
  whatsappMessage:
    "Namaste, mujhe Website Build (from ₹15,000) ke baare mein jaanna hai.",
};

export const MONTHLY_PLANS: MonthlyPlan[] = [
  {
    id: "care",
    name: "Care Plan",
    price: "₹2,999",
    period: "per month",
    summary:
      "Keeps your website safe, fast, updated and active on Google without you worrying about it.",
    features: [
      "Hosting + domain management",
      "Security + weekly backup",
      "4 small updates/month",
      "Google Profile update twice a month",
      "Monthly 1-page report",
      "WhatsApp support within 24 hours",
    ],
    note: "Cancel anytime. First month free with a Website Build.",
    ctaLabel: "Get My Free Check",
    ctaHref: "/contact?service=google-profile-local-seo",
    whatsappMessage:
      "Namaste, mujhe Care Plan (₹2,999/month) ke baare mein jaanna hai.",
  },
  {
    id: "growth",
    name: "Growth Plan",
    price: "₹7,999",
    period: "per month",
    summary:
      "For businesses that want regular reels, more Google reviews and managed ads to bring steady calls.",
    includesIntro: "Everything in Care Plan, plus:",
    features: [
      "8 reels/posts a month",
      "Google reviews system",
      "Ads management (ad budget separate)",
      "Monthly 30-minute growth call",
    ],
    note: "Cancel anytime. Ad spend is paid directly to Meta or Google.",
    featured: true,
    ctaLabel: "Get My Free Check",
    ctaHref: "/contact?service=ads",
    whatsappMessage:
      "Namaste, mujhe Growth Plan (₹7,999/month) ke baare mein jaanna hai.",
  },
];

export const MONTHLY_COMPARISON: ComparisonRow[] = [
  {
    feature: "Hosting + domain management",
    detail: "Renewals, DNS and uptime handled for you.",
    care: true,
    growth: true,
  },
  {
    feature: "Security + weekly backup",
    detail: "Regular safety checks and a fresh copy every week.",
    care: true,
    growth: true,
  },
  {
    feature: "Small updates",
    detail: "Price changes, timings, photos or short text edits.",
    care: "4 / month",
    growth: "4 / month",
  },
  {
    feature: "Google Profile updates",
    detail: "Fresh photos, posts and hours on Google Maps.",
    care: "Twice a month",
    growth: "Twice a month",
  },
  {
    feature: "Monthly 1-page report",
    detail: "Plain summary of calls, visits and what we updated.",
    care: true,
    growth: true,
  },
  {
    feature: "WhatsApp support",
    detail: "Direct message support in Hindi or English.",
    care: "Within 24 hours",
    growth: "Within 24 hours",
  },
  {
    feature: "Reels / posts",
    detail: "Short reels and posts made for your shop or clinic.",
    care: false,
    growth: "8 / month",
  },
  {
    feature: "Google reviews system",
    detail: "Simple review link, counter QR and reply support.",
    care: false,
    growth: true,
  },
  {
    feature: "Ads management",
    detail: "Meta or Google local ads managed (ad budget separate).",
    care: false,
    growth: true,
  },
  {
    feature: "Monthly 30-minute growth call",
    detail: "Review what worked and plan next month.",
    care: false,
    growth: true,
  },
  {
    feature: "Cancel anytime",
    detail: "No yearly lock-in on monthly plans.",
    care: true,
    growth: true,
  },
];

export const PAYMENT_TERMS: PaymentTerm[] = [
  {
    number: "01",
    title: "50% advance, balance on launch",
    description:
      "You pay half when you approve the written quote, and the remaining half only when your website goes live.",
  },
  {
    number: "02",
    title: "UPI & bank transfer accepted",
    description:
      "Simple payments via UPI or bank transfer with a clear receipt every time. No hidden fees.",
  },
  {
    number: "03",
    title: "Cancel monthly plans anytime",
    description:
      "No long contracts on Care or Growth plans. Every Website Build also includes the first month of Care Plan free.",
  },
];

export const PRICING_FAQS: PricingFAQ[] = [
  {
    question: "How is the final website price decided?",
    answer:
      "Simple business websites start from ₹15,000. The final amount depends on how many pages, photos or extra forms you need. You get a written quote with the exact price and timeline before work begins.",
  },
  {
    question: "How long does it take to launch?",
    answer:
      "Most websites launch in 2–4 weeks once we have your business details, photos and service list.",
  },
  {
    question: "What counts as a small update in the Care Plan?",
    answer:
      "Changing a phone number, opening hours, price list, festival banner, staff photo or short paragraph. Bigger changes like adding a brand-new section are quoted upfront before we do them.",
  },
  {
    question: "Is the ad budget included in the ₹7,999 Growth Plan?",
    answer:
      "No. ₹7,999/month covers our management, 8 reels/posts, Google reviews system and monthly call. Any ad spend is paid directly by you to Meta or Google so you control the exact daily budget.",
  },
  {
    question: "Can I cancel the monthly plan or talk in Hindi?",
    answer:
      "Yes to both. Monthly plans can be cancelled anytime with no lock-in, and you can call or WhatsApp us in Hindi or English.",
  },
];
