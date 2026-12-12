/* ------------------------------------------------------------------
   content.js — ALL copy and demo data lives here.
   Swap these values to make the site yours; no component changes needed.
   ------------------------------------------------------------------ */

const SITE = {
  name: "Abhijit Fule",
  url: "https://abhijitfule.dev",
  role: "Freelance developer",
  availability: "Open for work",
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
  heading: "Need a website or an app?",
  body: "I work with small teams and solo founders. Clear scope, honest timelines, and a site people can actually find. I also take on the smaller jobs around a build — fixes, updates, and the odd request nobody else wants.",
  cta: "Tell me about it"
};

const CONTACT = {
  eyebrow: "GET IN TOUCH",
  headingStart: "Let's ",
  headingMark: "build it",
  body: "Tell me what you need. I reply within one working day.",
  labels: { name: "Name", email: "Email address", message: "Message" },
  placeholder: "What are you building?",
  submit: "Send message",
  note: "I reply within one working day.",
  success: "Sent. I'll reply within one working day.",
  error: "That did not send. Email me at {email} instead."
};

const ABOUT = {
  eyebrow: "ABOUT",
  heading: "I build websites and apps for small teams.",
  lede: "I'm a freelance developer in Pune. I like clear briefs, short timelines, and work that still holds up a year later.",
  body: [
    "I build websites, apps, and the tools behind them. Most of my work is for small teams that need one person to handle the whole thing — the design, the build, and the fixes after launch.",
    "I built a product site with a CRM, WhatsApp and LinkedIn follow-ups, and stock tracking for a concrete chemicals company. I built catalogue and quote sites for a support-systems supplier. I worked on VinculOS, an AI companion app for seniors and families, now on Android and iOS.",
    "I'm finishing my engineering degree in Pune. I take on a few projects at a time, so each one gets proper attention."
  ],
  facts: [
    { label: "Based in", value: "Pune, India" },
    { label: "Work", value: "Freelance developer" },
    { label: "Studying", value: "BE, Savitribai Phule Pune University (2023–2027)" },
    { label: "Availability", value: "Open for work" }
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
    line: "Have something in mind?",
    label: "Tell me about it",
    href: "#contact"
  }
};


