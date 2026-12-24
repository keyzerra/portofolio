import { Fragment } from "react";
import { dict, type Lang } from "@/lib/i18n";
import { K_PATHS, K_WAVE } from "@/lib/kMark";
import HeroWater from "./HeroWater";

export default function Hero({ lang }: { lang: Lang }) {
  const t = dict[lang].hero;
  const words = [
    ...t.titleA.split(" ").map((word) => ({ word, emphasis: false })),
    ...t.titleB.split(" ").map((word) => ({ word, emphasis: true })),
  ];
  return (
    <section className="hero" id="top">
      <HeroWater />
      {/* inline so the outline can draw itself, then the fill rises from the bottom */}
      <span className="hero__mark" aria-hidden="true">
        <svg viewBox="0 0 282 352">
          <defs>
            {/* wavy-topped "water" shapes; they rise and slosh sideways to fill the K */}
            <clipPath id="k-water-back">
              <path className="k-wave k-wave--back" d={K_WAVE} />
            </clipPath>
            <clipPath id="k-water-front">
              <path className="k-wave k-wave--front" d={K_WAVE} />
            </clipPath>
          </defs>
          {/* faint full K behind the water, so the empty part still reads once it idles */}
          <g className="hero__mark-ghost">
            <path d={K_PATHS[0]} />
            <path className="hero__mark-dot" d={K_PATHS[1]} />
            <path d={K_PATHS[2]} />
          </g>
          <g className="hero__mark-fill hero__mark-fill--back" clipPath="url(#k-water-back)">
            <path d={K_PATHS[0]} />
            <path className="hero__mark-dot" d={K_PATHS[1]} />
            <path d={K_PATHS[2]} />
          </g>
          <g className="hero__mark-fill" clipPath="url(#k-water-front)">
            <path d={K_PATHS[0]} />
            <path className="hero__mark-dot" d={K_PATHS[1]} />
            <path d={K_PATHS[2]} />
          </g>
          {/* invisible copy of the glyph: the hover target that fills it back up */}
          <g className="hero__mark-hit">
            <path d={K_PATHS[0]} />
            <path className="hero__mark-dot" d={K_PATHS[1]} />
            <path d={K_PATHS[2]} />
          </g>
          <g className="hero__mark-line">
            <path pathLength={1} style={{ "--k": 0 } as React.CSSProperties} d={K_PATHS[0]} />
            <path className="hero__mark-dot" pathLength={1} style={{ "--k": 1 } as React.CSSProperties} d={K_PATHS[1]} />
            <path pathLength={1} style={{ "--k": 2 } as React.CSSProperties} d={K_PATHS[2]} />
          </g>
        </svg>
      </span>
      <div className="wrap hero__content">
        <h1 className="hero__title">
          {words.map(({ word, emphasis }, i) => (
            <Fragment key={i}>
              {/* the outer span clips, the inner one rises into view (and, for the
                  emphasised words, draws as an outline and fills like the K) */}
              <span
                className={
                  "hero-word" +
                  (emphasis ? " hero-word--em" : "") +
                  (i === words.length - 1 ? " hero-word--mark" : "")
                }
              >
                <span
                  style={{ "--w": i } as React.CSSProperties}
                  data-text={emphasis ? word : undefined}
                >
                  {word}
                </span>
              </span>
              {i < words.length - 1 ? " " : null}
            </Fragment>
          ))}
        </h1>
        <p className="hero__lede hero-in" style={{ "--i": 1 } as React.CSSProperties}>
          {t.lede}
        </p>
        <div className="hero__actions hero-in" style={{ "--i": 2 } as React.CSSProperties}>
          {/* the chip is the visible end of an inverted copy of the button; on hover its
              clip opens leftwards so the colours flip exactly where the fill has reached */}
          <a className="hero-cta" href="#work">
            <span className="hero-cta__label">{t.cta}</span>
            <span className="hero-cta__icon" />
            <span className="hero-cta__flood" aria-hidden="true">
              <span className="hero-cta__label">{t.cta}</span>
              <span className="hero-cta__icon">
                <svg viewBox="0 0 16 16" fill="none">
                  <path
                    d="M8 2v12M3.5 9.5 8 14l4.5-4.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
