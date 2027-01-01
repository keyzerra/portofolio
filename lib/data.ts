import type { Lang, Localized } from "./i18n";

export type Project = {
  slug: string;
  title: string;
  year: string;
  role: Localized;
  /** one line, shown in the sidebar "About" and as the meta description */
  summary: Localized;
  stack: string[];
  /** share of the codebase per language, like GitHub's language bar (sums to 100) */
  languages: { name: string; percent: number }[];
  href?: string;
  /** for apps people download instead of visit: the button links here when there is no href */
  download?: string;
  repo?: string;
  image?: string;
  /** placeholder or unfinished: still shown, but its page is noindex and left out of the sitemap */
  draft?: boolean;
};

/** files the stack names map to in public/tech */
export const techIcon: Record<string, string> = {
  Go: "go",
  "Next.js": "nextdotjs",
  TypeScript: "typescript",
  JavaScript: "javascript",
  HTML: "html5",
  CSS: "css",
  React: "react",
  Vite: "vite",
  Astro: "astro",
  Figma: "figma",
  Git: "git",
  "Tailwind CSS": "tailwindcss",
  SQLite: "sqlite",
  Docker: "docker",
  "Three.js": "threedotjs",
  Blender: "blender",
  Prisma: "prisma",
  MySQL: "mysql",
  Zod: "zod",
  "Framer Motion": "framer",
  // no brand mark in Simple Icons: a generic symbol for what the tool does
  Pagefind: "search",
  Remotion: "video",
};

/** where the project repositories live (the profile link is github.com/keyzerra) */
const GH = "https://github.com/keyzakyy-dev";

// Order is the order on the home page: the first four show, the rest sit behind "Load more".
export const projects: Project[] = [
  {
    slug: "9flowgo",
    image: "/projects/9flowgo.webp",
    title: "9FlowGo",
    year: "2026",
    role: { en: "Creator & maintainer", id: "Pembuat & pengelola" },
    summary: {
      en: "A self-hosted AI gateway in one Go binary, rewritten from 9Router: one address for 90+ providers, with automatic fallback.",
      id: "Gateway AI self-hosted dalam satu binary Go, ditulis ulang dari 9Router: satu alamat untuk 90+ provider, dengan fallback otomatis.",
    },
    stack: ["Go", "Next.js", "React", "JavaScript", "Tailwind CSS", "SQLite", "Docker"],
    languages: [
      { name: "Go", percent: 61.6 },
      { name: "JavaScript", percent: 34.6 },
      { name: "CSS", percent: 3.5 },
      { name: "Other", percent: 0.3 },
    ],
    download: "https://github.com/keyzerra/9FlowGo/releases/latest",
    // lives under the keyzerra account, unlike the older projects in GH
    repo: "https://github.com/keyzerra/9FlowGo",
  },
  {
    slug: "keyrouter",
    image: "/projects/keyrouter.webp",
    title: "KeyRouter",
    year: "2026",
    role: { en: "Creator & maintainer", id: "Pembuat & pengelola" },
    summary: {
      en: "One endpoint for every AI you already pay for: a self-hosted router for Claude Code, Codex, Cursor and 40+ providers.",
      id: "Satu endpoint untuk semua AI yang sudah kamu bayar: router self-hosted untuk Claude Code, Codex, Cursor, dan 40+ provider.",
    },
    stack: ["Next.js", "React", "JavaScript", "Tailwind CSS", "SQLite", "Docker"],
    languages: [
      { name: "JavaScript", percent: 99.6 },
      { name: "CSS", percent: 0.3 },
      { name: "Other", percent: 0.1 },
    ],
    href: "https://router.keyzakyy.com",
    repo: `${GH}/keyrouter`,
  },
  {
    slug: "keyrouter-website",
    image: "/projects/keyrouter-website.webp",
    title: "KeyRouter Website",
    year: "2026",
    role: { en: "Design & Frontend", id: "Desain & Frontend" },
    summary: {
      en: "Landing page and full documentation for KeyRouter, built as a fully static site.",
      id: "Landing page dan dokumentasi lengkap KeyRouter, dibangun sebagai situs statis sepenuhnya.",
    },
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Pagefind"],
    languages: [
      { name: "TypeScript", percent: 90.3 },
      { name: "CSS", percent: 9.5 },
      { name: "JavaScript", percent: 0.2 },
    ],
    href: "https://router.keyzakyy.com",
    repo: `${GH}/web-keyrouter`,
  },
  {
    slug: "rumah-sehat-bebas-tbc",
    image: "/projects/rumah-sehat-bebas-tbc.webp",
    title: "Rumah Sehat Bebas TBC",
    year: "2026",
    role: { en: "Programmer, team of six", id: "Programmer, tim enam orang" },
    summary: {
      en: "An interactive 3D web experience that shows families how to prevent tuberculosis from spreading at home.",
      id: "Website 3D interaktif yang menunjukkan kepada keluarga cara mencegah penularan TBC di lingkungan rumah.",
    },
    stack: ["React", "Three.js", "Vite", "Tailwind CSS", "Remotion", "Blender"],
    languages: [
      { name: "HTML", percent: 93.8 },
      { name: "JavaScript", percent: 5 },
      { name: "TypeScript", percent: 1 },
      { name: "CSS", percent: 0.2 },
    ],
    href: "https://tbc.keyzakyy.com",
    repo: `${GH}/rumahsehat-bebasTBC`,
  },
  {
    slug: "peduli-bersama",
    title: "PeduliBersama",
    year: "2026",
    role: { en: "Web developer, group project", id: "Web developer, proyek kelompok" },
    summary: {
      en: "A crowdfunding platform for social causes and disaster relief, with donation targets and transparent reporting on how funds are used.",
      id: "Platform penggalangan dana untuk kegiatan sosial dan bencana, dengan target dana dan laporan penyaluran yang transparan.",
    },
    stack: ["Next.js", "TypeScript", "Prisma", "MySQL", "Tailwind CSS", "Zod"],
    languages: [
      { name: "TypeScript", percent: 98.9 },
      { name: "CSS", percent: 0.9 },
      { name: "JavaScript", percent: 0.2 },
    ],
    repo: `${GH}/sistem-donasi-penggalangan-dana`,
  },
  {
    slug: "portofolio-keyy",
    image: "/projects/portofolio-keyy.webp",
    title: "Keyy Portfolio",
    year: "2026",
    role: { en: "Design & Frontend", id: "Desain & Frontend" },
    summary: {
      en: "My first personal portfolio: a minimal black-and-white site with fluid micro-interactions.",
      id: "Portofolio pribadi pertama saya: situs minimalis hitam-putih dengan micro-interaction yang halus.",
    },
    stack: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
    languages: [
      { name: "JavaScript", percent: 93 },
      { name: "CSS", percent: 4 },
      { name: "HTML", percent: 3 },
    ],
    href: "https://keyy-portofolio.vercel.app",
    repo: `${GH}/portofolio-keyy`,
  },
];

export type Tech = {
  name: string;
  /** file in public/tech, rendered as a mask so it follows the theme ink */
  icon: string;
  /** 0-100 self-rating shown in TechMastery */
  level: number;
};

// Honest self-rating: the web platform is solid, the backend and AI glue is real but still early.
export const stack: Tech[] = [
  { name: "HTML", icon: "html5", level: 92 },
  { name: "CSS", icon: "css", level: 90 },
  { name: "JavaScript", icon: "javascript", level: 82 },
  { name: "Figma", icon: "figma", level: 65 },
  { name: "Git", icon: "git", level: 60 },
  { name: "Go", icon: "go", level: 55 },
  { name: "SQLite", icon: "sqlite", level: 45 },
  { name: "React", icon: "react", level: 45 },
  { name: "Next.js", icon: "nextdotjs", level: 40 },
  { name: "Vite", icon: "vite", level: 40 },
  { name: "Docker", icon: "docker", level: 38 },
  { name: "TypeScript", icon: "typescript", level: 35 },
  { name: "Prisma", icon: "prisma", level: 32 },
  { name: "MySQL", icon: "mysql", level: 28 },
];

export type Profile = {
  /** brand / site name */
  name: string;
  /** legal name, shown on the ID badge and in the photo's alt text */
  fullName: string;
  role: Localized;
  /** public/ path to a 4:5 portrait; undefined shows the placeholder mark */
  photo?: string;
  bio: Localized[];
  /** flag = country flag shown before the value */
  facts: { label: Localized; value: Localized; flag?: Lang }[];
  /** icon = file in public/social, rendered as a mask like the tech stack */
  socials: { label: string; icon: string; href?: string }[];
  /** back of the About photo card; href-less entries render as plain text */
  card: {
    phone: { display: string; href?: string };
    email: string;
    timezone: Localized;
    status: Localized;
  };
};

export const profile: Profile = {
  name: "Keyzerra",
  fullName: "Sayyid Dzaky Farhan",
  role: { en: "AI Fullstack Developer", id: "AI Fullstack Developer" },
  photo: "/images/profile.webp",
  bio: [
    {
      en: "I'm Sayyid Dzaky Farhan, an AI fullstack developer from Garut, West Java, working under the name Keyzerra. I study Informatics Engineering at Institut Teknologi Garut (class of 2024), and I've been building for the web since my first semester.",
      id: "Saya Sayyid Dzaky Farhan, AI fullstack developer asal Garut, Jawa Barat, yang berkarya dengan nama Keyzerra. Saat ini saya kuliah Teknik Informatika di Institut Teknologi Garut (angkatan 2024), dan mulai membangun web sejak semester pertama.",
    },
    {
      en: "What pulls me in most is UI design and motion: how a layout feels, and how an interface answers when you touch it. HTML, CSS and JavaScript are my home ground. Frameworks like React and Next.js I'm still growing into, and I happily use AI as a pair to get there faster.",
      id: "Yang paling saya sukai adalah desain UI dan animasi: bagaimana sebuah tampilan terasa, dan bagaimana antarmuka merespons saat disentuh. HTML, CSS, dan JavaScript adalah dasar yang saya kuasai. Framework seperti React dan Next.js masih terus saya pelajari, dan saya tidak ragu memakai AI sebagai rekan kerja supaya lebih cepat sampai.",
    },
    {
      en: "Keyzerra started as a name that felt deeply personal and grew into the brand I build under. Right now I'm open to freelance work: landing pages, portfolios and small sites that need to look considered and move well.",
      id: "Keyzerra awalnya hanya nama yang terasa sangat pribadi, lalu tumbuh menjadi brand tempat saya berkarya. Saat ini saya menerima proyek freelance: landing page, portofolio, dan website kecil yang perlu terlihat matang dan bergerak dengan baik.",
    },
  ],
  facts: [
    { label: { en: "Based in", id: "Berbasis di" }, value: { en: "Garut, Indonesia", id: "Garut, Indonesia" }, flag: "id" },
  ],
  socials: [
    { label: "GitHub", icon: "github", href: "https://github.com/keyzerra" },
    { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/keyzakyy" },
    { label: "Facebook", icon: "facebook", href: "https://www.facebook.com/iyokeyza" },
    { label: "X", icon: "x", href: "https://x.com/keyyzaky" },
    { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/in/keyzerra/" },
  ],
  card: {
    phone: { display: "+62 851-6666-4226", href: "tel:+6285166664226" },
    email: "hello@keyzerra.com",
    timezone: { en: "WIB (UTC+7)", id: "WIB (UTC+7)" },
    status: { en: "Open for freelance work", id: "Terbuka untuk freelance" },
  },
};
