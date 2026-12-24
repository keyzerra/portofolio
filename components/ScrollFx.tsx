"use client";

import { useEffect } from "react";

// Settle every finite animation and transition under el at its end state.
function finishAll(el: HTMLElement) {
  for (const a of el.getAnimations({ subtree: true })) {
    if (Number.isFinite(a.effect?.getComputedTiming().endTime)) a.finish();
  }
}

// Reveals [data-reveal] elements once on scroll and marks the nav link of the
// section crossing the middle of the viewport with aria-current.
//
// Switching language loads the other page, so it would replay every entrance.
// The switch click stores the scroll position (see RootDocument); the other page comes back to it
// and shows what is already on screen in its finished state (the hero's own
// entrance is skipped in CSS, via html[data-instant]).
export default function ScrollFx() {
  useEffect(() => {
    let instant = false;
    try {
      const saved = sessionStorage.getItem("kz-switch");
      if (saved !== null) {
        sessionStorage.removeItem("kz-switch");
        instant = true;
        scrollTo({ top: Number(saved) || 0, behavior: "instant" });
      }
    } catch {}

    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const reveal = () => els.forEach((el) => (el.dataset.shown = "true"));

    if (!("IntersectionObserver" in window)) {
      reveal();
      return;
    }

    const revealIo = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // 10% of a short block, or 100px of a tall one (a long README on mobile
          // would otherwise leave a blank gap before 10% of it is on screen)
          if (
            entry.isIntersecting &&
            (entry.intersectionRatio >= 0.1 || entry.intersectionRect.height >= 100)
          ) {
            const el = entry.target as HTMLElement;
            el.dataset.shown = "true";
            // first batch after a language switch: already on screen, no replay
            if (instant) finishAll(el);
            revealIo.unobserve(el);
          }
        }
        instant = false;
      },
      { rootMargin: "0px 0px -8% 0px", threshold: [0, 0.02, 0.04, 0.06, 0.08, 0.1] },
    );
    els.forEach((el) => revealIo.observe(el));

    const links = new Map(
      [...document.querySelectorAll<HTMLAnchorElement>(".site-nav a[href^='#']")].map(
        (a) => [a.hash.slice(1), a] as const,
      ),
    );
    const sections = [...links.keys()]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    const navIo = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const link = links.get(entry.target.id);
          if (!link) continue;
          if (entry.isIntersecting) {
            links.forEach((a) => a.removeAttribute("aria-current"));
            link.setAttribute("aria-current", "location");
          } else if (link.getAttribute("aria-current")) {
            link.removeAttribute("aria-current");
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((el) => navIo.observe(el));

    // Short trailing sections (Contact) never reach the middle band; pin the
    // last link once the page hits bottom.
    const onScroll = () => {
      if (innerHeight + scrollY < document.documentElement.scrollHeight - 2) return;
      const last = sections[sections.length - 1];
      const lastLink = last && links.get(last.id);
      if (!lastLink) return;
      links.forEach((a) => a.removeAttribute("aria-current"));
      lastLink.setAttribute("aria-current", "location");
    };
    addEventListener("scroll", onScroll, { passive: true });

    return () => {
      revealIo.disconnect();
      navIo.disconnect();
      removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
