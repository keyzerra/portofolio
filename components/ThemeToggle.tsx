"use client";

import { useEffect, useState } from "react";
import { dict, type Lang } from "@/lib/i18n";

type Theme = "light" | "dark";

export default function ThemeToggle({ lang }: { lang: Lang }) {
  const t = dict[lang].theme;
  const [theme, setTheme] = useState<Theme | null>(null);
  const [anim, setAnim] = useState(false);

  useEffect(() => {
    const stored = document.documentElement.dataset.theme;
    setTheme(
      stored === "dark" || stored === "light"
        ? stored
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light",
    );
  }, []);

  function toggle(e: React.MouseEvent<HTMLButtonElement>) {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    const apply = () => {
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {}
    };
    setAnim(true);
    setTheme(next);

    const start = (
      document as Document & {
        startViewTransition?: (cb: () => void) => void;
      }
    ).startViewTransition;
    if (!start || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply();
      return;
    }

    // circular reveal from the button centre; radius reaches the farthest corner
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );
    root.style.setProperty("--vt-x", `${x}px`);
    root.style.setProperty("--vt-y", `${y}px`);
    root.style.setProperty("--vt-r", `${radius}px`);
    start.call(document, apply);
  }

  const label =
    theme === "dark"
      ? t.toLight
      : theme === "light"
        ? t.toDark
        : t.toggle;

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      onAnimationEnd={() => setAnim(false)}
      data-anim={anim}
      aria-label={label}
      title={label}
    >
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
        {theme === "dark" ? (
          <>
            <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" />
            <path
              d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M12.6 3.4l-1.1 1.1M4.5 11.5l-1.1 1.1"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </>
        ) : (
          <path
            d="M13.5 9.6A5.8 5.8 0 0 1 6.4 2.5a5.8 5.8 0 1 0 7.1 7.1Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        )}
      </svg>
    </button>
  );
}
