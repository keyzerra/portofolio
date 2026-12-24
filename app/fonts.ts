import localFont from "next/font/local";

export const outfit = localFont({
  src: [
    { path: "./fonts/outfit-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/outfit-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-outfit",
  display: "swap",
});

// handwriting for the chalk-style hint next to the About photo
export const caveat = localFont({
  src: [{ path: "./fonts/caveat-500.woff2", weight: "500", style: "normal" }],
  variable: "--font-hand",
  display: "swap",
});
