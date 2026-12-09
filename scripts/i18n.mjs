// Translation helper for contributors.
//   node scripts/i18n.mjs status              coverage per page
//   node scripts/i18n.mjs todo <slug> [lang]  write content/i18n/<lang>/<slug>.todo.json with every untranslated string
//   node scripts/i18n.mjs merge <slug> [lang] move filled-in entries from the .todo.json into <slug>.json
// Each entry is keyed by a hash of the English text, so a translation drops out automatically when the English changes.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const ts = fs.readFileSync(path.join(root, "content/sections.ts"), "utf8");
const sections = JSON.parse(ts.slice(ts.indexOf("= [") + 2, ts.lastIndexOf("]") + 1));

// keep in step with keyOf() in lib/i18n.ts
function keyOf(en) {
  let h1 = 0x811c9dc5, h2 = 0x01000193;
  for (let i = 0; i < en.length; i++) {
    const c = en.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
    h2 = Math.imul(h2 ^ c, 0x5bd1e995) >>> 0;
  }
  return (h1.toString(16).padStart(8, "0") + h2.toString(16).padStart(8, "0")).slice(0, 12);
}

/** Every translatable English string of a section, in reading order, with where it appears. */
function strings(s) {
  const out = [];
  const add = (en, where) => { if (en && /[A-Za-z]{2}/.test(en.replace(/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]|<[^>]+>/g, ""))) out.push({ key: keyOf(en), where, en }); };
  add(s.title, "title"); add(s.lede, "lede");
  s.blocks.forEach((b, i) => {
    const w = `block ${i} (${b.type})`;
    if (b.type === "heading") add(b.text, w);
    if (b.type === "prose" || b.type === "lab") add(b.html, w);
    if (b.type === "video") add(b.summary, w);
    if (b.type === "rules") b.items.forEach((x) => add(x.html, w));
    if (b.type === "examples") b.items.forEach((x) => { add(x.label, w); add(x.html, w); });
    if (b.type === "traps") b.items.forEach((x) => { add(x.title, w); add(x.html, w); });
    if (b.type === "sheet") b.items.forEach((x) => { add(x.title, w); add(x.html, w); add(x.details, w); });
    if (b.type === "flashcards") b.items.forEach((x) => { add(x.front, w); add(x.back, w); });
    if (b.type === "quiz") b.items.forEach((q) => { add(q.question, w); add(q.explain, w); q.options.forEach((o) => add(o.html, w)); });
    if (b.type === "practice") b.items.forEach((p) => {
      add(p.question, `${p.id} question`);
      p.reveals.forEach((r) => add(r.html, `${p.id} ${r.label}`));
      (p.debug ?? []).forEach((d, j) => add(d.why, `${p.id} debug line ${j + 1}`));
    });
  });
  const seen = new Set();
  return out.filter((x) => (seen.has(x.key) ? false : seen.add(x.key)));
}

const [cmd = "status", slug, lang = "my"] = process.argv.slice(2);
const dir = path.join(root, "content/i18n", lang);
fs.mkdirSync(dir, { recursive: true });
const done = {};
for (const f of fs.readdirSync(dir)) if (f.endsWith(".json") && !f.endsWith(".todo.json")) Object.assign(done, JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")));

if (cmd === "status") {
  let t = 0, d = 0;
  for (const s of sections) {
    const list = strings(s); const n = list.filter((x) => done[x.key]?.[lang]?.trim()).length;
    t += list.length; d += n;
    console.log(`${s.slug.padEnd(22)} ${String(n).padStart(4)}/${String(list.length).padEnd(4)} ${"█".repeat(Math.round((20 * n) / (list.length || 1))).padEnd(20, "·")}`);
  }
  console.log(`\nTotal: ${d}/${t} strings (${((100 * d) / t).toFixed(1)}%)`);
} else if (cmd === "todo" || cmd === "merge") {
  const s = sections.find((x) => x.slug === slug);
  if (!s) { console.error("Unknown slug:", slug); process.exit(1); }
  const todoFile = path.join(dir, `${slug}.todo.json`), file = path.join(dir, `${slug}.json`);
  if (cmd === "todo") {
    const todo = Object.fromEntries(strings(s).filter((x) => !done[x.key]?.[lang]?.trim()).map((x) => [x.key, { where: x.where, en: x.en, [lang]: "" }]));
    fs.writeFileSync(todoFile, JSON.stringify(todo, null, 2) + "\n");
    console.log(`Wrote ${Object.keys(todo).length} strings to ${path.relative(root, todoFile)}. Fill in "${lang}", keep every \\( \\), \\[ \\] and HTML tag exactly, then run: node scripts/i18n.mjs merge ${slug} ${lang}`);
  } else {
    const todo = JSON.parse(fs.readFileSync(todoFile, "utf8"));
    const cur = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
    let n = 0;
    for (const [k, v] of Object.entries(todo)) if (v[lang]?.trim()) { cur[k] = { en: v.en, [lang]: v[lang] }; delete todo[k]; n++; }
    fs.writeFileSync(file, JSON.stringify(cur, null, 2) + "\n");
    if (Object.keys(todo).length) fs.writeFileSync(todoFile, JSON.stringify(todo, null, 2) + "\n"); else fs.unlinkSync(todoFile);
    console.log(`Merged ${n} translations into ${path.relative(root, file)}; ${Object.keys(todo).length} left to do.`);
  }
}
