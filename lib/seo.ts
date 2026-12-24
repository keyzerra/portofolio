import type { Metadata, Viewport } from "next";
import { projectPath, type Lang } from "./i18n";
import { profile, stack, type Project } from "./data";

// ponytail: assumed production domain; change here if the site lives elsewhere.
export const SITE_URL = "https://keyzerra.com";

const path: Record<Lang, string> = { en: "/", id: "/id/" };

const copy: Record<Lang, { title: string; description: string; ogDescription: string; locale: string }> = {
  en: {
    title: "Keyzerra | Frontend Developer",
    description: `${profile.fullName} (Keyzerra), frontend developer and Informatics student from Garut, Indonesia, focused on UI design and web animation. Open for freelance work.`,
    ogDescription: "Fast, considered interfaces. Selected work, stack, and contact.",
    locale: "en_US",
  },
  id: {
    title: "Keyzerra | Frontend Developer",
    description: `${profile.fullName} (Keyzerra), frontend developer dan mahasiswa Teknik Informatika asal Garut yang fokus pada desain UI dan animasi web. Terbuka untuk freelance.`,
    ogDescription: "Antarmuka yang cepat dan matang. Karya pilihan, teknologi, dan kontak.",
    locale: "id_ID",
  },
};

export function pageMetadata(lang: Lang): Metadata {
  const c = copy[lang];
  const other: Lang = lang === "en" ? "id" : "en";
  const image = { url: "/og-image.png", width: 1200, height: 630, alt: c.title };
  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: c.title },
    description: c.description,
    applicationName: "Keyzerra",
    authors: [{ name: profile.fullName, url: SITE_URL }],
    creator: profile.fullName,
    keywords: ["Keyzerra", profile.fullName, "frontend developer", "UI design", "web animation", "freelance", "Garut", "Institut Teknologi Garut"],
    alternates: {
      canonical: path[lang],
      languages: { en: path.en, id: path.id, "x-default": path.en },
    },
    openGraph: {
      title: c.title,
      description: c.ogDescription,
      url: path[lang],
      siteName: "Keyzerra",
      images: [image],
      locale: c.locale,
      alternateLocale: copy[other].locale,
      type: "profile",
      firstName: "Sayyid Dzaky",
      lastName: "Farhan",
      username: "keyzerra",
    },
    twitter: {
      card: "summary_large_image",
      title: c.title,
      description: c.ogDescription,
      images: [image],
    },
    robots: { index: true, follow: true },
    formatDetection: { telephone: false },
    icons: {
      icon: [
        { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
        { url: "/favicon-96.png", type: "image/png", sizes: "96x96" },
      ],
      apple: "/apple-touch-icon.png",
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#E8E6DC" },
    { media: "(prefers-color-scheme: dark)", color: "#1D3C3A" },
  ],
};

// A project page: overrides the layout's title, description, canonical and share card.
export function projectMetadata(lang: Lang, project: Project): Metadata {
  const other: Lang = lang === "en" ? "id" : "en";
  const title = `${project.title} | Keyzerra`;
  const description = project.summary[lang];
  const url = projectPath(lang, project.slug);
  const image = project.image
    ? { url: project.image, alt: title }
    : { url: "/og-image.png", width: 1200, height: 630, alt: title };
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: {
        en: projectPath("en", project.slug),
        id: projectPath("id", project.slug),
        "x-default": projectPath("en", project.slug),
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Keyzerra",
      images: [image],
      locale: copy[lang].locale,
      alternateLocale: copy[other].locale,
      type: "article",
      authors: [profile.fullName],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    // drafts stay reachable from the site but out of search results until they are real
    ...(project.draft && { robots: { index: false, follow: true } }),
  };
}

// schema.org for a project page: the work, who made it, and where it sits in the site
export function projectJsonLd(lang: Lang, project: Project) {
  const url = SITE_URL + projectPath(lang, project.slug);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        name: project.title,
        description: project.summary[lang],
        url,
        inLanguage: lang,
        dateCreated: project.year,
        keywords: project.stack.join(", "),
        creator: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: profile.fullName },
        ...(project.image && { image: SITE_URL + project.image }),
        ...(project.href && { sameAs: project.href }),
        ...(project.repo && { codeRepository: project.repo }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Keyzerra", item: SITE_URL + path[lang] },
          { "@type": "ListItem", position: 2, name: project.title, item: url },
        ],
      },
    ],
  };
}

// schema.org Person + WebSite, so search engines tie the real name, the brand and
// the social profiles to one entity
export function jsonLd(lang: Lang) {
  const url = SITE_URL + path[lang];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: profile.fullName,
        alternateName: profile.name,
        jobTitle: profile.role[lang],
        url: SITE_URL + "/",
        image: SITE_URL + (profile.photo ?? "/og-image.png"),
        email: `mailto:${profile.card.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Garut",
          addressRegion: "Jawa Barat",
          addressCountry: "ID",
        },
        affiliation: {
          "@type": "CollegeOrUniversity",
          name: "Institut Teknologi Garut",
          url: "https://itg.ac.id",
        },
        knowsAbout: stack.map((t) => t.name),
        sameAs: profile.socials.flatMap((s) => (s.href ? [s.href] : [])),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Keyzerra",
        url: SITE_URL + "/",
        inLanguage: ["en", "id"],
        author: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${url}#page`,
        url,
        name: copy[lang].title,
        description: copy[lang].description,
        inLanguage: lang,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
    ],
  };
}
