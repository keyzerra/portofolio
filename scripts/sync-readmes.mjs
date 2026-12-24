// Copies each project's README, as GitHub renders it, into content/readme/<slug>.html
// so the project pages show it word for word without fetching anything at build time.
//
//   npm run sync-readme             (set GITHUB_TOKEN to lift the 60 requests/hour limit)
//
// GitHub's HTML is already sanitised (no scripts). Only links are rewritten:
// relative images and files point back at the repository, and in-page anchors
// point at GitHub's "user-content-" heading ids.

import { mkdir, writeFile } from "node:fs/promises";
import { projects } from "../lib/data.ts";

const OUT = new URL("../content/readme/", import.meta.url);
const headers = {
  "User-Agent": "keyzerra-portfolio-readme-sync",
  ...(process.env.GITHUB_TOKEN && { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }),
};

async function get(url, accept) {
  const res = await fetch(url, { headers: { ...headers, Accept: accept } });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return res;
}

function rewrite(html, owner, repo, branch) {
  // keep only the README itself, without GitHub's <div id="readme"><article> wrapper
  const start = html.indexOf(">", html.indexOf("<article")) + 1;
  const end = html.lastIndexOf("</article>");
  const body = start > 0 && end > start ? html.slice(start, end) : html;

  // (?<![\w-]) skips data-canonical-src and similar attributes
  return body.replace(/(?<![\w-])(href|src)="([^"]*)"/g, (whole, attr, url) => {
    if (url === "#" || url.startsWith("#user-content-")) return whole;
    if (url.startsWith("#")) return `${attr}="#user-content-${url.slice(1)}"`;
    if (/^[a-z][a-z0-9+.-]*:/i.test(url) || url.startsWith("//")) return whole;
    if (url.startsWith("/")) return `${attr}="https://github.com${url}"`;
    const path = url.replace(/^\.\//, "");
    return attr === "src"
      ? `src="https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${path}"`
      : `href="https://github.com/${owner}/${repo}/blob/${branch}/${path}"`;
  });
}

await mkdir(OUT, { recursive: true });

for (const project of projects) {
  if (!project.repo) continue;
  const [owner, repo] = new URL(project.repo).pathname.split("/").filter(Boolean);
  const api = `https://api.github.com/repos/${owner}/${repo}`;
  const { default_branch: branch } = await (await get(api, "application/vnd.github+json")).json();
  const html = await (await get(`${api}/readme`, "application/vnd.github.html")).text();
  const note = `<!-- README of ${project.repo} (${branch}), synced by scripts/sync-readmes.mjs. Do not edit by hand. -->\n`;
  await writeFile(new URL(`${project.slug}.html`, OUT), note + rewrite(html, owner, repo, branch).trim() + "\n");
  console.log(`✓ ${project.slug} ← ${owner}/${repo}@${branch}`);
}
