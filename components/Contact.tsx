"use client";

import { useEffect, useState } from "react";
import RevealWords from "./RevealWords";
import { dict, type Lang } from "@/lib/i18n";

// ponytail: two phases so the leave transition can run; key remounts the toast timer on repeat submits.
type Toast = { n: number; leaving: boolean } | null;

export default function Contact({ lang }: { lang: Lang }) {
  const t = dict[lang].contact;
  const [toast, setToast] = useState<Toast>(null);
  // bumps on each valid send; keys the icon so the fly-off replays every time
  const [sent, setSent] = useState(0);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(
      () => setToast((cur) => cur && (cur.leaving ? null : { ...cur, leaving: true })),
      toast.leaving ? 300 : 4700,
    );
    return () => clearTimeout(t);
  }, [toast]);

  const showError = () => setToast((cur) => ({ n: (cur?.n ?? 0) + 1, leaving: false }));
  const clearError = () => setToast((cur) => (cur && !cur.leaving ? { ...cur, leaving: true } : cur));

  return (
    <section className="contact" id="contact">
      <div className="wrap contact__inner">
        <div className="contact__content">
          <h2 className="contact__title">
            <RevealWords text={t.title} />
          </h2>
          {/* ponytail: static export has no backend; mailto handoff. Swap action for a form endpoint when one exists. */}
          <form
            className="contact__form"
            data-reveal
            style={{ "--i": 1 } as React.CSSProperties}
            action="mailto:hello@keyzerra.com"
            method="post"
            encType="text/plain"
            noValidate
            onSubmit={(e) => {
              const value = String(new FormData(e.currentTarget).get("message") ?? "").trim();
              if (!value) {
                e.preventDefault();
                showError();
                e.currentTarget.querySelector<HTMLInputElement>("#contact-message")?.focus();
                if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
                  e.currentTarget.querySelector(".contact__field")?.animate(
                    [0, -6, 6, -4, 4, -2, 0].map((x) => ({ translate: `${x}px 0` })),
                    { duration: 420, easing: "ease-out" },
                  );
                }
              } else {
                setSent((n) => n + 1);
              }
            }}
          >
            <label className="visually-hidden" htmlFor="contact-message">
              {t.label}
            </label>
            <div className="contact__field">
              <input
                id="contact-message"
                name="message"
                type="text"
                placeholder={t.placeholder}
                required
                aria-invalid={toast && !toast.leaving ? true : undefined}
                aria-describedby={toast && !toast.leaving ? "contact-error" : undefined}
                onInput={clearError}
              />
            </div>
            <button type="submit" aria-label={t.send}>
              <span
                key={sent}
                className={sent ? "contact__send-icon contact__send-icon--sent" : "contact__send-icon"}
                aria-hidden="true"
              />
            </button>
          </form>
          {toast && (
            <p
              key={toast.n}
              className="contact__error"
              id="contact-error"
              role="alert"
              data-leaving={toast.leaving || undefined}
            >
              <svg className="contact__error-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.5" />
                <path d="M8 4.75v3.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="8" cy="11" r="0.9" fill="currentColor" />
              </svg>
              {t.error}
            </p>
          )}
          <p className="contact__direct" data-reveal style={{ "--i": 2 } as React.CSSProperties}>
            {t.direct}{" "}
            <a href="mailto:hello@keyzerra.com">hello@keyzerra.com</a>
          </p>
        </div>
      </div>
    </section>
  );
}
