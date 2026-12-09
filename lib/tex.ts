import katex from "katex";
import type { Section } from "@/content/types";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const unescape = (s: string) =>
  s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");

/** Render every \( \) and \[ \] in an HTML string to KaTeX markup, and prefix internal links with the base path. */
export function tex(html: string): string {
  return html
    .replace(/\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)/g, (_, display: string | undefined, inline: string | undefined) => {
      const src = unescape(display ?? inline ?? "");
      const out = katex.renderToString(src, { displayMode: display !== undefined, throwOnError: false, strict: "ignore" });
      return display !== undefined ? `<div class="math-display">${out}</div>` : out;
    })
    .replace(/href="\/(?!\/)/g, `href="${BASE}/`);
}

/** Plain text for card summaries. */
export const plain = (html: string) => unescape(html.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();

// Section rendering (with translations) lives in lib/render.ts, which is server-only.


export const problemIds = (s: Section) =>
  s.blocks.flatMap((b) => (b.type === "practice" ? b.items.map((p) => p.id) : []));
