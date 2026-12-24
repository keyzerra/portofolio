"use client";

import { useEffect } from "react";

// The K's wave period in its 282-wide viewBox (see K_WAVE).
const WAVE_PERIOD = 70.5;
// k-rise / text-fill timing: cubic-bezier(0.4, 0.25, 0.6, 0.85), 3.2s from 2.6s
const RISE_DELAY = 2.6;
const RISE_DURATION = 3.2;

// time (s) at which the eased rise reaches progress p (0..1)
function riseTime(p: number) {
  const b = (u: number, a: number, c: number) => 3 * a * u * (1 - u) ** 2 + 3 * c * u * u * (1 - u) + u ** 3;
  let u = 0;
  while (u < 1 && b(u, 0.25, 0.85) < p) u += 0.005;
  return RISE_DELAY + RISE_DURATION * b(Math.min(u, 1), 0.4, 0.6);
}

// The emphasised headline words fill on the same clock as the K (start, end,
// easing). This measures each word's glyphs so the water runs from just under
// them (empty) to just over them (full), gives the wave the K's on-screen size,
// and times the highlight to the end of the fill.
export default function HeroWater() {
  useEffect(() => {
    const svg = document.querySelector<SVGSVGElement>(".hero__mark svg");
    const words = document.querySelectorAll<HTMLElement>(".hero-word--em");
    if (!svg || !words.length) return;

    const ctx = document.createElement("canvas").getContext("2d");

    const sync = () => {
      const scale = svg.getBoundingClientRect().width / 282;
      // the K's wave swings 6 units either side of its mean line
      const swing = 6 * scale;
      words.forEach((word) => {
        const inner = word.firstElementChild as HTMLElement | null;
        if (!inner || !ctx) return;
        const cs = getComputedStyle(inner);
        const fontSize = parseFloat(cs.fontSize);
        ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
        const m = ctx.measureText(inner.textContent ?? "");
        // where the glyphs actually sit inside the inline-block's line box
        const lineHeight = parseFloat(cs.lineHeight) || fontSize * 1.2;
        const baseline =
          (lineHeight - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent;
        const glyphTop = baseline - m.actualBoundingBoxAscent;
        const glyphBottom = baseline + m.actualBoundingBoxDescent;

        // start with the crests just under the glyphs, end with the troughs just over
        // them: the same empty-to-full span the K's water covers. The margin keeps a
        // sub-pixel sliver of water off the baseline while the words rise in.
        const margin = Math.max(4, fontSize * 0.05);
        const from = glyphBottom + swing + margin;
        const to = glyphTop - swing - margin;
        inner.style.setProperty("--wave-len", `${WAVE_PERIOD * scale}px`);
        inner.style.setProperty("--fill-from", `${from}px`);
        inner.style.setProperty("--fill-to", `${to}px`);

        // the highlight sweeps the moment the troughs clear the tallest glyph
        if (word.classList.contains("hero-word--mark")) {
          const p = (from - (glyphTop - swing)) / (from - to);
          word.style.setProperty("--mark-delay", `${riseTime(p).toFixed(2)}s`);
        }
      });
    };

    sync();
    // re-measure once Outfit has loaded, in case the fallback font was measured
    document.fonts?.ready.then(sync);
    addEventListener("resize", sync);
    return () => removeEventListener("resize", sync);
  }, []);

  return null;
}
