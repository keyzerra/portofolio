import ThemeToggle from "./ThemeToggle";
import Flag from "./Flag";
import { dict, homePath, type Lang } from "@/lib/i18n";
import { K_PATHS } from "@/lib/kMark";

// a much taller wave than the hero's so it still reads at 36px: period 141, swing ±24
const LOGO_WAVE =
  "M0 0 Q35.25 -48 70.5 0 T141 0 T211.5 0 T282 0 T352.5 0 T423 0 T493.5 0 T564 0 V420 H0 Z";

export default function Header({
  lang,
  alternate,
  onHome = true,
}: {
  lang: Lang;
  /** the same page in the other language; defaults to its home page */
  alternate?: string;
  /** on a sub-page the nav points back at the home page sections */
  onHome?: boolean;
}) {
  const t = dict[lang];
  const other: Lang = lang === "en" ? "id" : "en";
  const base = onHome ? "" : homePath[lang];
  return (
    <header className="site-header">
      <div className="wrap site-header__inner">
        <a href={onHome ? "#top" : homePath[lang]} aria-label={t.nav.home}>
          {/* a quarter-full K: water idles in the bottom of a faint glyph */}
          <span className="site-header__logo" aria-hidden="true">
            <svg viewBox="0 0 282 352">
              <defs>
                <clipPath id="logo-water-back">
                  <path className="logo-wave logo-wave--back" d={LOGO_WAVE} />
                </clipPath>
                <clipPath id="logo-water-front">
                  <path className="logo-wave logo-wave--front" d={LOGO_WAVE} />
                </clipPath>
              </defs>
              <g className="site-header__logo-ghost">
                {K_PATHS.map((d) => <path key={d} d={d} />)}
              </g>
              <g className="site-header__logo-fill site-header__logo-fill--back" clipPath="url(#logo-water-back)">
                {K_PATHS.map((d) => <path key={d} d={d} />)}
              </g>
              <g className="site-header__logo-fill" clipPath="url(#logo-water-front)">
                {K_PATHS.map((d) => <path key={d} d={d} />)}
              </g>
            </svg>
          </span>
        </a>
        <nav className="site-nav" aria-label={t.nav.label}>
          <a href={`${base}#work`}>{t.nav.work}</a>
          <a href={`${base}#about`}>{t.nav.about}</a>
          <a href={`${base}#contact`}>{t.nav.contact}</a>
          <div className="site-nav__tools">
            <a
              className="lang-switch"
              href={alternate ?? homePath[other]}
              hrefLang={other}
              lang={other}
              aria-label={t.langSwitch.label}
              title={t.langSwitch.label}
            >
              <Flag country={other} className="lang-switch__flag" />
            </a>
            <ThemeToggle lang={lang} />
          </div>
        </nav>
      </div>
    </header>
  );
}
