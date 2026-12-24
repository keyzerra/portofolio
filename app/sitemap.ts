import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { projects } from "@/lib/data";
import { projectPath } from "@/lib/i18n";

export const dynamic = "force-static";

// home and every published (non-draft) project page in both languages, each listing the other as its alternate
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: `${SITE_URL}/`, id: `${SITE_URL}/id/` };
  const pages: MetadataRoute.Sitemap = [
    { url: languages.en, changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: languages.id, changeFrequency: "monthly", priority: 0.9, alternates: { languages } },
  ];
  for (const { slug } of projects.filter((p) => !p.draft)) {
    const langs = { en: SITE_URL + projectPath("en", slug), id: SITE_URL + projectPath("id", slug) };
    pages.push(
      { url: langs.en, changeFrequency: "yearly", priority: 0.7, alternates: { languages: langs } },
      { url: langs.id, changeFrequency: "yearly", priority: 0.6, alternates: { languages: langs } },
    );
  }
  return pages;
}
