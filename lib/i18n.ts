export type Lang = "en" | "id";

/** Home URL of each language; the header switch links between them. */
export const homePath: Record<Lang, string> = { en: "/", id: "/id/" };

export type Localized = Record<Lang, string>;

/** a project's detail page in the given language */
export const projectPath = (lang: Lang, slug: string) => `${homePath[lang]}work/${slug}/`;

const en = {
  skip: "Skip to content",
  nav: { label: "Primary", home: "Keyzerra, home", work: "Work", about: "About", contact: "Contact" },
  langSwitch: { label: "Baca dalam Bahasa Indonesia" },
  theme: { toLight: "Switch to light mode", toDark: "Switch to dark mode", toggle: "Toggle color theme" },
  backToTop: "Back to top",
  hero: {
    titleA: "AI that feels",
    titleB: "fast and considered.",
    lede: "AI products built end to end: interfaces where typography and motion are one decision, on infrastructure that holds up. Selected work below.",
    cta: "View selected work",
  },
  about: {
    title: "About me.",
    social: "Social",
    hintHover: "Hover me!",
    hintTap: "Tap me!",
    card: "Contact card",
    phone: "Phone",
    email: "Email",
    location: "Location",
    timezone: "Time zone",
    status: "Status",
  },
  mastery: { title: "Technologies I work with.", proficiency: (name: string) => `${name} proficiency` },
  marquee: "Stack",
  work: {
    title: "Selected work.",
    details: (title: string) => `${title}: view project`,
    more: "Load more",
  },
  project: {
    tabs: { overview: "Overview", preview: "Preview", stack: "Stack" },
    public: "Public",
    live: "Live site",
    download: "Download",
    github: "View on GitHub",
    noGithub: "Not on GitHub yet",
    notLive: "Not published yet",
    files: { preview: "Screenshots of the final build", readme: "Overview of the project" },
    preview: (title: string) => `${title} preview`,
    stack: "Built with",
    about: "About",
    role: "Role",
    year: "Year",
    languages: "Languages",
    builtBy: "Built by",
    more: "More work",
    back: "All work",
  },
  contact: {
    title: "Got something worth building?",
    label: "Your message",
    placeholder: "Tell me about your project...",
    send: "Send message",
    error: "Please fill out this field",
    direct: "or direct via",
  },
  footer: { built: "Built with", love: "love" },
};

const id: typeof en = {
  skip: "Langsung ke konten",
  nav: { label: "Utama", home: "Keyzerra, beranda", work: "Karya", about: "Tentang", contact: "Kontak" },
  langSwitch: { label: "Read in English" },
  theme: { toLight: "Ganti ke mode terang", toDark: "Ganti ke mode gelap", toggle: "Ganti tema warna" },
  backToTop: "Kembali ke atas",
  hero: {
    titleA: "AI yang terasa",
    titleB: "cepat dan matang.",
    lede: "Produk AI yang dibangun dari ujung ke ujung: antarmuka yang memperlakukan tipografi dan gerak sebagai satu keputusan, di atas fondasi yang tetap andal. Karya pilihan ada di bawah.",
    cta: "Lihat karya pilihan",
  },
  about: {
    title: "Tentang saya.",
    social: "Media sosial",
    hintHover: "Arahkan ke sini!",
    hintTap: "Ketuk di sini!",
    card: "Kartu kontak",
    phone: "Telepon",
    email: "Email",
    location: "Lokasi",
    timezone: "Zona waktu",
    status: "Status",
  },
  mastery: { title: "Teknologi yang saya gunakan.", proficiency: (name: string) => `Penguasaan ${name}` },
  marquee: "Teknologi",
  work: {
    title: "Karya pilihan.",
    details: (title: string) => `${title}: lihat proyek`,
    more: "Muat lebih banyak",
  },
  project: {
    tabs: { overview: "Ringkasan", preview: "Pratinjau", stack: "Teknologi" },
    public: "Publik",
    live: "Situs",
    download: "Unduh",
    github: "Lihat di GitHub",
    noGithub: "Belum ada di GitHub",
    notLive: "Belum dirilis",
    files: { preview: "Tangkapan layar hasil akhir", readme: "Ringkasan proyek" },
    preview: (title: string) => `Pratinjau ${title}`,
    stack: "Dibangun dengan",
    about: "Tentang",
    role: "Peran",
    year: "Tahun",
    languages: "Bahasa",
    builtBy: "Dibuat oleh",
    more: "Karya lainnya",
    back: "Semua karya",
  },
  contact: {
    title: "Punya sesuatu yang layak dibangun?",
    label: "Pesan Anda",
    placeholder: "Ceritakan proyek Anda...",
    send: "Kirim pesan",
    error: "Kolom ini wajib diisi",
    direct: "atau langsung lewat",
  },
  footer: { built: "Dibuat dengan", love: "cinta" },
};

export const dict: Record<Lang, typeof en> = { en, id };
