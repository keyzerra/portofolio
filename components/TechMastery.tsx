"use client";

import { useEffect, useRef, useState } from "react";
import { stack } from "@/lib/data";
import RevealWords from "./RevealWords";

// Items enter as a diagonal sweep across the grid (row + column), so the 3x3
// reads as one wave rather than a left-to-right list. Desktop is 3 columns,
// tablet/mobile 2 (see .mastery-list in globals.css).
const diag = (i: number, cols: number) => Math.floor(i / cols) + (i % cols);
const SWEEP_STEP = 120; // ms per diagonal, matches --d in CSS
const FILL_OFFSET = 250; // bar starts once its item has popped in
import { dict, type Lang } from "@/lib/i18n";

export default function TechMastery({ lang }: { lang: Lang }) {
  const t = dict[lang].mastery;
  const ref = useRef<HTMLUListElement>(null);
  const [shown, setShown] = useState(false);
  const [pcts, setPcts] = useState(() => stack.map(() => 0));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Count each percentage up over the same 1.3s and diagonal delay as its bar fill.
  useEffect(() => {
    if (!shown) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dur = 1300;
    const cols = matchMedia("(max-width: 860px)").matches ? 2 : 3;
    const delays = stack.map((_, i) => FILL_OFFSET + diag(i, cols) * SWEEP_STEP);
    const start = performance.now();
    const total = dur + Math.max(...delays);
    let raf = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      setPcts(
        stack.map((tech, i) => {
          const ti = reduced ? 1 : Math.min(1, Math.max(0, (elapsed - delays[i]) / dur));
          const e = reduced || ti >= 1 ? 1 : 1 - Math.pow(1 - ti, 3);
          return Math.round(tech.level * e);
        }),
      );
      // Keep animating until the last staggered item finishes.
      if (!reduced && elapsed < total)
        raf = requestAnimationFrame(tick);
    };
    if (reduced) tick(start);
    else raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [shown]);

  return (
    <section className="mastery wrap" id="stack">
      <div className="section-head">
        <h2 className="section-head__title">
          <RevealWords text={t.title} />
        </h2>
      </div>
      <ul className="mastery-list" role="list" ref={ref} data-shown={shown}>
        {stack.map((tech, i) => (
          <li
            key={tech.name}
            className="mastery-item"
            data-reveal
            style={{ "--d3": diag(i, 3), "--d2": diag(i, 2) } as React.CSSProperties}
          >
            <span
              className="mastery-item__icon"
              style={
                { "--icon": `url("/tech/${tech.icon}.svg")` } as React.CSSProperties
              }
              aria-hidden="true"
            />
            <span className="mastery-item__name">{tech.name}</span>
            <span
              className="mastery-item__bar"
              role="progressbar"
              aria-label={t.proficiency(tech.name)}
              aria-valuenow={tech.level}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <span
                className="mastery-item__fill"
                style={{ width: shown ? `${tech.level}%` : "0%" }}
              />
            </span>
            <span className="mastery-item__pct">{pcts[i]}%</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
