<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/logo-dark.svg">
  <img src=".github/readme/logo-light.svg" alt="Keyzerra" width="260">
</picture>

<h3>Interfaces that feel fast and considered.</h3>

The personal portfolio of **Sayyid Dzaky Farhan**, a frontend developer from Garut, Indonesia,<br>
working under the name Keyzerra. Bilingual, light and dark, and fully static.

![Next.js 16](https://img.shields.io/badge/Next.js-16-1D3C3A?style=flat-square&logo=nextdotjs&logoColor=E8E6DC)
![React 19](https://img.shields.io/badge/React-19-1D3C3A?style=flat-square&logo=react&logoColor=E8E6DC)
![TypeScript 7](https://img.shields.io/badge/TypeScript-7-1D3C3A?style=flat-square&logo=typescript&logoColor=E8E6DC)
![Static export](https://img.shields.io/badge/output-static%20HTML-46605D?style=flat-square)
![No CSS framework](https://img.shields.io/badge/CSS-hand%20written-46605D?style=flat-square&logo=css&logoColor=E8E6DC)

**[Highlights](#-highlights)** · **[Screenshots](#-screenshots)** · **[Getting started](#-getting-started)** · **[Structure](#-structure)** · **[Editing](#-editing-content)** · **[Brand](#-brand)**

</div>

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/home-dark.webp">
  <img src=".github/readme/home-light.webp" alt="Keyzerra portfolio: the home page hero">
</picture>

---

## ✨ Highlights

| | |
| --- | --- |
| 🌐 **Two languages** | English at `/`, Bahasa Indonesia at `/id/`. Each language has its own static HTML with the right `lang`, and switching keeps your scroll position without replaying animations. |
| 🌗 **Light and dark** | Follows the system setting, remembers a manual choice, and never flashes the wrong theme on load. |
| 💧 **Liquid motion** | The K logo draws itself, then fills with water that idles and rises on hover. Sections reveal on scroll. Everything calms down under `prefers-reduced-motion`. |
| 📁 **Repository-style project pages** | Each project reads like its GitHub repository: tabs, a file list, the preview, the stack, and the repository's own README, synced from GitHub. |
| 🪪 **Flip-over contact card** | The About photo turns into an ID badge with phone, email, location and time zone. |
| 🔎 **SEO built in** | Per-page titles and descriptions, canonical and `hreflang` links, Open Graph images, JSON-LD, `sitemap.xml` and `robots.txt`, all generated at build time. |
| ⚡ **No server** | `output: "export"` produces plain HTML, CSS and a little JavaScript that any static host can serve. |

## 📸 Screenshots

<table>
  <tr>
    <th width="72%">Project page</th>
    <th>On a phone</th>
  </tr>
  <tr>
    <td valign="top"><img src=".github/readme/project-light.webp" alt="The KeyRouter project page, laid out like a GitHub repository"></td>
    <td valign="top">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset=".github/readme/mobile-dark.webp">
        <img src=".github/readme/mobile-light.webp" alt="The Indonesian home page on a phone">
      </picture>
    </td>
  </tr>
</table>

## 🧰 Tech stack

| | |
| --- | --- |
| **Framework** | [Next.js 16](https://nextjs.org) (App Router, Turbopack) with `output: "export"` |
| **UI** | [React 19](https://react.dev) |
| **Language** | [TypeScript 7](https://www.typescriptlang.org) |
| **Styling** | Plain CSS with custom properties and `light-dark()`, no framework |
| **Fonts** | Outfit and Caveat, self-hosted with `next/font/local` |
| **Icons** | [Simple Icons](https://simpleicons.org) (CC0) for the tech stack |

No other runtime dependencies. Visitor stats use Vercel Web Analytics through its plain script tag.

## 🚀 Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev          # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Build the static site into `out/` |
| `npm start` | Serve `out/` locally to check the build |
| `npm run sync-readme` | Copy each project's README from GitHub into `content/readme/` |

> [!TIP]
> `sync-readme` uses the public GitHub API, limited to 60 requests an hour. Set `GITHUB_TOKEN` to lift that limit. Run it again whenever a project's README changes, then rebuild.

## 🗂 Structure

```text
app/
├── (en)/                   English root layout: /, /work/[slug]
├── (id)/                   Indonesian root layout: /id/, /id/work/[slug]
├── global-not-found.tsx    one bilingual 404 for both languages
├── sitemap.ts, robots.ts   generated at build time
└── globals.css             every style, colour and animation
components/                 page sections (Hero, About, Work, ProjectPage, ...)
content/readme/             project READMEs synced from GitHub (generated)
lib/
├── data.ts                 projects, profile, contact card, socials, stack
├── i18n.ts                 interface copy in both languages
└── seo.ts                  site URL, metadata and JSON-LD
public/                     logos, favicons, project previews, tech icons
scripts/sync-readmes.mjs    the README sync
```

## ✏️ Editing content

| What | Where |
| --- | --- |
| Projects, profile, contact card, socials, tech stack | `lib/data.ts` |
| Interface copy, in both languages | `lib/i18n.ts` |
| Site URL, titles, metadata, JSON-LD | `lib/seo.ts` |
| Project READMEs | `npm run sync-readme` (do not edit `content/readme/` by hand) |
| Project preview images (16:10 WebP, 1280×800) | `public/projects/` |
| Tech icons | `public/tech/`, mapped in `techIcon` in `lib/data.ts` |
| Colours, type, spacing, animation | `app/globals.css` |

<details>
<summary><b>Deploying</b></summary>
<br>

- Live at [keyzerra.com](https://keyzerra.com) on Vercel; every push to `main` redeploys.
- `lib/seo.ts`: `SITE_URL` is `https://keyzerra.com`. Change it if the site moves to another domain.
- Visitor stats come from Vercel Web Analytics: no cookies, no extra package. The script is served by Vercel at `/_vercel/insights/script.js`, so it is only added to production builds.

</details>

## 🎨 Brand

Built from the Keyzerra brand kit: palette, Outfit typeface and logo SVGs.

| | Colour | Hex | Use |
| --- | --- | --- | --- |
| ![](https://img.shields.io/badge/-%20%20%20%20-1D3C3A?style=flat-square) | Hijau | `#1D3C3A` | Ink, primary |
| ![](https://img.shields.io/badge/-%20%20%20%20-E8E6DC?style=flat-square) | Krem | `#E8E6DC` | Background |
| ![](https://img.shields.io/badge/-%20%20%20%20-F4F2EA?style=flat-square) | Putih hangat | `#F4F2EA` | Cards |
| ![](https://img.shields.io/badge/-%20%20%20%20-D9D6C8?style=flat-square) | Pasir | `#D9D6C8` | Lines and panels, never text |
| ![](https://img.shields.io/badge/-%20%20%20%20-46605D?style=flat-square) | Hijau kelabu | `#46605D` | Secondary, dark-mode lines |

- Hijau on Krem is 9.5:1 (WCAG AAA). Keep that pairing for text.
- Logo clear space is one K-bar width; minimum 80px tall, 32px for the icon.
- Never retype the wordmark; use the SVGs in `public/logo/`.
- Favicons are the boxed icons from the brand kit, cut from `Ikon-Maskable-512.png` (hijau on the box). Do not use the transparent K.

---

<div align="center">

Designed and built by **[Sayyid Dzaky Farhan](https://github.com/keyzerra)** · Keyzerra

</div>
