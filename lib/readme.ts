import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

/**
 * A project's README as GitHub renders it (see scripts/sync-readmes.mjs), or null
 * if not synced. Shown as plain reading: GitHub's heading permalinks are dropped
 * and every other link is unwrapped to its text or image; the page's own
 * "View on GitHub" button is the way to the repository.
 *
 * Headings move down one level (h1 → h2, ..., h5 → h6) so the page keeps a
 * single <h1>, the project title. Each keeps its original level as an md-hN
 * class, which the styles use so the README still looks as it does on GitHub.
 */
export function readme(slug: string): string | null {
  const file = path.join(process.cwd(), "content", "readme", `${slug}.html`);
  if (!existsSync(file)) return null;
  return readFileSync(file, "utf8")
    .replace(/<a\b[^>]*\bclass="anchor"[^>]*>[\s\S]*?<\/a>/g, "")
    .replace(/<a\b[^>]*>/g, "")
    .replace(/<\/a>/g, "")
    .replace(/<(\/?)h([1-6])\b([^>]*)>/g, (_, close: string, n: string, attrs: string) => {
      const level = Math.min(Number(n) + 1, 6);
      if (close) return `</h${level}>`;
      const tagged = /\bclass="/.test(attrs)
        ? attrs.replace(/\bclass="/, `class="md-h${n} `)
        : `${attrs} class="md-h${n}"`;
      return `<h${level}${tagged}>`;
    });
}
