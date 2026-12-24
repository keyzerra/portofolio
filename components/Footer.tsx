import { dict, type Lang } from "@/lib/i18n";

export default function Footer({ lang }: { lang: Lang }) {
  const t = dict[lang].footer;
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__inner">
        {/* ponytail: static export bakes this at build. Bump via redeploy or drop the year. */}
        <p className="site-footer__note">
          © 2026 Keyzerra. {t.built}{" "}
          <svg
            className="site-footer__heart"
            viewBox="0 0 24 24"
            fill="currentColor"
            role="img"
            aria-label={t.love}
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </p>
      </div>
    </footer>
  );
}
