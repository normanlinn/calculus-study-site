// Build-time rendering of a section in every language: TeX → KaTeX, and each English string paired with its
// Burmese translation (when one exists) so CSS can show English, Burmese or both.
// Server only: it reads content/i18n, which must never reach the browser bundle.
import fs from "node:fs";
import path from "node:path";
import type { Block, Section } from "@/content/types";
import { tex } from "./tex";
import { keyOf } from "./i18n";

type Entry = { en: string; my: string };
let MY: Record<string, string> | null = null;
function table(): Record<string, string> {
  if (MY) return MY;
  MY = {};
  const dir = path.join(process.cwd(), "content/i18n/my");
  for (const f of fs.existsSync(dir) ? fs.readdirSync(dir) : []) {
    if (!f.endsWith(".json") || f.endsWith(".todo.json")) continue;
    const data: Record<string, Entry> = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
    for (const [k, v] of Object.entries(data)) if (v.my?.trim()) MY[k] = v.my;
  }
  return MY;
}

/** Burmese for an English source string, or null. */
export const myOf = (en: string): string | null => (en.trim() ? table()[keyOf(en)] ?? null : null);

const BLOCKY = /<(p|div|ol|ul|li|table|h\d)\b|\\\[/;
/** English and (if translated) Burmese versions of an HTML string, each with its math rendered. */
export function bi(en: string): string {
  const my = myOf(en);
  if (!my) return tex(en);
  const tag = BLOCKY.test(en) || BLOCKY.test(my) ? "div" : "span";
  return `<${tag} class="l-en">${tex(en)}</${tag}><${tag} class="l-my" lang="my">${tex(my)}</${tag}>`;
}
/** Same, for plain text (titles, labels): escaped, no math. */
export function biText(en: string): string {
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const my = myOf(en);
  return my ? `<span class="l-en">${esc(en)}</span><span class="l-my" lang="my">${esc(my)}</span>` : esc(en);
}

function renderBlock(b: Block): Block {
  switch (b.type) {
    case "heading":
      return { ...b, text: biText(b.text) };
    case "prose":
    case "lab":
      return { ...b, html: bi(b.html) };
    case "video":
      return { ...b, summary: bi(b.summary) };
    case "rules":
      return { ...b, items: b.items.map((i) => ({ ...i, html: bi(i.html) })) };
    case "examples":
      return { ...b, items: b.items.map((i) => ({ ...i, label: biText(i.label), html: bi(i.html) })) };
    case "traps":
      return { ...b, items: b.items.map((i) => ({ ...i, title: bi(i.title), html: bi(i.html) })) };
    case "practice":
      return {
        ...b,
        items: b.items.map((p) => ({
          ...p,
          question: bi(p.question),
          reveals: p.reveals.map((r) => ({ ...r, html: bi(r.html) })),
          debug: p.debug?.map((l) => ({
            code: tex(`\\(\\displaystyle ${l.code}\\)`),
            why: bi(l.why),
            watch: l.watch?.map(([n, v]) => [tex(`\\(${n}\\)`), tex(`\\(\\displaystyle ${v}\\)`)] as [string, string]),
          })),
        })),
      };
    case "sheet":
      return { ...b, items: b.items.map((c) => ({ ...c, title: biText(c.title), html: bi(c.html), details: bi(c.details) })) };
    case "flashcards":
      return { ...b, items: b.items.map((c) => ({ ...c, front: bi(c.front), back: bi(c.back) })) };
    case "quiz":
      return { ...b, items: b.items.map((q) => ({ ...q, question: bi(q.question), explain: bi(q.explain), options: q.options.map((o) => ({ ...o, html: bi(o.html) })) })) };
    default:
      return b;
  }
}

/** A section ready to render: title and num as HTML (bilingual when translated), lede and blocks rendered. */
export const renderSection = (s: Section): Section & { titleHtml: string } => ({
  ...s,
  titleHtml: biText(s.title),
  lede: bi(s.lede),
  blocks: s.blocks.map(renderBlock),
});

/** Plain-text summary of an HTML string in both languages (for cards). */
export function biPlain(enHtml: string, plainOf: (h: string) => string): string {
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const my = myOf(enHtml);
  const en = esc(plainOf(enHtml));
  return my ? `<span class="l-en">${en}</span><span class="l-my" lang="my">${esc(plainOf(my))}</span>` : en;
}
