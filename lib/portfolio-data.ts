/* ============================================================
   RAYVIX DIGITAL — Selected Work Showcase & Mini Case Studies
   Single source of truth for the six featured websites.
   ============================================================ */

export type WorkCategory =
  | "Coaching"
  | "Clinics"
  | "Gyms"
  | "Hospitality"
  | "E-commerce";

export const WORK_CATEGORIES = [
  "All",
  "Coaching",
  "Clinics",
  "Gyms",
  "Hospitality",
  "E-commerce",
] as const;

export interface CaseStudyContent {
  slug: string;
  problem: string;
  whatWeBuilt: string;
  keyFeatures: string[];
  designNotes: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  badge: "LIVE CLIENT WORK" | "STUDIO CONCEPT";
  isLiveClient: boolean;
  isFlagship?: boolean;
  category: WorkCategory;
  metaLine: string;
  description: string;
  proofChip: string;
  liveUrl: string;
  screenshot?: string;
  screenshotAlt: string;
  screenshotFit?: "cover" | "contain";
  displayHost: string;
  caseStudy?: CaseStudyContent;
}

export const WHATSAPP_CONCEPT_URL =
  "https://wa.me/919528395833?text=Namaste,+mujhe+apne+business+ke+liye+free+homepage+concept+chahiye";

export const SELECTED_WORK: ProjectItem[] = [
  {
    id: "emprise-academy",
    name: "Emprise Academy",
    badge: "LIVE CLIENT WORK",
    isLiveClient: true,
    isFlagship: true,
    category: "Coaching",
    metaLine: "Coaching · Mathura",
    description:
      "A results-led admissions website for Mathura's IIT-JEE & NEET academy.",
    proofChip: "Named student ranks + scholarship-test funnel",
    liveUrl: "https://empriseacademy.com",
    screenshot: "/images/work-emprise-academy.jpg",
    screenshotAlt: "Emprise Academy website by Rayvix Digital",
    screenshotFit: "contain",
    displayHost: "empriseacademy.com",
    caseStudy: {
      slug: "emprise-academy",
      problem:
        "Parents comparing IIT-JEE and NEET coaching institutes in Mathura need clear proof of student results, batch options and an easy way to register for a scholarship test — without digging through scattered pamphlets or WhatsApp forwards.",
      whatWeBuilt:
        "We built a results-led admissions website focused on named student ranks, clear course structure and a direct scholarship-test funnel built for fast mobile browsing.",
      keyFeatures: [
        "Named student ranks displayed prominently on the homepage",
        "Dedicated scholarship-test registration funnel",
        "Structured IIT-JEE & NEET course pages for parents and students",
        "Mobile-first layout with clear admission enquiry paths",
        "Direct contact flow for quick counselling follow-ups",
      ],
      designNotes:
        "Every section puts proof and action first — parents see real named ranks early, understand the academic tracks cleanly and move straight toward scholarship-test registration.",
    },
  },
  {
    id: "vedanta-dental",
    name: "Vedanta Dental",
    badge: "STUDIO CONCEPT",
    isLiveClient: false,
    category: "Clinics",
    metaLine: "Clinics · Mathura",
    description:
      "A scroll-driven 3D story that turns dental anxiety into booked appointments, with transparent treatment pricing.",
    proofChip: "14 treatments with price ranges + WhatsApp booking",
    liveUrl: "https://vedanta-dental-clinic.vercel.app",
    screenshot: "/images/work-vedanta-dental.jpg",
    screenshotAlt: "Vedanta Dental website by Rayvix Digital",
    displayHost: "vedanta-dental-clinic.vercel.app",
    caseStudy: {
      slug: "vedanta-dental",
      problem:
        "Many patients delay dental visits because clinics feel intimidating and treatment pricing stays unclear until after a consultation.",
      whatWeBuilt:
        "We designed a calm, scroll-driven 3D clinic concept that walks visitors through painless care step by step, lists 14 treatments with transparent price ranges, and connects straight to WhatsApp booking.",
      keyFeatures: [
        "Scroll-driven 3D visual storytelling aimed at easing dental anxiety",
        "14 treatments listed clearly with upfront price ranges",
        "Direct WhatsApp appointment booking flow",
        "Clinic details, timings and location laid out for local Mathura patients",
        "Calm, reassuring typography and clear mobile navigation",
      ],
      designNotes:
        "Instead of generic stock dental banners, the layout paces information calmly — reducing uncertainty about procedures and pricing before asking the patient to book.",
    },
  },
  {
    id: "lions-fitness",
    name: "Lion's Fitness",
    badge: "STUDIO CONCEPT",
    isLiveClient: false,
    category: "Gyms",
    metaLine: "Gyms · Mathura",
    description:
      "A high-energy membership funnel: goal tools, pricing and a free-trial pass in two taps.",
    proofChip: "Trial-pass + WhatsApp conversion flow",
    liveUrl: "https://lions-fitness-gym.vercel.app",
    screenshot: "/images/work-lions-fitness-v2.jpg",
    screenshotAlt: "Lion's Fitness website by Rayvix Digital",
    displayHost: "lions-fitness-gym.vercel.app",
  },
  {
    id: "xevoras",
    name: "XEVORAS",
    badge: "LIVE CLIENT WORK",
    isLiveClient: true,
    category: "E-commerce",
    metaLine: "E-commerce · Fashion Tech",
    description:
      "A premium fashion store with AI try-on and a 3D fitting room.",
    proofChip: "Working cart + AI try-on + 3D fitting room",
    liveUrl: "https://www.xevoras.com",
    screenshot: "/images/work-xevoras.jpg",
    screenshotAlt: "XEVORAS website by Rayvix Digital",
    displayHost: "xevoras.com",
  },
  {
    id: "lakshya-academy",
    name: "Lakshya Academy",
    badge: "LIVE CLIENT WORK",
    isLiveClient: true,
    category: "Coaching",
    metaLine: "Coaching · Mathura",
    description:
      "An admissions engine for an IIT-BHU-led academy: courses, results, scholarship test and WhatsApp enquiry in one flow.",
    proofChip: "Courses, faculty, results + WhatsApp enquiry",
    liveUrl: "https://www.lakshyaiit.com",
    screenshot: "/images/work-lakshya-academy-v2.jpg",
    screenshotAlt: "Lakshya Academy website by Rayvix Digital",
    displayHost: "lakshyaiit.com",
  },
  {
    id: "amar-resort",
    name: "Amar Resort",
    badge: "STUDIO CONCEPT",
    isLiveClient: false,
    category: "Hospitality",
    metaLine: "Hospitality & Weddings · Mathura",
    description:
      "A luxury stay-and-weddings website built to sell banquet enquiries, not just rooms.",
    proofChip: "Rooms + wedding & banquet enquiry journey",
    liveUrl: "https://amarresortmathura.vercel.app",
    screenshot: "/images/work-amar-resort-v2.jpg",
    screenshotAlt: "Amar Resort website by Rayvix Digital",
    displayHost: "amarresortmathura.vercel.app",
  },
];

export const CASE_STUDY_PROJECTS = SELECTED_WORK.filter(
  (item): item is ProjectItem & { caseStudy: CaseStudyContent } =>
    Boolean(item.caseStudy)
);

export function getCaseStudyBySlug(slug: string) {
  return CASE_STUDY_PROJECTS.find((p) => p.caseStudy.slug === slug);
}
