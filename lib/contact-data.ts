export interface ServiceOption {
  id: string;
  label: string;
  description: string;
}

export interface BudgetTier {
  id: string;
  range: string;
  label: string;
}

export interface TimelineOption {
  id: string;
  label: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: "Engagement" | "Websites" | "Pricing & IP" | "Process";
}

export interface StudioLocation {
  city: string;
  role: string;
  address: string;
  note: string;
}

export const INQUIRY_SERVICES: ServiceOption[] = [
  {
    id: "websites",
    label: "Websites",
    description: "Fast, mobile-friendly websites with direct Call and WhatsApp links.",
  },
  {
    id: "branding",
    label: "Branding",
    description: "Clean logos, colours and graphics for online and print.",
  },
  {
    id: "google-profile-local-seo",
    label: "Google Profile & Local SEO",
    description: "Google Maps setup, updates, reviews and local search pages.",
  },
  {
    id: "reels-content",
    label: "Reels & Content",
    description: "Short videos, reels and simple posts in English, Hindi or Hinglish.",
  },
  {
    id: "ads",
    label: "Ads",
    description: "Focused Google and Instagram ads targeting customers in your city.",
  },
  {
    id: "whatsapp-automation",
    label: "WhatsApp Automation",
    description: "Instant replies, quick buttons and enquiry alerts so leads do not wait.",
  },
];

export const BUDGET_TIERS: BudgetTier[] = [
  { id: "tier-1", range: "From ₹15,000", label: "Website Build" },
  { id: "tier-2", range: "From ₹2,999/mo", label: "Care Plan" },
  { id: "tier-3", range: "From ₹7,999/mo", label: "Growth Plan" },
  { id: "tier-4", range: "Custom", label: "Larger Project" },
];

export const TIMELINE_OPTIONS: TimelineOption[] = [
  { id: "urgent", label: "Within 2 to 4 Weeks" },
  { id: "standard", label: "1 to 2 Months" },
  { id: "planned", label: "3 to 6 Months" },
  { id: "exploratory", label: "Just Checking Options" },
];

export const STUDIO_TOUCHPOINTS = {
  email: "contact.rayvix@gmail.com",
  phone: "+91 9528395833",
  phoneRaw: "+919528395833",
  whatsappUrl: "https://wa.me/919528395833",
  hours: "Monday – Friday: 9:00 AM – 7:00 PM IST",
  weekendHours: "Saturday: By Appointment",
  responseTime: "Within 24 business hours",
};

export const FREE_CHECK_WHATSAPP_MESSAGE =
  "Namaste, mujhe apne business ke liye free online presence check chahiye.";

export const FREE_CHECK_WHATSAPP_URL = `${STUDIO_TOUCHPOINTS.whatsappUrl}?text=${encodeURIComponent(
  FREE_CHECK_WHATSAPP_MESSAGE
)}`;

export const STUDIO_LOCATIONS: StudioLocation[] = [
  {
    city: "Mathura",
    role: "Home Base",
    address: "Mathura, Uttar Pradesh, India",
    note: "Based locally in Mathura — easy WhatsApp and phone support in Hindi or English.",
  },
  {
    city: "Agra & Noida",
    role: "Service Areas",
    address: "Serving clinics, coaching institutes and local businesses",
    note: "Remote reviews, preview links and quick updates across Agra and Noida.",
  },
];

export const CONTACT_FAQS: FAQItem[] = [
  {
    question: "How much does a website cost?",
    answer:
      "Websites start from ₹15,000. Care plans start from ₹2,999/month and Growth plans start from ₹7,999/month. You get a written quote upfront before any work begins.",
    category: "Pricing & IP",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Most websites go live in 2 to 4 weeks. Branding and Google Business Profile setups take 1 to 2 weeks, and WhatsApp Automation takes 3 to 7 days.",
    category: "Process",
  },
  {
    question: "Do we own our website and Google account?",
    answer:
      "Yes. Your domain, website code, Google Business Profile and ad accounts stay in your name from day one. You are never locked in.",
    category: "Pricing & IP",
  },
  {
    question: "Can we talk in Hindi?",
    answer:
      "Yes. WhatsApp chats, phone calls and preview walkthroughs are available in both Hindi and English.",
    category: "Engagement",
  },
  {
    question: "What happens after the website goes live?",
    answer:
      "You can keep updates simple through our monthly Care Plan (from ₹2,999/month), or ask us to show your team how to edit basic details.",
    category: "Websites",
  },
];
