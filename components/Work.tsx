"use client";

import { useRef, useState } from "react";
import { projects } from "@/lib/data";
import RevealWords from "./RevealWords";
import { dict, projectPath, type Lang } from "@/lib/i18n";

/** projects shown at first, and added per "Load more" click */
const PAGE = 4;

// Each thumbnail opens the project's own page (no popup), so every project
// has a URL that can be shared and indexed. Only the first PAGE show at first;
// the rest stay in the HTML (hidden) so crawlers still find their links, and
// ScrollFx already observes them for the reveal once they are unhidden.
export default function Work({ lang }: { lang: Lang }) {
  const t = dict[lang].work;
  const [shown, setShown] = useState(PAGE);
  const listRef = useRef<HTMLOListElement>(null);

  function loadMore() {
    const first = shown;
    setShown(shown + PAGE);
    // move focus to the first newly shown project so keyboard users land on it
    requestAnimationFrame(() => {
      listRef.current?.querySelectorAll<HTMLAnchorElement>(".work-thumb")[first]?.focus({ preventScroll: true });
    });
  }
  return (
    <section className="work wrap" id="work">
      <div className="section-head">
        <h2 className="section-head__title">
          <RevealWords text={t.title} />
        </h2>
      </div>

      <ol className="work-list" role="list" ref={listRef}>
        {projects.map((project, i) => (
          <li
            key={project.slug}
            data-reveal
            hidden={i >= shown}
            style={{ "--i": i % PAGE } as React.CSSProperties}
          >
            <a
              className="work-thumb"
              href={projectPath(lang, project.slug)}
              aria-label={t.details(project.title)}
            >
              <span className="work-thumb__preview">
                {project.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={project.image}
                    alt={dict[lang].project.preview(project.title)}
                    width={1280}
                    height={800}
                    loading="lazy"
                  />
                ) : (
                  <span className="work-thumb__empty" aria-hidden="true">
                    <span className="work-thumb__mark" />
                  </span>
                )}
                <span className="work-thumb__caption" aria-hidden="true">
                  {project.title} <span className="work-thumb__arrow">↗</span>
                </span>
              </span>
            </a>
          </li>
        ))}
      </ol>

      {shown < projects.length && (
        <div className="work-more">
          {/* same flooding button as the hero; the arrow points down to the new rows */}
          <button type="button" className="hero-cta" onClick={loadMore}>
            <span className="hero-cta__label">{t.more}</span>
            <span className="hero-cta__icon" />
            <span className="hero-cta__flood" aria-hidden="true">
              <span className="hero-cta__label">{t.more}</span>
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
          </button>
        </div>
      )}
    </section>
  );
}
