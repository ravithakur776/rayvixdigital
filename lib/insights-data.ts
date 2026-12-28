export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  pullQuote?: string;
  codeSnippet?: {
    language: string;
    code: string;
    caption: string;
  };
}

export interface InsightArticle {
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: "Google Maps" | "Websites & Pricing" | "WhatsApp";
  readTime: string;
  publishedDate: string;
  author: {
    name: string;
    role: string;
    avatarInitials: string;
  };
  keyTakeaways: string[];
  sections: ArticleSection[];
  tags: string[];
}

export const INSIGHT_CATEGORIES = [
  "All Guides",
  "Google Maps",
  "Websites & Pricing",
  "WhatsApp",
] as const;

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: "how-to-add-shop-to-google-maps",
    title: "How to add your shop to Google Maps (5 steps)",
    subtitle:
      "A simple checklist so nearby customers can find your address, timings and phone number in seconds.",
    excerpt:
      "When someone searches for a shop, clinic or coaching class nearby, Google Maps shows up before almost everything else. Here is how to add your listing properly in 5 straightforward steps.",
    category: "Google Maps",
    readTime: "4 min read",
    publishedDate: "December 28, 2026",
    author: {
      name: "Ravi Thakur",
      role: "Founder & Creative Director",
      avatarInitials: "RT",
    },
    tags: ["Google Maps", "Local Business", "Mathura", "Google Profile"],
    keyTakeaways: [
      "Always create your Google Business Profile using a Gmail account you personally own and control.",
      "Use your real signboard name — avoid stuffing extra keywords into the name field.",
      "Add real daytime photos of your front board, inside space and key products or services.",
      "Verify your listing carefully and keep your opening hours accurate on holidays too.",
    ],
    sections: [
      {
        heading: "1. Go to Google Business Profile using your own Gmail",
        paragraphs: [
          "Search for 'Google Business Profile' on your phone or laptop and tap 'Manage now'. Always sign in with a Gmail account that you own — not a staff member's or freelancer's email.",
          "Click 'Add your business to Google' and enter the exact name printed on your shop board.",
        ],
      },
      {
        heading: "2. Pick the right main category",
        paragraphs: [
          "Choose the category that best describes what you do first — for example 'Dental clinic', 'Coaching center', 'Pharmacy' or 'Clothing store'.",
          "Google uses this category to decide which searches should show your shop.",
        ],
      },
      {
        heading: "3. Add your exact address, pin and phone number",
        paragraphs: [
          "Type your complete street address, landmark and pincode, then zoom in on the map and drag the pin right onto your entrance.",
          "Add your working phone number so customers can tap once to call you directly from Maps.",
        ],
      },
      {
        heading: "4. Complete Google's verification",
        paragraphs: [
          "Most new listings in India ask for a short video verification showing your signboard, street surroundings and proof that you manage the place.",
          "Keep your shop open during the video, record clearly in daylight and do not pause halfway.",
        ],
      },
      {
        heading: "5. Upload real photos and set accurate hours",
        paragraphs: [
          "Add at least 5 to 8 clear photos: your front signboard, interior, team at work and products or services. Real phone photos work much better than stock graphics.",
          "Double-check your opening and closing hours so customers do not arrive to a locked shutter.",
        ],
        pullQuote:
          "A complete Google Maps profile with clear photos and accurate hours brings more calls than a half-finished listing.",
      },
    ],
  },
  {
    slug: "how-to-get-more-google-reviews",
    title: "How to get more Google reviews for your shop",
    subtitle:
      "Honest ways to collect real feedback from happy customers without begging or buying fake reviews.",
    excerpt:
      "Most people read reviews before calling a new clinic, coaching class or local store. Here is how to make it effortless for happy customers to leave a genuine review.",
    category: "Google Maps",
    readTime: "4 min read",
    publishedDate: "December 28, 2026",
    author: {
      name: "Ravi Thakur",
      role: "Founder & Creative Director",
      avatarInitials: "RT",
    },
    tags: ["Google Reviews", "Google Maps", "Customer Trust", "Local SEO"],
    keyTakeaways: [
      "Never buy fake reviews or trade discounts for 5-star ratings — Google can remove them or suspend your listing.",
      "Share a direct one-tap review link right after a good experience, while the customer remembers you.",
      "Reply politely to every review — both positive and negative — in plain, calm words.",
    ],
    sections: [
      {
        heading: "1. Save your direct review link",
        paragraphs: [
          "Open your Google Business Profile, tap 'Ask for reviews' and copy the short link Google gives you.",
          "Turn that same link into a clean QR code and place it on your counter, reception desk or bill receipt.",
        ],
      },
      {
        heading: "2. Ask at the right moment",
        paragraphs: [
          "The best time to ask is right after a customer says 'thank you' or finishes a smooth visit — not a week later.",
          "Send a short WhatsApp message: 'Thank you for visiting today. If you had a good experience, a quick review on Google really helps our shop.'",
        ],
      },
      {
        heading: "3. Make it easy with a QR stand",
        paragraphs: [
          "Customers rarely search your name manually just to leave feedback. Scanning a counter QR code takes 10 seconds.",
          "Keep it clean and clear — one short line like 'Happy with our service? Scan to review us on Google.'",
        ],
      },
      {
        heading: "4. Reply to every review calmly",
        paragraphs: [
          "A short thank-you reply shows future visitors that the owner actually cares and stays active.",
          "If someone leaves a complaint, stay polite, apologize for their inconvenience and invite them to call you so you can solve it.",
        ],
      },
    ],
  },
  {
    slug: "website-cost-in-mathura",
    title: "How much does a website cost in Mathura?",
    subtitle:
      "Honest price ranges, what affects the final cost, and what to watch out for before paying anyone.",
    excerpt:
      "If you ask five developers in Mathura for a website quote, you might hear ₹3,000 from one and ₹50,000 from another. Here is what you actually pay for and how to compare quotes fairly.",
    category: "Websites & Pricing",
    readTime: "5 min read",
    publishedDate: "December 28, 2026",
    author: {
      name: "Ravi Thakur",
      role: "Founder & Creative Director",
      avatarInitials: "RT",
    },
    tags: ["Website Cost", "Mathura", "Local Business", "Pricing"],
    keyTakeaways: [
      "Cheap template sites often turn out slow, hard to edit and stuck under someone else's account.",
      "At Rayvix Digital, business websites start from ₹15,000, Care Plans from ₹2,999/month and Growth Plans from ₹7,999/month.",
      "Always check who owns the domain name and hosting before paying an advance.",
    ],
    sections: [
      {
        heading: "1. What our starting prices look like",
        paragraphs: [
          "At Rayvix Digital, simple mobile-friendly business websites start from ₹15,000 (one-time build). That covers clear pages, fast mobile loading, Google Maps embed, WhatsApp buttons and basic search setup.",
          "If you want us to handle ongoing edits, photo changes and Google profile updates, our Care Plan starts from ₹2,999/month. For active local content, updates and growth work, our Growth Plan starts from ₹7,999/month.",
        ],
      },
      {
        heading: "2. Why some quotes look suspiciously cheap",
        paragraphs: [
          "A ₹3,000–₹5,000 website is usually a copied template filled with placeholder text, slow on mobile phones and hard to update later.",
          "Worse, some providers register the domain under their own name so you lose control if you ever want to switch.",
        ],
      },
      {
        heading: "3. What actually increases the price",
        paragraphs: [
          "The number of pages, custom booking or enquiry flows, online payments, Hindi + English versions and professional photo/video shoots are the main things that change cost.",
          "Ask for a written list of what is included, when it goes live and what happens after launch.",
        ],
      },
      {
        heading: "4. Three questions to ask before saying yes",
        paragraphs: [
          "First: Will the domain and website code stay in my own name? Second: Can I see a real live site you built on my phone? Third: Who will help if I need to change a price, timing or photo next month?",
        ],
        pullQuote:
          "A good local business website does not need fancy tricks — it needs to load fast on mobile and make calling you effortless.",
      },
    ],
  },
  {
    slug: "whatsapp-catalogue-guide",
    title: "WhatsApp catalogue: take orders without replying all day",
    subtitle:
      "How to list your products or services on WhatsApp Business so customers can browse before they message.",
    excerpt:
      "Typing the same prices and sending the same 15 photos every evening wastes hours. A clean WhatsApp Business catalogue lets customers browse, pick items and message you ready to order.",
    category: "WhatsApp",
    readTime: "4 min read",
    publishedDate: "December 28, 2026",
    author: {
      name: "Ravi Thakur",
      role: "Founder & Creative Director",
      avatarInitials: "RT",
    },
    tags: ["WhatsApp Business", "Catalogue", "Orders", "Automation"],
    keyTakeaways: [
      "Switch to the free WhatsApp Business app using your existing number to unlock catalogues and quick replies.",
      "Add clear product photos, exact starting price and a short one-line description for each item.",
      "Pair your catalogue with Greeting and Away messages so late-night enquiries still get an answer.",
    ],
    sections: [
      {
        heading: "1. Set up WhatsApp Business properly",
        paragraphs: [
          "Download WhatsApp Business (it is free) and complete your business profile: real shop name, category, timings, Google Maps location and website link if you have one.",
        ],
      },
      {
        heading: "2. Add your top 10 to 20 items first",
        paragraphs: [
          "Open Tools → Catalogue → Add new item. You do not need to upload every single product on day one — start with the items people ask about most often.",
          "Include a clear photo in good light, a simple title, the price and one short line covering size, timing or availability.",
        ],
      },
      {
        heading: "3. Group items into collections",
        paragraphs: [
          "Collections work like menu sections — for example 'Best Sellers', 'New Arrivals', 'Packages' or 'Clinic Services'. Customers can tap straight to what they want without scrolling forever.",
        ],
      },
      {
        heading: "4. Turn on greeting, away and quick replies",
        paragraphs: [
          "Set a friendly greeting message that includes your catalogue link, and save quick replies like '/address' or '/timings' so your staff can answer common questions in one tap.",
        ],
      },
    ],
  },
  {
    slug: "why-competitor-shows-first-on-google",
    title: "Why your competitor shows first on Google",
    subtitle:
      "The four everyday reasons another business ranks ahead of you — even when your service is better.",
    excerpt:
      "Being better offline does not automatically put you higher on Google. Here are the four real factors that usually decide who gets the top call in your city.",
    category: "Google Maps",
    readTime: "4 min read",
    publishedDate: "December 28, 2026",
    author: {
      name: "Ravi Thakur",
      role: "Founder & Creative Director",
      avatarInitials: "RT",
    },
    tags: ["Local SEO", "Google Maps", "Mathura", "Agra", "Noida"],
    keyTakeaways: [
      "Google compares completeness, distance, recent reviews and your website — not how famous your shop is offline.",
      "Fresh photos, regular posts and answered reviews signal that a business is active and trustworthy.",
      "Connecting a fast website with clear service and city pages strengthens your local visibility over time.",
    ],
    sections: [
      {
        heading: "1. Their Google profile is complete and active",
        paragraphs: [
          "If your competitor filled in every category, service, hour, description and posts updates every week while your profile was untouched for a year, Google trusts theirs more.",
        ],
      },
      {
        heading: "2. They have more recent, genuine reviews",
        paragraphs: [
          "A business with 40 recent reviews and owner replies looks much safer to Google and to customers than a listing with 3 old reviews from years ago.",
        ],
      },
      {
        heading: "3. Their website clearly names their services and city",
        paragraphs: [
          "Google reads website pages to understand what you offer and where you work. A clean site clearly explaining your treatments, courses or products in Mathura, Agra or Noida helps Google match you to real searches.",
        ],
      },
      {
        heading: "4. Their name, address and phone match everywhere",
        paragraphs: [
          "When your phone number or address looks different across Google, Instagram, Justdial and your website, search engines get confused. Keeping those details identical builds steady local trust.",
        ],
      },
    ],
  },
];
