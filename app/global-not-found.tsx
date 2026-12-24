import "./globals.css";
import type { Metadata } from "next";
import RootDocument from "@/components/RootDocument";
import NotFound from "@/components/NotFound";
import { viewport } from "@/lib/seo";

export const metadata: Metadata = {
  title: "404 | Keyzerra",
  description: "Page not found.",
  robots: { index: false, follow: true },
  icons: {
    icon: [
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-96.png", type: "image/png", sizes: "96x96" },
    ],
    apple: "/apple-touch-icon.png",
  },
};
export { viewport };

// One static 404 for both languages: a URL under /id/ switches the copy to
// Indonesian before paint (the matching text is shown by CSS on html:lang(id)).
const langScript = `if(/^\\/id(\\/|$)/.test(location.pathname))document.documentElement.lang="id";`;

export default function GlobalNotFound() {
  return (
    <RootDocument lang="en" headExtra={langScript}>
      <NotFound />
    </RootDocument>
  );
}
