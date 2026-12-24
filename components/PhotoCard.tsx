"use client";

import { useState } from "react";
import { profile } from "@/lib/data";
import Flag from "./Flag";
import { dict, type Lang } from "@/lib/i18n";
import { K_PATHS } from "@/lib/kMark";

// Backdrop drawn in a 400×500 box (the card's 4:5). Wave: period 120 with a tall
// swing so a crest reads even across the narrow K stem; wide enough to slide a full
// period either way. The water line is baked into the path (y = level): a CSS
// translate on a clipPath child isn't honoured, and the CSS transform used for the
// slosh would override a transform attribute.
const crest = (level: number) => {
  let d = `M-240 ${level}`;
  for (let x = -240; x < 640; x += 60)
    d += ` Q${x + 30} ${level + ((x / 60) % 2 === 0 ? -26 : 26)} ${x + 60} ${level}`;
  return d;
};
const wave = (level: number) => `${crest(level)} V500 H-240 Z`;
// the K spans y 20–495, so it is half full at y 260
const WAVE_FRONT = wave(260);
const WAVE_BACK = wave(248);
const CREST_FRONT = crest(260);

// K nearly as big as the card, so its stem and legs reach past the portrait.
// The transform sits on each path so the same shapes also work inside a clipPath.
const K_TRANSFORM = "translate(10 20) scale(1.35)";
function Mark() {
  return (
    <>
      {K_PATHS.map((d) => (
        <path key={d} d={d} transform={K_TRANSFORM} />
      ))}
    </>
  );
}

// Decorative barcode for the ID badge, derived from the badge code so it never
// changes between renders: each character sets a bar width and the gap after it.
const ID_CODE = "KZ-FE-2026";
const BARCODE = (() => {
  const bars: [number, number][] = [];
  let x = 0;
  for (const ch of `*${ID_CODE}*${ID_CODE}*`) {
    const c = ch.charCodeAt(0);
    for (const w of [1 + (c % 3), 1 + ((c >> 2) % 2), 1 + ((c >> 3) % 3)]) {
      bars.push([x, w]);
      x += w + 1 + ((c + w) % 2);
    }
  }
  return { bars, width: x };
})();

// The About photo flips over on hover (or keyboard focus) to a contact card.
// Touch screens have no hover, so a tap toggles it instead.
export default function PhotoCard({ lang }: { lang: Lang }) {
  const t = dict[lang].about;
  const [flipped, setFlipped] = useState(false);
  const { card } = profile;
  const location = profile.facts.find((f) => f.flag);

  return (
    <div className="about__photo-wrap">
      <div className="about__photo" data-reveal>
        <div
          className="about__card"
          data-flipped={flipped || undefined}
          role="group"
          aria-label={t.card}
          tabIndex={0}
          onPointerUp={(e) => {
            if (e.pointerType === "mouse" || (e.target as HTMLElement).closest("a")) return;
            setFlipped((f) => !f);
          }}
        >
          <div className="about__card-face about__card-front">
            {/* backdrop: a fading grid and a big K holding idle water a quarter of the way up */}
            <svg className="about__backdrop" viewBox="0 0 400 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
              <defs>
                <pattern id="pc-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M40 0H0V40" fill="none" stroke="currentColor" strokeWidth="1" />
                </pattern>
                <linearGradient id="pc-fade" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#fff" stopOpacity="0" />
                  <stop offset="1" stopColor="#fff" stopOpacity="1" />
                </linearGradient>
                <mask id="pc-grid-mask">
                  <rect width="400" height="500" fill="url(#pc-fade)" />
                </mask>
                <clipPath id="pc-water-back">
                  <path className="about__wave about__wave--back" d={WAVE_BACK} />
                </clipPath>
                <clipPath id="pc-water">
                  <path className="about__wave about__wave--front" d={WAVE_FRONT} />
                </clipPath>
                <clipPath id="pc-k">
                  <Mark />
                </clipPath>
              </defs>
              <rect className="about__backdrop-grid" width="400" height="500" fill="url(#pc-grid)" mask="url(#pc-grid-mask)" />
              {/* the K is the glass: water fills only its bottom quarter */}
              <g className="about__backdrop-k">
                <Mark />
              </g>
              <g className="about__backdrop-k about__backdrop-k--wet-back" clipPath="url(#pc-water-back)">
                <Mark />
              </g>
              <g className="about__backdrop-k about__backdrop-k--wet" clipPath="url(#pc-water)">
                <Mark />
              </g>
              {/* bright line along the water surface, only where it crosses the K */}
              <g clipPath="url(#pc-k)">
                <path className="about__wave about__wave--front about__crest" d={CREST_FRONT} />
              </g>
            </svg>
            {profile.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={profile.photo}
                alt={`${profile.fullName}, ${profile.role[lang]}`}
                width={800}
                height={1000}
                loading="lazy"
              />
            ) : (
              <span className="about__photo-mark" aria-hidden="true" />
            )}
          </div>

          <div className="about__card-face about__card-back">
            {/* styled as an ID badge: lanyard slot, brand header, photo + name, details,
                and a barcode footer */}
            <span className="about__id-slot" aria-hidden="true" />
            <span className="about__card-mark" aria-hidden="true" />

            <div className="about__id-head">
              <span className="about__id-brand">
                <span className="about__id-logo" aria-hidden="true" />
                Keyzerra
              </span>
            </div>

            <div className="about__id-person">
              <span className="about__id-photo" aria-hidden="true">
                {profile.photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={profile.photo} alt={profile.fullName} width={800} height={1000} loading="lazy" />
                )}
              </span>
              <div className="about__id-who">
                <p className="about__id-name">{profile.fullName}</p>
                <p className="about__id-role">{profile.role[lang]}</p>
                <p className="about__id-status">
                  <span className="about__card-dot" aria-hidden="true" />
                  {card.status[lang]}
                </p>
              </div>
            </div>

            <dl className="about__card-list">
              <div>
                <dt>{t.phone}</dt>
                <dd>
                  {card.phone.href ? <a href={card.phone.href}>{card.phone.display}</a> : card.phone.display}
                </dd>
              </div>
              {location && (
                <div>
                  <dt>{t.location}</dt>
                  <dd>
                    {location.flag && <Flag country={location.flag} className="about__flag" />}
                    {location.value[lang]}
                  </dd>
                </div>
              )}
              <div className="about__id-wide">
                <dt>{t.email}</dt>
                <dd>
                  <a href={`mailto:${card.email}`}>{card.email}</a>
                </dd>
              </div>
              <div>
                <dt>{t.timezone}</dt>
                <dd>{card.timezone[lang]}</dd>
              </div>
            </dl>

            <div className="about__id-foot" aria-hidden="true">
              <svg className="about__id-barcode" viewBox={`0 0 ${BARCODE.width} 10`} preserveAspectRatio="none">
                {BARCODE.bars.map(([x, w]) => (
                  <rect key={x} x={x} width={w} height="10" />
                ))}
              </svg>
              <span className="about__id-code">{ID_CODE}</span>
            </div>
          </div>
        </div>
      </div>

      {/* chalk-style nudge pointing at the photo */}
      <p className="about__hint" aria-hidden="true" data-reveal>
        <span className="about__hint-text">
          <span className="about__hint-hover">{t.hintHover}</span>
          <span className="about__hint-tap">{t.hintTap}</span>
        </span>
        <svg className="about__hint-arrow" viewBox="0 0 80 60" fill="none">
          <path pathLength={1} d="M70 6C58 4 36 10 26 26S14 48 8 52" />
          <path pathLength={1} d="M5 40C6 45 7 49 8 53C12 51 17 50 21 50" />
        </svg>
      </p>
    </div>
  );
}
