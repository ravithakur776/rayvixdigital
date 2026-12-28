/* ============================================================
   RAYVIX DIGITAL — Services Data (Single 6-Service Taxonomy)
   Shared across Homepage, Services page, Service detail pages,
   Footer, Contact Form, and Sitemap.
   ============================================================ */

export interface WhoItIsFor {
  audience: string;
  need: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceDetail {
  slug:
    | "websites"
    | "branding"
    | "google-profile-local-seo"
    | "reels-content"
    | "ads"
    | "whatsapp-automation";
  number: string;
  title: string;
  shortLine: string;
  intro: string;
  whoItIsFor: WhoItIsFor[];
  included: string[];
  timeline: string;
  startingPrice: string;
  priceNote: string;
  whatsappMessage: string;
  faqs: ServiceFAQ[];
}

export const SERVICES_DATA: ServiceDetail[] = [
  {
    slug: "websites",
    number: "01",
    title: "Websites",
    shortLine:
      "Fast, mobile-friendly websites built to turn visitors into phone calls and WhatsApp enquiries.",
    intro:
      "Most people open your website on their phone in a few seconds. We build clean, fast websites with clear service details, trust points and one-tap call and WhatsApp buttons.",
    whoItIsFor: [
      {
        audience: "Clinics & Doctors",
        need: "Clear timings, doctor profile, treatments list and one-tap appointment booking.",
      },
      {
        audience: "Coaching Institutes",
        need: "Course pages, batch timings, fee enquiry form and direct WhatsApp callback.",
      },
      {
        audience: "Local Shops & Services",
        need: "A clean online storefront with location map, photos and quick customer contact.",
      },
    ],
    included: [
      "Mobile-first pages designed around your services and location",
      "Direct Call and WhatsApp buttons on every page",
      "Google Maps embed, timings and contact form",
      "Fast static build with clean code you fully own",
      "Basic Google search setup (titles, descriptions, sitemap)",
      "Simple walkthrough so your team knows how everything works",
    ],
    timeline: "2 to 4 weeks",
    startingPrice: "From ₹15,000",
    priceNote: "One-time build. Optional Care Plan from ₹2,999/month.",
    whatsappMessage: "Hi Ravi, I want to ask about Websites for my business.",
    faqs: [
      {
        question: "Will the website work well on cheap Android phones?",
        answer:
          "Yes. Every page is tested for mobile screens first and kept lightweight so it opens quickly on mobile data.",
      },
      {
        question: "Do I own the domain and website code?",
        answer:
          "Yes. Your domain stays in your name and all custom code is handed over to you upon completion.",
      },
    ],
  },
  {
    slug: "branding",
    number: "02",
    title: "Branding",
    shortLine:
      "Clean logos, colours and graphics that make your business look reliable online and offline.",
    intro:
      "People decide whether to trust a business in seconds. Consistent logos, colours, visiting cards and social templates make you look organized and memorable everywhere.",
    whoItIsFor: [
      {
        audience: "Clinics & Doctors",
        need: "Calm, trustworthy logo, clinic signage style and clean prescription/post headers.",
      },
      {
        audience: "Coaching Institutes",
        need: "Sharp institute identity, pamphlet designs and result-announcement templates.",
      },
      {
        audience: "Local Shops & Services",
        need: "Readable logo, WhatsApp DP, menu/price-list layouts and clean packaging cues.",
      },
    ],
    included: [
      "Primary logo plus dark and light versions for print and web",
      "Brand colour palette and easy-to-read font pairing",
      "Social media profile photo and highlight cover set",
      "Simple brand sheet so future printers and designers stay consistent",
      "Source files in PNG, SVG and PDF formats",
    ],
    timeline: "1 to 2 weeks",
    startingPrice: "Quoted upfront",
    priceNote: "Written fixed quote after a quick WhatsApp check. Care Plan from ₹2,999/month.",
    whatsappMessage: "Hi Ravi, I want to ask about Branding for my business.",
    faqs: [
      {
        question: "Can you refresh my old logo without changing it completely?",
        answer:
          "Yes. We can clean up your existing name or mark so regular customers still recognize you right away.",
      },
      {
        question: "Do I get editable files for printing boards and cards?",
        answer:
          "Yes. You receive print-ready vector files you can share with any local printer.",
      },
    ],
  },
  {
    slug: "google-profile-local-seo",
    number: "03",
    title: "Google Profile & Local SEO",
    shortLine:
      "Complete setup, photos, hours and updates so nearby customers find you first on Google Maps.",
    intro:
      "When someone searches 'clinic near me' or 'coaching in Mathura', Google Maps decides who gets the first call. We clean up your profile, categories, photos and local pages.",
    whoItIsFor: [
      {
        audience: "Clinics & Doctors",
        need: "Accurate timings, services list, real clinic photos and easy review links for patients.",
      },
      {
        audience: "Coaching Institutes",
        need: "Stronger Maps visibility around exam seasons and clear address/directions.",
      },
      {
        audience: "Local Shops & Services",
        need: "Updated phone number, products, categories and weekly updates that build local trust.",
      },
    ],
    included: [
      "Complete Google Business Profile audit and category cleanup",
      "Services, products, business hours and contact link setup",
      "Photo guidance and branded cover/post uploads",
      "Direct Google review link plus a polite review-request message template",
      "Local search basics on your website (Mathura, Agra or Noida pages)",
    ],
    timeline: "1 to 2 weeks for setup",
    startingPrice: "From ₹2,999/month",
    priceNote: "Included in our ongoing Care Plan; Growth Plan starts at ₹7,999/month.",
    whatsappMessage:
      "Hi Ravi, I want to ask about Google Profile & Local SEO for my business.",
    faqs: [
      {
        question: "Can you guarantee #1 ranking on Google Maps?",
        answer:
          "No honest team can guarantee #1. We fix every technical and profile gap properly so your business has the strongest chance to appear in local searches.",
      },
      {
        question: "Will the Google Business Profile stay in my Gmail account?",
        answer:
          "Always. You remain the primary owner and simply grant us manager access while we work.",
      },
    ],
  },
  {
    slug: "reels-content",
    number: "04",
    title: "Reels & Content",
    shortLine:
      "Simple posts and short videos that explain what you offer and help people remember your name.",
    intro:
      "You do not need dancing trends or noisy templates. Clear, honest reels and informative posts answer real customer questions and keep your page active every week.",
    whoItIsFor: [
      {
        audience: "Clinics & Doctors",
        need: "Short educational clips explaining common problems, timings and when to visit.",
      },
      {
        audience: "Coaching Institutes",
        need: "Quick tip reels, faculty intros, batch announcements and student info posts.",
      },
      {
        audience: "Local Shops & Services",
        need: "Clear product showcases, new arrivals and offer posts ready for Instagram and WhatsApp Status.",
      },
    ],
    included: [
      "Monthly topic plan written in plain English or Hindi",
      "Short reel editing with clean subtitles and matching brand colours",
      "Simple carousel and single-image graphics for Instagram and WhatsApp",
      "Clear captions with location tags for Mathura, Agra or Noida",
      "Scheduled posting checklist or direct publishing support",
    ],
    timeline: "Ongoing monthly cycle",
    startingPrice: "From ₹7,999/month",
    priceNote: "Available inside our Growth Plan. Custom monthly volume quoted upfront.",
    whatsappMessage:
      "Hi Ravi, I want to ask about Reels & Content for my business.",
    faqs: [
      {
        question: "Can posts and captions be written in Hindi or Hinglish?",
        answer:
          "Yes. We write in English, Hindi or Hinglish depending on what your local customers actually read.",
      },
      {
        question: "Do you buy followers or fake views?",
        answer:
          "Never. We only make real content aimed at genuine customers in your city.",
      },
    ],
  },
  {
    slug: "ads",
    number: "05",
    title: "Ads",
    shortLine:
      "Google and Instagram ads aimed at people in your city who are ready to call or enquire.",
    intro:
      "Boosting random posts wastes money. We set up focused local campaigns pointing to a clean call, WhatsApp or enquiry page — with full transparency on your ad spend.",
    whoItIsFor: [
      {
        audience: "Clinics & Doctors",
        need: "Targeted search and local awareness ads for specific treatments and appointments.",
      },
      {
        audience: "Coaching Institutes",
        need: "Admission-season campaigns targeting students and parents within your radius.",
      },
      {
        audience: "Local Shops & Services",
        need: "Offer and festival campaigns driving WhatsApp messages and store visits.",
      },
    ],
    included: [
      "City and radius targeting for Mathura, Agra or Noida",
      "Ad copy and clean static or short-video creatives",
      "Direct setup for Click-to-WhatsApp, Call or website enquiry ads",
      "Clear monthly summary showing spend, clicks and enquiries",
      "Your ad account stays owned directly by you",
    ],
    timeline: "1 week to set up, monthly management",
    startingPrice: "From ₹7,999/month",
    priceNote: "Management fee starts inside Growth Plan. Ad spend is paid directly by you to Google/Meta.",
    whatsappMessage: "Hi Ravi, I want to ask about Ads for my business.",
    faqs: [
      {
        question: "Is ad budget included in the monthly fee?",
        answer:
          "No. You pay Google or Meta directly from your own card or account so you see every rupee spent clearly.",
      },
      {
        question: "Can I pause ads anytime?",
        answer:
          "Yes. Campaigns run inside your own account and can be paused whenever seats or slots are full.",
      },
    ],
  },
  {
    slug: "whatsapp-automation",
    number: "06",
    title: "WhatsApp Automation",
    shortLine:
      "Instant enquiry alerts and auto-replies so you never lose a lead while busy with customers.",
    intro:
      "When someone messages late at night or while you are with a patient or class, waiting hours costs the sale. We set up simple instant replies, menus and enquiry alerts.",
    whoItIsFor: [
      {
        audience: "Clinics & Doctors",
        need: "Auto-reply with timings, address, fee info and quick appointment request prompts.",
      },
      {
        audience: "Coaching Institutes",
        need: "Instant course details, batch timings and demo-class registration replies.",
      },
      {
        audience: "Local Shops & Services",
        need: "Quick greetings, location pin, catalogue links and instant lead alerts to your phone.",
      },
    ],
    included: [
      "WhatsApp Business greeting and away-message setup",
      "Quick-reply buttons for timings, location, fees and booking",
      "Website form-to-WhatsApp routing so leads land directly in chat",
      "Simple notification flow so your team never misses a new message",
      "Clear handover guide in Hindi or English",
    ],
    timeline: "3 to 7 days",
    startingPrice: "From ₹2,999/month",
    priceNote: "Basic setup quoted upfront or included with ongoing Care/Growth plans.",
    whatsappMessage:
      "Hi Ravi, I want to ask about WhatsApp Automation for my business.",
    faqs: [
      {
        question: "Do I have to change my existing business WhatsApp number?",
        answer:
          "No. Simple setups work with your current WhatsApp Business number so customers keep messaging the same number.",
      },
      {
        question: "Will automated replies sound robotic?",
        answer:
          "No. We write short, warm messages in English or Hinglish so replies feel natural and helpful.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES_DATA.find((service) => service.slug === slug);
}
