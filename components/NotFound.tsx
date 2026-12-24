import { K_PATHS, K_WAVE } from "@/lib/kMark";

// Bilingual copy; CSS shows the half that matches <html lang>.
function T({ en, id }: { en: React.ReactNode; id: React.ReactNode }) {
  return (
    <>
      <span data-l="en">{en}</span>
      <span data-l="id">{id}</span>
    </>
  );
}

const arrow = (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d="M14 8H2M6.5 3.5 2 8l4.5 4.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

function HomeLink({ href, label }: { href: string; label: string }) {
  return (
    <a className="hero-cta hero-cta--back" href={href}>
      <span className="hero-cta__icon" />
      <span className="hero-cta__label">{label}</span>
      <span className="hero-cta__flood" aria-hidden="true">
        <span className="hero-cta__icon">{arrow}</span>
        <span className="hero-cta__label">{label}</span>
      </span>
    </a>
  );
}

// 404: the K "glass" drains on arrival, leaving a little water sloshing at the
// bottom, above the code and a way back home.
export default function NotFound() {
  return (
    <main className="nf">
      <a className="nf__brand" href="/" aria-label="Keyzerra">
        <svg viewBox="0 0 282 352" aria-hidden="true">
          {K_PATHS.map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
      </a>

      <div className="nf__body">
        <span className="nf__mark" aria-hidden="true">
          <svg viewBox="0 0 282 352">
            <defs>
              <clipPath id="nf-water-back">
                <path className="nf-wave nf-wave--back" d={K_WAVE} />
              </clipPath>
              <clipPath id="nf-water-front">
                <path className="nf-wave nf-wave--front" d={K_WAVE} />
              </clipPath>
            </defs>
            <g className="nf__mark-ghost">
              {K_PATHS.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
            <g className="nf__mark-fill nf__mark-fill--back" clipPath="url(#nf-water-back)">
              {K_PATHS.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
            <g className="nf__mark-fill" clipPath="url(#nf-water-front)">
              {K_PATHS.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
          </svg>
        </span>

        <p className="nf__code">404</p>
        <h1 className="nf__title">
          <T en="This page has drained away." id="Halaman ini sudah surut." />
        </h1>
        <p className="nf__text">
          <T
            en="The link may be broken, or the page has moved. Head back to the start and pick up from there."
            id="Tautannya mungkin rusak, atau halamannya sudah dipindah. Kembali ke awal dan lanjutkan dari sana."
          />
        </p>
        <div className="nf__actions">
          <span data-l="en">
            <HomeLink href="/" label="Back to home" />
          </span>
          <span data-l="id">
            <HomeLink href="/id/" label="Kembali ke beranda" />
          </span>
        </div>
      </div>
    </main>
  );
}
