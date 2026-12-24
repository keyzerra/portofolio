import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

/**
 * A project's README as GitHub renders it (see scripts/sync-readmes.mjs), or null
 * if not synced. Shown as plain reading: GitHub's heading permalinks are dropped
 * and every other link is unwrapped to its text or image; the page's own
 * "View on GitHub" button is the way to the repository.
 */
export function readme(slug: string): string | null {
  const file = path.join(process.cwd(), "content", "readme", `${slug}.html`);
  if (!existsSync(file)) return null;
  return readFileSync(file, "utf8")
    .replace(/<a\b[^>]*\bclass="anchor"[^>]*>[\s\S]*?<\/a>/g, "")
    .replace(/<a\b[^>]*>/g, "")
    .replace(/<\/a>/g, "");
}
