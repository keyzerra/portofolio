import type { Lang } from "@/lib/i18n";

// Round-cropped flag: Indonesia for "id", the United Kingdom for "en".
export default function Flag({ country, className }: { country: Lang; className?: string }) {
  return (
    <svg
      className={className ? `flag ${className}` : "flag"}
      viewBox={country === "id" ? "0 0 30 20" : "15 0 30 30"}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {country === "id" ? (
        <>
          <rect width="30" height="10" fill="#CE1126" />
          <rect y="10" width="30" height="10" fill="#fff" />
        </>
      ) : (
        <>
          <clipPath id="uk-t">
            <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
          </clipPath>
          <rect width="60" height="30" fill="#012169" />
          <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
          <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#uk-t)" stroke="#C8102E" strokeWidth="4" />
          <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
          <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
        </>
      )}
    </svg>
  );
}
