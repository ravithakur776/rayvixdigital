/* ============================================================
   RAYVIX DIGITAL — Portfolio Live Demos & Studio Concepts
   Single source of truth for live work and local concept demos.
   ============================================================ */

export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface StudioConceptNote {
  summary: string;
  category: string;
}

export interface CaseStudyDetail {
  slug: string;
  title: string;
  client: string;
  isConcept: boolean;
  category:
    | "Web Development"
    | "Creative Direction"
    | "Brand Identity"
    | "Digital Systems"
    | "AI Automation"
    | "SEO & Marketing";
  tags: string[];
  year: string;
  duration: string;
  heroImage: string;
  metricHighlight: string;
  metrics: CaseStudyMetric[];
  tagline: string;
  overview: string;
  challenge: string;
  solution: string;
  technologies: string[];
  deliverables: string[];
  studioNote: StudioConceptNote;
}

export interface LiveProject {
  id: string;
  businessName: string;
  city: string;
  category: string;
  whatWeDid: string;
  resultLine: string;
  statusLabel: string;
  liveUrl: string;
}

export const LIVE_PROJECTS: LiveProject[] = [
  {
    id: "shree-krishna-medicos-pharmacy",
    businessName: "Shree Krishna Medicos & Pharmacy",
    city: "Mathura · Live Demo",
    category: "Website",
    whatWeDid:
      "Fast, mobile-friendly pharmacy website with medicine enquiries, store info and direct contact links.",
    resultLine: "Live working demo — open it below to test every screen yourself.",
    statusLabel: "Live Demo",
    liveUrl: "https://pharmacy-demo-lilac.vercel.app/",
  },
];

export const PORTFOLIO_DATA: CaseStudyDetail[] = [
  {
    slug: "lumina-luxury-living",
    title: "Lumina Luxury Living",
    client: "STUDIO CONCEPT — NOT A CLIENT",
    isConcept: true,
    category: "Web Development",
    tags: ["Property Listings", "Mobile-Friendly", "WhatsApp Enquiries", "Google Maps"],
    year: "2026",
    duration: "Studio Concept",
    heroImage: "/images/case-study-stage.webp",
    metricHighlight: "Property Listings • Enquiries",
    metrics: [
      { value: "Listings", label: "Clear property details & photos" },
      { value: "WhatsApp", label: "One-tap site visit enquiry" },
      { value: "Mobile-First", label: "Easy reading on phones" },
      { value: "Full Ownership", label: "Domain & site in your name" },
    ],
    tagline: "Property showcase website with clear details and direct site-visit enquiries",
    overview:
      "Lumina Luxury Living is a sample real estate website built internally to show how property listings, photos, location details and enquiry buttons can sit cleanly in one place.",
    challenge:
      "Many property websites feel slow on phones, bury phone numbers inside menus, or rely on scattered PDFs that buyers never finish reading.",
    solution:
      "This concept puts clear property details, simple photo galleries, location info and one-tap Call and WhatsApp buttons front and centre so interested buyers can reach you quickly.",
    technologies: [
      "Mobile-friendly pages",
      "Click-to-call button",
      "WhatsApp enquiry link",
      "Simple photo gallery",
      "Google Maps location",
    ],
    deliverables: [
      "Home & property overview pages",
      "Floorplan & detail sections",
      "Direct Call & WhatsApp enquiry buttons",
      "Google Maps location section",
      "Basic Google search setup",
    ],
    studioNote: {
      summary:
        "Built internally as a sample property website showing how clear photos, pricing details and WhatsApp enquiries help buyers reach you without friction.",
      category: "Website Concept",
    },
  },
  {
    slug: "aurora-health-clinic",
    title: "Aurora Integrative Health",
    client: "STUDIO CONCEPT — NOT A CLIENT",
    isConcept: true,
    category: "SEO & Marketing",
    tags: ["Clinic Website", "Google Maps", "Doctor Timings", "Appointment Requests"],
    year: "2026",
    duration: "Studio Concept",
    heroImage: "/images/case-study-bloom.webp",
    metricHighlight: "Clinic Info • Google Maps",
    metrics: [
      { value: "Treatments", label: "Clear list of services offered" },
      { value: "Timings", label: "Doctor hours & directions" },
      { value: "Google Maps", label: "Easy local map connection" },
      { value: "Booking", label: "Call or WhatsApp appointment button" },
    ],
    tagline: "Clinic website with treatment info, timings, Google Maps and easy booking",
    overview:
      "Aurora Integrative Health is a sample clinic website built internally to show how patients can quickly check treatments, doctor timings, clinic address and book an appointment from their phone.",
    challenge:
      "Patients searching nearby often find incomplete Google listings, old phone numbers or slow clinic websites where it is hard to tell what treatments are available.",
    solution:
      "This concept organizes treatments clearly, highlights doctor timings and clinic directions, and adds simple Call and WhatsApp buttons for faster appointment requests.",
    technologies: [
      "Treatment & services list",
      "Doctor profile & timings",
      "Google Maps directions",
      "WhatsApp booking button",
      "Mobile-friendly layout",
    ],
    deliverables: [
      "Clinic homepage & services pages",
      "Doctor timings & location details",
      "Google Business Profile link",
      "One-tap Call & WhatsApp booking",
      "Basic local search setup",
    ],
    studioNote: {
      summary:
        "Built internally as a sample clinic site showing how clear treatment pages, accurate timings and easy booking buttons make calling your clinic effortless.",
      category: "Clinic & Local Search Concept",
    },
  },
  {
    slug: "mathura-coaching-institute",
    title: "Mathura Coaching Institute",
    client: "STUDIO CONCEPT — NOT A CLIENT",
    isConcept: true,
    category: "Web Development",
    tags: ["Coaching Website", "Batch Timings", "Course Details", "WhatsApp Enquiries"],
    year: "2026",
    duration: "Studio Concept",
    heroImage: "/images/case-study-impact.webp",
    metricHighlight: "Courses • Batch Timings",
    metrics: [
      { value: "Courses", label: "Class-wise list & subjects" },
      { value: "Timings", label: "Batch schedule in plain view" },
      { value: "WhatsApp", label: "One-tap fee & admission enquiry" },
      { value: "Google Maps", label: "Easy directions for parents" },
    ],
    tagline: "Coaching institute website with courses, batch timings and parent enquiries",
    overview:
      "Mathura Coaching Institute is a sample website built internally for local coaching classes — showing parents and students clear course details, batch timings, teacher profiles and direct WhatsApp enquiry buttons.",
    challenge:
      "Parents looking for coaching classes in Mathura often have to message five numbers just to ask which classes are taught, what the batch timings are, and where the centre is located.",
    solution:
      "This concept lists every course and batch timing clearly on mobile, introduces faculty in plain words, embeds Google Maps directions, and adds a single WhatsApp button for fee and demo-class enquiries.",
    technologies: [
      "Class & course directory",
      "Clear batch timings table",
      "Faculty overview section",
      "Demo-class WhatsApp button",
      "Google Maps directions",
    ],
    deliverables: [
      "Homepage with courses & highlights",
      "Batch timings & subjects section",
      "Teacher introduction block",
      "Direct Call & WhatsApp admission buttons",
      "Google Maps & local search setup",
    ],
    studioNote: {
      summary:
        "Built internally as a sample coaching class website so local institute owners can see how parents check courses, timings and location before calling.",
      category: "Coaching Institute Concept",
    },
  },
  {
    slug: "agra-family-restaurant",
    title: "Agra Family Restaurant",
    client: "STUDIO CONCEPT — NOT A CLIENT",
    isConcept: true,
    category: "Brand Identity",
    tags: ["Restaurant Website", "Menu & Prices", "Table Enquiries", "Google Maps"],
    year: "2026",
    duration: "Studio Concept",
    heroImage: "/images/case-study-partner.webp",
    metricHighlight: "Menu • Table Enquiries",
    metrics: [
      { value: "Menu", label: "Clear sections & item prices" },
      { value: "Timings", label: "Opening hours & address" },
      { value: "WhatsApp", label: "Table & party booking button" },
      { value: "Directions", label: "One-tap Google Maps link" },
    ],
    tagline: "Restaurant website with clean menu, prices, hours and quick table enquiries",
    overview:
      "Agra Family Restaurant is a sample restaurant website built internally to show how diners can browse the menu with prices, check opening hours, find directions and book a table or party enquiry on WhatsApp.",
    challenge:
      "Hungry customers searching nearby often leave when a restaurant only has blurry menu photos on Instagram or no clear opening hours and address.",
    solution:
      "This concept puts a clean mobile-readable menu with categories and prices right up front, along with opening hours, parking/location info and direct Call and WhatsApp buttons for table and catering enquiries.",
    technologies: [
      "Mobile-readable menu & prices",
      "Veg / category sections",
      "Opening hours & address",
      "Table & party WhatsApp button",
      "One-tap Google Maps link",
    ],
    deliverables: [
      "Restaurant homepage & story",
      "Categorized menu with clear pricing",
      "Hours, address & Google Maps link",
      "Table & group booking WhatsApp button",
      "Basic Google Business setup",
    ],
    studioNote: {
      summary:
        "Built internally as a sample restaurant website showing how a clear menu, accurate timings and easy WhatsApp booking help local diners choose you faster.",
      category: "Restaurant Concept",
    },
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudyDetail | undefined {
  return PORTFOLIO_DATA.find((study) => study.slug === slug);
}
