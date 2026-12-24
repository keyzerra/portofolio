import { caveat, outfit } from "@/app/fonts";
import type { Lang } from "@/lib/i18n";

// Before paint: apply the saved theme, and after a language switch mark the page
// data-instant so the entrance animations start already finished. The switch
// click is recorded here too, not in a React effect, so a click made before the
// page has hydrated still counts.
const headScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch(e){}try{if(sessionStorage.getItem("kz-switch")!==null){document.documentElement.dataset.instant="";history.scrollRestoration="manual"}}catch(e){}addEventListener("click",function(e){var t=e.target;if(t&&t.closest&&t.closest(".lang-switch"))try{sessionStorage.setItem("kz-switch",String(Math.round(scrollY)))}catch(e){}},true);`;

// Shared <html> shell. Each language has its own root layout so the static HTML
// carries the right lang attribute for crawlers (no client-side correction).
export default function RootDocument({
  lang,
  children,
  headExtra,
}: {
  lang: Lang;
  children: React.ReactNode;
  /** extra inline script run before paint */
  headExtra?: string;
}) {
  return (
    // data-scroll-behavior: keep smooth scrolling for in-page links, but let Next
    // jump instantly to the top when it changes page (opt-in since Next 16)
    <html
      lang={lang}
      className={`${outfit.variable} ${caveat.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript + (headExtra ?? "") }} />
      </head>
      <body>
        {children}
        {/* Vercel Web Analytics: the script is served by Vercel itself, so it only
            exists on the deployed site and is left out of `next dev`. */}
        {process.env.NODE_ENV === "production" && <script defer src="/_vercel/insights/script.js" />}
      </body>
    </html>
  );
}
