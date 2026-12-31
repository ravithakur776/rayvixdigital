/* ============================================================
   RAYVIX DIGITAL — Local SEO Landing Pages Data
   Five genuinely distinct service+city pages (Mathura first).
   Zero fake reviews, ratings, addresses, or ranking guarantees.
   ============================================================ */

export interface LocalAudienceItem {
  type: string;
  detail: string;
}

export interface LocalFaqItem {
  question: string;
  answer: string;
}

export interface LocalLinkItem {
  label: string;
  meta: string;
  href: string;
  external?: boolean;
}

export interface LocalLandingData {
  slug:
    | "website-design-mathura"
    | "digital-marketing-mathura"
    | "google-business-profile-mathura"
    | "website-design-vrindavan"
    | "website-design-agra";
  serviceName: string;
  city: string;
  metaTitle: string; // Combined with root template "%s | Rayvix Digital"
  metaDescription: string;
  eyebrow: string;
  h1Before: string;
  h1Accent: string;
  h1After: string;
  intro: string;
  localContextHeading: string;
  localContextParagraphs: string[];
  whoItHelps: LocalAudienceItem[];
  included: string[];
  startingPrice: string;
  priceSub: string;
  timeline: string;
  process: { step: string; title: string; text: string }[];
  faqs: LocalFaqItem[];
  whatsappMessage: string;
  relatedWork: LocalLinkItem[];
  relatedArticles: LocalLinkItem[];
  relatedLocalLinks: { label: string; href: string }[];
}

export const LOCAL_PAGES: LocalLandingData[] = [
  {
    slug: "website-design-mathura",
    serviceName: "Website Design",
    city: "Mathura",
    metaTitle: "Website Design in Mathura",
    metaDescription:
      "Mobile-first website design in Mathura for clinics, coaching institutes and shops. Starting from ₹15,000. Direct founder work — free check on WhatsApp.",
    eyebrow: "Website Design · Mathura",
    h1Before: "Website design in ",
    h1Accent: "Mathura",
    h1After: " built to bring phone calls.",
    intro:
      "I design fast, mobile-first websites for businesses across Mathura — from coaching institutes and dental clinics to medical stores, hotels and family shops. Work directly with founder Ravi Thakur from first draft to launch, with clear pricing in writing.",
    localContextHeading: "Why Mathura businesses need more than an Instagram page",
    localContextParagraphs: [
      "Whether a parent is searching for IIT-JEE coaching near Bhuteshwar, a patient needs a dentist around Krishna Nagar, or a traveller checks a guest house close to Mathura Junction, their first decision happens on a mobile screen in under 15 seconds.",
      "A slow or outdated website loses that call to the next result. Every site I build loads quickly on everyday Android phones and mobile data, puts your timings, services and address front and centre, and connects WhatsApp and phone call buttons in one tap.",
    ],
    whoItHelps: [
      {
        type: "Coaching Institutes",
        detail: "Course pages, batch timings, real student rank displays, scholarship test forms and direct parent WhatsApp enquiry.",
      },
      {
        type: "Clinics & Dentists",
        detail: "Doctor profiles, treatment lists, honest fee guidance, clinic timings, directions map and instant appointment messaging.",
      },
      {
        type: "Pharmacies & Labs",
        detail: "Medicine enquiry desk, home-delivery info, WhatsApp prescription upload flow and clear store opening hours.",
      },
      {
        type: "Hotels & Banquet Halls",
        detail: "Room galleries, wedding & banquet enquiry journey, location details and direct booking calls without high portal commissions.",
      },
      {
        type: "Local Shops & Showrooms",
        detail: "Clean product showcases, festive offer updates, Google Maps integration and one-tap call buttons for local shoppers.",
      },
    ],
    included: [
      "Custom mobile-first pages tailored to your Mathura business",
      "Direct Call and WhatsApp enquiry buttons on every screen",
      "Google Maps embed, opening hours and clean contact page",
      "Local search basics: page titles, descriptions, sitemap and LocalBusiness schema",
      "Lightweight build tested on mobile networks",
      "First month of Care Plan included free after launch",
      "Full ownership — domain and website code remain in your name",
    ],
    startingPrice: "From ₹15,000",
    priceSub: "One-time build (2–4 weeks). Optional Care Plan ₹2,999/month, Growth Plan ₹7,999/month.",
    timeline: "2 to 4 weeks",
    process: [
      { step: "01", title: "Free Check", text: "Send your business name or Google Maps link on WhatsApp. I review what customers see today and reply plainly." },
      { step: "02", title: "Written Plan", text: "We agree on pages, photos, timeline and fixed price in writing before any advance is paid." },
      { step: "03", title: "Mobile-First Build", text: "I build your website, share preview links over WhatsApp and refine details with you in Hindi or English." },
      { step: "04", title: "Launch & Handover", text: "We connect your domain, Google Maps, WhatsApp and search sitemap — ready for real customer enquiries." },
    ],
    faqs: [
      {
        question: "How much does a website cost in Mathura?",
        answer: "Local business websites start from ₹15,000 as a one-time build. The final written quote depends on how many pages and features you need. Optional monthly Care Plans start at ₹2,999/month.",
      },
      {
        question: "How long does it take to launch a website?",
        answer: "Most Mathura business websites launch in 2 to 4 weeks once your logo, photos, services list and phone details are ready.",
      },
      {
        question: "Will you support us in Hindi as well as English?",
        answer: "Yes. Calls, WhatsApp updates and walkthroughs are comfortable in both Hindi and English.",
      },
      {
        question: "Can I update fees, timings or notices later?",
        answer: "Yes. Either message changes on WhatsApp under a Care Plan (₹2,999/month) or request a simple walkthrough so your staff can handle small edits.",
      },
      {
        question: "Do I own my domain and website?",
        answer: "Yes. Your domain stays registered in your name and your custom website stays fully owned by you.",
      },
    ],
    whatsappMessage: "Namaste Ravi, mujhe Mathura mein apne business ke liye website banwani hai.",
    relatedWork: [
      { label: "Emprise Academy", meta: "Live Client Work · Coaching · Mathura", href: "/portfolio/emprise-academy" },
      { label: "Lakshya Academy", meta: "Live Client Work · Coaching · Mathura", href: "https://www.lakshyaiit.com", external: true },
      { label: "Vedanta Dental", meta: "Studio Concept · Clinics · Mathura", href: "/portfolio/vedanta-dental" },
    ],
    relatedArticles: [
      { label: "How much does a website cost in Mathura?", meta: "Guide · Websites & Pricing", href: "/insights/website-cost-in-mathura" },
      { label: "How to add your shop to Google Maps (5 steps)", meta: "Guide · Google Maps", href: "/insights/how-to-add-shop-to-google-maps" },
    ],
    relatedLocalLinks: [
      { label: "Digital Marketing in Mathura", href: "/digital-marketing-mathura" },
      { label: "Google Profile in Mathura", href: "/google-business-profile-mathura" },
      { label: "Website Design in Vrindavan", href: "/website-design-vrindavan" },
      { label: "Website Design in Agra", href: "/website-design-agra" },
    ],
  },
  {
    slug: "digital-marketing-mathura",
    serviceName: "Digital Marketing",
    city: "Mathura",
    metaTitle: "Digital Marketing in Mathura",
    metaDescription:
      "Practical digital marketing in Mathura — reels, local ads, Google Profile updates and WhatsApp enquiry flows. Growth Plan ₹7,999/month. Honest work, no fake followers.",
    eyebrow: "Digital Marketing · Mathura",
    h1Before: "Digital marketing in ",
    h1Accent: "Mathura",
    h1After: " focused on real enquiries.",
    intro:
      "Most local businesses do not need random festival graphics or fake followers. I help Mathura clinics, coaching centres, hotels and shops run clean reels, local Meta & Google ads, Google profile updates and direct WhatsApp follow-ups — tracked plainly every month.",
    localContextHeading: "Reaching real buyers in Mathura without wasting ad budget",
    localContextParagraphs: [
      "Running ads to all of Uttar Pradesh drains money fast. Good local marketing stays focused on the right radius around your Mathura locality — whether that is parents preparing for board exams, patients within 5 km of your clinic, or families booking wedding halls during peak season.",
      "Under the Growth Plan (₹7,999/month), I combine content, Google Profile activity and enquiry-focused ad setup with a simple monthly 30-minute call. Ad spend goes directly to Google or Meta from your own account — never bundled behind confusing agency markups.",
    ],
    whoItHelps: [
      {
        type: "Coaching Institutes",
        detail: "Admission-season campaigns around scholarship tests, batch openings and short informative reels parents actually watch.",
      },
      {
        type: "Clinics & Healthcare",
        detail: "Calm educational posts, local visibility updates and simple WhatsApp appointment funnels without misleading medical claims.",
      },
      {
        type: "Pharmacies & Wellness",
        detail: "Local awareness posts for store hours, genuine health tips and convenient home-delivery reminders over WhatsApp.",
      },
      {
        type: "Hotels & Banquet Venues",
        detail: "Wedding-season Meta ads and reels highlighting spaces clearly so serious families enquire on WhatsApp directly.",
      },
      {
        type: "Local Retail & Gyms",
        detail: "Trial-pass campaigns, seasonal offers and clean local content that drives footfall instead of vanity likes.",
      },
    ],
    included: [
      "Everything in the Care Plan (hosting, security, weekly backups, 4 site updates)",
      "8 short reels or social posts every month designed for local audiences",
      "Simple Google review request workflow using your direct review link",
      "Meta & Google local ads setup and management (your ad budget stays separate)",
      "Monthly 1-page summary showing enquiries and clear next steps",
      "Monthly 30-minute growth call in Hindi or English",
    ],
    startingPrice: "₹7,999/month",
    priceSub: "Growth Plan — cancel anytime. Meta/Google ad spend paid directly by you.",
    timeline: "Ongoing monthly cycle (first setup in 7–10 days)",
    process: [
      { step: "01", title: "Presence Audit", text: "We inspect your website, Google Maps profile, Instagram page and WhatsApp response flow." },
      { step: "02", title: "Monthly Plan", text: "We pick 1–2 clear offers for the month — no unfocused posting just to fill a calendar." },
      { step: "03", title: "Content & Ads", text: "I prepare reels, posts and local radius ads aimed at getting WhatsApp messages or phone calls." },
      { step: "04", title: "Plain Review", text: "At month-end we review what actually brought enquiries and adjust next month honestly." },
    ],
    faqs: [
      {
        question: "Do you guarantee #1 rankings or a fixed number of leads?",
        answer: "No. Anyone promising guaranteed Google rankings or fixed sales is being dishonest. I focus on clean setup, useful local content and well-targeted campaigns that improve your chances of real calls.",
      },
      {
        question: "Is ad budget included in ₹7,999/month?",
        answer: "No. ₹7,999/month covers management, content and monthly reporting. Your Google or Meta ad budget is paid directly from your own account so you have full transparency.",
      },
      {
        question: "Can I pause or cancel the monthly plan?",
        answer: "Yes. Monthly Care and Growth plans have no long lock-in — you can cancel anytime before the next billing cycle.",
      },
      {
        question: "Do you buy followers or fake reviews?",
        answer: "Never. All followers, posts and review requests stay genuine and follow Google and Meta guidelines.",
      },
    ],
    whatsappMessage: "Namaste Ravi, mujhe Mathura mein digital marketing aur Growth Plan (₹7,999/month) ke baare mein baat karni hai.",
    relatedWork: [
      { label: "Lion's Fitness", meta: "Studio Concept · Gyms · Mathura", href: "https://lions-fitness-gym.vercel.app", external: true },
      { label: "Amar Resort", meta: "Studio Concept · Hospitality · Mathura", href: "https://amarresortmathura.vercel.app", external: true },
      { label: "Emprise Academy", meta: "Live Client Work · Coaching · Mathura", href: "/portfolio/emprise-academy" },
    ],
    relatedArticles: [
      { label: "Why your competitor gets more calls than you", meta: "Guide · Google Maps", href: "/insights/why-competitor-shows-first-on-google" },
      { label: "WhatsApp catalogue: take orders without replying all day", meta: "Guide · WhatsApp", href: "/insights/whatsapp-catalogue-guide" },
    ],
    relatedLocalLinks: [
      { label: "Website Design in Mathura", href: "/website-design-mathura" },
      { label: "Google Profile in Mathura", href: "/google-business-profile-mathura" },
      { label: "Website Design in Vrindavan", href: "/website-design-vrindavan" },
      { label: "Website Design in Agra", href: "/website-design-agra" },
    ],
  },
  {
    slug: "google-business-profile-mathura",
    serviceName: "Google Business Profile",
    city: "Mathura",
    metaTitle: "Google Profile in Mathura",
    metaDescription:
      "Google Business Profile setup & local SEO in Mathura — categories, photos, timings and honest review flow. Care Plan from ₹2,999/month. Free check on WhatsApp.",
    eyebrow: "Google Business Profile · Mathura",
    h1Before: "Google Business Profile in ",
    h1Accent: "Mathura",
    h1After: " done properly.",
    intro:
      "When someone searches 'clinic near me' or 'coaching in Mathura', Google Maps often decides who gets the call before anyone opens a website. I clean up your categories, photos, opening hours, services list and genuine review link so local customers can trust and contact you quickly.",
    localContextHeading: "Simple Google Maps basics most Mathura shops miss",
    localContextParagraphs: [
      "Many local listings suffer from small, fixable mistakes: wrong primary category, outdated phone numbers, blurry dark photos, missing service areas (like Mathura, Vrindavan or nearby colonies), or no easy way for happy customers to leave an honest review.",
      "I never stuff spam keywords into your shop name or buy fake reviews — both can suspend a listing. Instead, I build a clean, compliant profile under your own Gmail account and keep it updated regularly.",
    ],
    whoItHelps: [
      {
        type: "Clinics & Dentists",
        detail: "Accurate consultation hours, specialties list, clear reception photos and easy call/directions buttons for patients.",
      },
      {
        type: "Coaching Institutes",
        detail: "Batch schedules, exam categories, campus photos and genuine parent/student review collection guidance.",
      },
      {
        type: "Pharmacies & Diagnostics",
        detail: "Correct emergency/open timings, clear signboard photos and direct calling for medicine enquiries.",
      },
      {
        type: "Hotels & Guesthouses",
        detail: "Room & banquet photos, amenity checkboxes, clean descriptions and direct WhatsApp/website booking links.",
      },
      {
        type: "Shops & Service Providers",
        detail: "Updated offers, festive holiday hours, honest product photos and direct service-area coverage across Mathura.",
      },
    ],
    included: [
      "Complete audit of your existing listing (or clean setup guidance for a new one)",
      "Accurate primary & secondary business categories",
      "Services list, timings, holiday hours and direct phone/WhatsApp links",
      "Photo checklist and clean visual uploads of your real space",
      "Direct short review link you can share with happy customers on WhatsApp",
      "Twice-monthly profile updates under the Care Plan (₹2,999/month)",
    ],
    startingPrice: "From ₹2,999/month",
    priceSub: "Included inside the Care Plan (alongside website hosting, backups & 4 updates/month). One-time setup quote available too.",
    timeline: "1 to 2 weeks for initial cleanup",
    process: [
      { step: "01", title: "Free Maps Check", text: "Share your Google Maps link on WhatsApp. I reply with 3 honest fixes you can spot right away." },
      { step: "02", title: "Ownership Check", text: "We ensure your profile sits strictly inside a Gmail account you personally own and control." },
      { step: "03", title: "Clean Optimization", text: "Categories, services, timings, descriptions, links and photos updated cleanly without spam tactics." },
      { step: "04", title: "Steady Upkeep", text: "Twice-monthly updates and an honest customer review link keep your profile active over time." },
    ],
    faqs: [
      {
        question: "Will you guarantee the #1 spot on Google Maps in Mathura?",
        answer: "No. Google Maps rankings depend on proximity, relevance, reviews and competition — nobody can honestly guarantee #1. Clean setup and genuine activity give your business its strongest fair chance.",
      },
      {
        question: "Do I keep ownership of my Google Business Profile?",
        answer: "Always. You remain the Primary Owner on your own Gmail account. I only request temporary Manager access if you want me to handle updates.",
      },
      {
        question: "Can you get us 5-star reviews quickly?",
        answer: "I never buy or fake reviews. I set up your official Google review link and a polite WhatsApp message you can send to real customers after a good visit.",
      },
      {
        question: "What if my listing is not verified yet?",
        answer: "I walk you through Google's real verification steps (usually video or postcard verification) so your listing goes live safely without suspension risk.",
      },
    ],
    whatsappMessage: "Namaste Ravi, mujhe Mathura mein apne Google Business Profile ka free check chahiye.",
    relatedWork: [
      { label: "Vedanta Dental", meta: "Studio Concept · Clinics · Mathura", href: "/portfolio/vedanta-dental" },
      { label: "Emprise Academy", meta: "Live Client Work · Coaching · Mathura", href: "/portfolio/emprise-academy" },
    ],
    relatedArticles: [
      { label: "How to add your shop to Google Maps (5 steps)", meta: "Guide · Google Maps", href: "/insights/how-to-add-shop-to-google-maps" },
      { label: "How to get more Google reviews for your shop", meta: "Guide · Google Maps", href: "/insights/how-to-get-more-google-reviews" },
    ],
    relatedLocalLinks: [
      { label: "Website Design in Mathura", href: "/website-design-mathura" },
      { label: "Digital Marketing in Mathura", href: "/digital-marketing-mathura" },
      { label: "Website Design in Vrindavan", href: "/website-design-vrindavan" },
      { label: "Website Design in Agra", href: "/website-design-agra" },
    ],
  },
  {
    slug: "website-design-vrindavan",
    serviceName: "Website Design",
    city: "Vrindavan",
    metaTitle: "Website Design in Vrindavan",
    metaDescription:
      "Clean, mobile-first websites in Vrindavan for hotels, guest houses, cafes, clinics and shops. Starting from ₹15,000. Direct calls & WhatsApp bookings.",
    eyebrow: "Website Design · Vrindavan",
    h1Before: "Website design in ",
    h1Accent: "Vrindavan",
    h1After: " made for direct bookings.",
    intro:
      "Visitors travelling to Vrindavan search on their phones days before arriving — checking photos, distances to temples, parking, room prices and WhatsApp contact. I build calm, fast websites for Vrindavan stays, eateries, clinics and local shops so guests reach you directly instead of relying only on third-party apps.",
    localContextHeading: "Built for Vrindavan's year-round visitor and local economy",
    localContextParagraphs: [
      "Vrindavan attracts families and devotees from across India and abroad, especially around Holi, Janmashtami, Kartik and busy weekends. Many travellers want a trustworthy direct phone or WhatsApp number before confirming rooms, satvik meals, prasad orders or cab services.",
      "Based just down the road in Mathura, I work directly with Vrindavan owners to design simple English-first (with Hindi-friendly WhatsApp support) websites that look calm, honest and easy to navigate on mobile data.",
    ],
    whoItHelps: [
      {
        type: "Hotels & Guest Houses",
        detail: "Clear room photos, check-in timings, parking & landmark distances, and direct WhatsApp room enquiry to reduce booking-app dependency.",
      },
      {
        type: "Clinics & Pharmacies",
        detail: "Easy-to-read timings, emergency contact buttons and clear directions for both local residents and visiting families.",
      },
      {
        type: "Cafes, Sweets & Prasad Shops",
        detail: "Menu highlights, festive box enquiries, location map and quick WhatsApp ordering for takeaway or local delivery.",
      },
      {
        type: "Coaching & Schools",
        detail: "Clean information pages for Vrindavan parents seeking timings, facilities, contact details and direct admissions calls.",
      },
      {
        type: "Boutiques & Local Stores",
        detail: "Showcase authentic crafts, poshak, books or gifting items cleanly with a WhatsApp catalogue link.",
      },
    ],
    included: [
      "Mobile-first website built for fast loading on travelling visitors' phones",
      "Direct Call, WhatsApp booking and Google Maps directions buttons",
      "Clear room/menu/service sections with honest descriptions",
      "Basic Google search setup (titles, sitemap, LocalBusiness schema)",
      "Hindi & English founder communication over WhatsApp or phone",
      "First month of Care Plan included free after website launch",
    ],
    startingPrice: "From ₹15,000",
    priceSub: "One-time build (2–4 weeks). Optional Care Plan ₹2,999/month for updates & hosting.",
    timeline: "2 to 4 weeks",
    process: [
      { step: "01", title: "Free Check", text: "Send your business name or Maps link on WhatsApp. I review how visitors currently find you." },
      { step: "02", title: "Scope & Quote", text: "Written page list, timeline and fixed starting quote before work starts." },
      { step: "03", title: "Build & Preview", text: "Clean mobile-first design with real photos, preview links and quick feedback rounds." },
      { step: "04", title: "Launch Live", text: "Connected to your domain, Google Maps and WhatsApp — fully owned by you." },
    ],
    faqs: [
      {
        question: "Are you close enough to work with Vrindavan businesses directly?",
        answer: "Yes. Rayvix Digital is based in Mathura — right next to Vrindavan. Everything works smoothly over WhatsApp and calls, and we can meet locally when helpful.",
      },
      {
        question: "How much does a guest house or shop website cost in Vrindavan?",
        answer: "Websites start from ₹15,000 one-time. Larger hospitality sites with multiple room categories or event pages receive a clear written quote before starting.",
      },
      {
        question: "Can travellers message us directly on WhatsApp from the website?",
        answer: "Yes. Every page includes clear one-tap Call and WhatsApp buttons with a prefilled enquiry message.",
      },
      {
        question: "Will our website work cleanly on slow festival-weekend mobile data?",
        answer: "Yes. Images are compressed to WebP/AVIF and pages stay lightweight specifically for everyday Android phones and variable mobile networks.",
      },
    ],
    whatsappMessage: "Namaste Ravi, mujhe Vrindavan mein apne business ke liye website banwani hai.",
    relatedWork: [
      { label: "Amar Resort", meta: "Studio Concept · Hospitality & Weddings", href: "https://amarresortmathura.vercel.app", external: true },
      { label: "XEVORAS", meta: "Live Client Work · E-commerce", href: "https://www.xevoras.com", external: true },
    ],
    relatedArticles: [
      { label: "WhatsApp catalogue: take orders without replying all day", meta: "Guide · WhatsApp", href: "/insights/whatsapp-catalogue-guide" },
      { label: "How to get more Google reviews for your shop", meta: "Guide · Google Maps", href: "/insights/how-to-get-more-google-reviews" },
    ],
    relatedLocalLinks: [
      { label: "Website Design in Mathura", href: "/website-design-mathura" },
      { label: "Google Profile in Mathura", href: "/google-business-profile-mathura" },
      { label: "Digital Marketing in Mathura", href: "/digital-marketing-mathura" },
      { label: "Website Design in Agra", href: "/website-design-agra" },
    ],
  },
  {
    slug: "website-design-agra",
    serviceName: "Website Design",
    city: "Agra",
    metaTitle: "Website Design in Agra",
    metaDescription:
      "Modern website design in Agra for clinics, coaching institutes, hotels, showrooms and restaurants. Starting from ₹15,000. Direct founder delivery, 2–4 weeks.",
    eyebrow: "Website Design · Agra",
    h1Before: "Website design in ",
    h1Accent: "Agra",
    h1After: " that earns trust first.",
    intro:
      "In a competitive city like Agra, customers compare two or three websites before making a single call. I design sharp, mobile-first websites for Agra clinics, coaching centres, hotels, footwear/marble showrooms and local businesses — delivered directly by founder Ravi Thakur with transparent written pricing.",
    localContextHeading: "Standing out across Agra's clinics, hospitality and retail corridor",
    localContextParagraphs: [
      "Whether someone compares dental clinics around Sanjay Place, checks hotels near Fatehabad Road and Tajganj, or researches coaching institutes and showrooms across Dayalbagh and Kamla Nagar, presentation strongly influences who gets the first enquiry.",
      "Rather than handing your project off to junior interns inside a large agency, you work directly with me over WhatsApp, calls and live preview links — from structure and mobile speed through launch and optional monthly care.",
    ],
    whoItHelps: [
      {
        type: "Hotels & Restaurants",
        detail: "Fast photo galleries, banquet & event enquiry flows, dining menus and direct booking/WhatsApp buttons.",
      },
      {
        type: "Clinics & Dental Centres",
        detail: "Clean treatment pricing guides, doctor credentials, timings and low-friction WhatsApp appointment booking.",
      },
      {
        type: "Coaching Institutes",
        detail: "Structured course pages, batch timings, student results displays and direct admission enquiry forms.",
      },
      {
        type: "Showrooms & Exporters",
        detail: "Crisp product catalogs, marble/leather/retail showcase layouts and clear buyer enquiry pathways.",
      },
      {
        type: "Pharmacies & Local Retail",
        detail: "Trustworthy digital storefronts with timings, location map, delivery info and one-tap ordering.",
      },
    ],
    included: [
      "Custom responsive website built mobile-first for modern phones and laptops",
      "Direct Call, WhatsApp and quick enquiry form flows",
      "Sharp AVIF/WebP image optimization for fast visual loading",
      "On-page local SEO foundations: unique titles, meta tags, sitemap & schema",
      "Direct founder collaboration — no account managers or hand-offs",
      "Full ownership of your domain, code and content",
    ],
    startingPrice: "From ₹15,000",
    priceSub: "One-time build (2–4 weeks). Optional Care Plan ₹2,999/month, Growth Plan ₹7,999/month.",
    timeline: "2 to 4 weeks",
    process: [
      { step: "01", title: "Free Online Check", text: "Message your Agra business name on WhatsApp to get a plain 3-point check before spending anything." },
      { step: "02", title: "Clear Written Plan", text: "Fixed scope, page count, timeline and quote in writing before we start." },
      { step: "03", title: "Design & Build", text: "I build the site with fast mobile layouts and share preview links for quick feedback." },
      { step: "04", title: "Launch & Support", text: "Live on your domain with search sitemap, WhatsApp integration and first month of Care free." },
    ],
    faqs: [
      {
        question: "How do you work with businesses in Agra from Mathura?",
        answer: "Agra is under an hour away, and 95% of website feedback happens smoothly over WhatsApp voice notes, video previews and short calls — fast, documented and convenient for busy owners.",
      },
      {
        question: "What is the starting price for a website in Agra?",
        answer: "Website builds start from ₹15,000 one-time. Payment terms are straightforward: 50% advance, balance on launch via UPI or bank transfer.",
      },
      {
        question: "Do you redesign outdated existing websites?",
        answer: "Yes. If your current Agra site feels slow, broken on mobile or outdated, I can rebuild it cleanly while keeping your existing domain and key search URLs safe.",
      },
      {
        question: "Can we also get ongoing reels, Google Profile updates or ads?",
        answer: "Yes. After launch, you can optionally add the Care Plan (₹2,999/month) or Growth Plan (₹7,999/month) with no lock-in.",
      },
    ],
    whatsappMessage: "Namaste Ravi, mujhe Agra mein apne business ke liye website banwani hai.",
    relatedWork: [
      { label: "Vedanta Dental", meta: "Studio Concept · Clinics · Mathura", href: "/portfolio/vedanta-dental" },
      { label: "Amar Resort", meta: "Studio Concept · Hospitality", href: "https://amarresortmathura.vercel.app", external: true },
      { label: "XEVORAS", meta: "Live Client Work · E-commerce", href: "https://www.xevoras.com", external: true },
    ],
    relatedArticles: [
      { label: "Why your competitor gets more calls than you", meta: "Guide · Google Maps", href: "/insights/why-competitor-shows-first-on-google" },
      { label: "How much does a website cost in Mathura?", meta: "Guide · Websites & Pricing", href: "/insights/website-cost-in-mathura" },
    ],
    relatedLocalLinks: [
      { label: "Website Design in Mathura", href: "/website-design-mathura" },
      { label: "Digital Marketing in Mathura", href: "/digital-marketing-mathura" },
      { label: "Google Profile in Mathura", href: "/google-business-profile-mathura" },
      { label: "Website Design in Vrindavan", href: "/website-design-vrindavan" },
    ],
  },
];

export function getLocalPageBySlug(slug: LocalLandingData["slug"]): LocalLandingData {
  const found = LOCAL_PAGES.find((p) => p.slug === slug);
  if (!found) {
    throw new Error(`Missing local page data for slug: ${slug}`);
  }
  return found;
}
