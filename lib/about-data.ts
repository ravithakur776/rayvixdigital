export interface TeamMember {
  name: string;
  role: string;
  initials: string;
  summary: string;
  photo?: string;
  photoAlt?: string;
  objectPosition?: string;
}

export interface StudioPrinciple {
  number: string;
  title: string;
  description: string;
}

export const FOUNDER_PROFILE = {
  heading: "Ravi Thakur — Founder & Creative Director",
  location: "Based in Mathura · Serving Mathura, Agra & Noida",
  story: [
    "I started Rayvix Digital after seeing the same problem again and again: good clinics, coaching institutes and local shops doing great work offline, while losing customers online to competitors who simply looked easier to find.",
    "Most business owners were tired of agencies that spoke in confusing words, passed their project to strangers, or handed over accounts locked under the agency’s name.",
    "So I built a small, honest team right here in Mathura. Today we work with businesses across Mathura, Agra and Noida — one team you can actually call on WhatsApp, plain answers in Hindi or English, and websites you fully own.",
  ],
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Ravi Thakur",
    role: "Founder & Creative Director",
    initials: "RT",
    photo: "/images/ravi-thakur-v2.jpg",
    photoAlt: "Ravi Thakur, Founder of Rayvix Digital, Mathura",
    objectPosition: "center 16%",
    summary:
      "Leads project direction, client calls and the final quality check on every site.",
  },
  {
    name: "Prakunj Sharma",
    role: "Creative Designer",
    initials: "PS",
    summary:
      "Designs clean logos, visuals and page layouts that make your business look trustworthy.",
  },
  {
    name: "Shivani Sharma",
    role: "Video & Content Creator",
    initials: "SS",
    photo: "/images/shivani-sharma.jpg",
    photoAlt: "Shivani Sharma, Video and Content Creator at Rayvix Digital",
    objectPosition: "center 28%",
    summary:
      "Plans and edits reels, videos and straightforward posts that explain what you offer.",
  },
  {
    name: "Sonia",
    role: "Web Developer",
    initials: "S",
    summary:
      "Builds fast, mobile-friendly websites with simple WhatsApp and enquiry flows.",
  },
  {
    name: "Yashi Agrawal",
    role: "Growth & Marketing",
    initials: "YA",
    summary:
      "Handles Google Business updates, local ads and campaigns aimed at real phone calls.",
  },
];

export const STUDIO_PRINCIPLES: StudioPrinciple[] = [
  {
    number: "01",
    title: "No fake followers.",
    description:
      "We never buy followers, fake likes or made-up reviews. Everything is built for real people in your city who might actually call or visit you.",
  },
  {
    number: "02",
    title: "No false promises.",
    description:
      "Nobody can guarantee overnight #1 rankings. We tell you plainly what needs fixing, what takes time and what it will cost before you start.",
  },
  {
    number: "03",
    title: "You own your website and accounts.",
    description:
      "Your domain, website code, Google Business Profile and ad accounts stay in your name. You are never locked in with us.",
  },
  {
    number: "04",
    title: "One team, one system.",
    description:
      "Your website, Google profile, design, video and ads are handled by one small team working together — not five disconnected freelancers.",
  },
];
