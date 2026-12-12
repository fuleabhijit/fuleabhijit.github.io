/* ------------------------------------------------------------------
   content.js — ALL copy and demo data lives here.
   Swap these values to make the site yours; no component changes needed.
   ------------------------------------------------------------------ */

const SITE = {
  name: "Abhijit Fule",
  url: "https://abhijitfule.dev",
  role: "Freelance developer",
  availability: "Available",
  bioStart: "I'm Abhijit, a ",
  bioMark: "freelance full stack engineer",
  bioEnd: " in Pune. I build websites, apps, and internal tools for small teams — and I fix the things that break around them.",
  email: "fuleabhijit04@gmail.com",
  whatsappNumber: "919322950728",
  whatsappMessage: "Hi Abhijit, I came across your portfolio and would like to discuss a project.",
  wordmark: "abhijit",
  copyright: "© 2026 Abhijit.",
  socials: {
    instagram: "https://www.instagram.com/faitavecabhi/",
    github: "https://github.com/fuleabhijit",
    linkedin: "https://www.linkedin.com/in/abhijit-fule/"
  },
  formEndpoint: "",
  calLink: "https://calendly.com/abhijitvinodfule/30min"
};

const HERO_WORDS = ["websites", "apps", "internal tools", "landing pages"];

const PROJECT_SECTION = {
  heading: "Work.",
  lede: "A few things I have built.",
  upcoming: "SNS Global Trade — dehydrated fruit import and export. In progress."
};

const PROJECTS = [
  {
    slug: "vinculos",
    tag: "APP",
    title: "VinculOS",
    year: "2026",
    summary: "A daily question becomes a life story the whole family can read.",
    description: "An AI companion for seniors and families. One gentle question a day becomes a life story the whole family can read. Available on Android and iOS.",
    tech: ["Android", "iOS", "AI companion", "Family app"],
    href: "https://vinculos.ai",
    image: "assets/projects/vinculos.jpg",
    caption: "VinculOS — 2026"
  },
  {
    slug: "cemvera",
    tag: "WEB",
    title: "Cemvera Industries",
    year: "2026",
    summary: "A concrete chemicals catalogue with CRM, WhatsApp follow-ups, and stock tracking.",
    description: "A product site for a concrete chemicals maker. The full catalogue, plus the CRM, WhatsApp follow-ups, and stock tracking behind it.",
    tech: ["Product catalogue", "CRM", "WhatsApp automation", "Inventory"],
    href: "https://cemvera.in",
    image: "assets/projects/cemvera.jpg",
    caption: "Cemvera Industries — 2026"
  },
  {
    slug: "effinix",
    tag: "WEB",
    title: "Effinix Solutions",
    year: "2026",
    summary: "Four support-systems product lines with pages, brochures, and quote requests.",
    description: "A catalogue and quote site for a support-systems supplier. Four product lines, each with its own page and a request form.",
    tech: ["Product catalogue", "Quote requests", "Brochures"],
    href: "https://effinixsolutions.com",
    image: "assets/projects/effinix.jpg",
    caption: "Effinix Solutions — 2026"
  },
  {
    slug: "uconnekt",
    tag: "WEB",
    title: "UConneKT",
    year: "2026",
    summary: "A validation-first contact platform designed to keep B2B data accurate.",
    description: "UConneKT is building a validation layer for professional contact intelligence. It aims to address stale B2B data with ongoing real-world confirmation, connecting digital collection with offline validation.",
    tech: ["B2B SaaS", "Contact intelligence", "Data validation", "GTM infrastructure"],
    href: "https://www.uconnekt.com/",
    image: "assets/projects/uconnekt.png",
    caption: "UConneKT — 2026"
  }
];

const CLIENTS = ["Cemvera Industries", "Effinix Solutions", "VinculOS", "SNS Global Trade (soon)"];

const COLLAB_BAND = {
  eyebrow: "FREELANCE",
  heading: "Websites and apps, built to work.",
  body: "From early ideas to launch, I build websites, apps, and internal tools for small teams.",
  cta: "Start a conversation"
};

const CONTACT = {
  eyebrow: "CONTACT",
  headingStart: "Let's ",
  headingMark: "build it",
  body: "For project enquiries and collaborations, use the form below or email me directly.",
  labels: { name: "Name", email: "Email address", message: "Message" },
  placeholder: "What are you building?",
  submit: "Send message",
  success: "Message sent. Thanks for getting in touch.",
  error: "Your message couldn't be sent. Email me at {email} instead."
};

const ABOUT = {
  eyebrow: "ABOUT",
  heading: "I build websites and apps for small teams.",
  lede: "I'm a freelance developer in Pune. I value clear briefs, thoughtful execution, and work that holds up over time.",
  body: [
    "I build websites, apps, and the tools behind them. For small teams, I handle the full build — design, development, and the details after launch.",
    "I built a product site with a CRM, WhatsApp and LinkedIn follow-ups, and stock tracking for a concrete chemicals company. I built catalogue and quote sites for a support-systems supplier. I worked on VinculOS, an AI companion app for seniors and families, now on Android and iOS.",
    "I'm finishing my engineering degree in Pune. I stay hands-on from the first brief through launch."
  ],
  facts: [
    { label: "Based in", value: "Pune, India" },
    { label: "Work", value: "Freelance developer" },
    { label: "Studying", value: "BE, Savitribai Phule Pune University (2023–2027)" },
    { label: "Availability", value: "Available" }
  ],
  experience: [
    {
      role: "Artificial Intelligence Engineer",
      company: "ieIMPACT Tech Inc.",
      period: "Sep 2026 to present",
      place: "San Jose (remote)",
      points: ["I build internal software for data entry and automation for internal teams."]
    },
    {
      role: "AI Engineer",
      company: "MilkAI LLC",
      period: "Mar 2026 — Aug 2026",
      place: "San Francisco, California · remote",
      points: ["Built an AI system that reads property appraisal reports and fills the forms."]
    },
    {
      role: "Software Engineering Intern",
      company: "CodeFlow Studios",
      period: "Mar 2025 — Jun 2025",
      place: "Pune, India",
      points: ["Built websites, landing pages, and internal tools."]
    }
  ],
  cta: {
    line: "Have a project in mind?",
    label: "Start a conversation",
    href: "#contact"
  }
};


