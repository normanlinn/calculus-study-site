// Language choice. The page carries data-lang on <html>: "en", "my" (Burmese) or "both".
// Content and interface text are rendered in every language at build time and CSS shows the chosen one,
// so switching is instant and nothing flashes on load.
export const LANG_KEY = "study-app-lang";
export type Lang = "en" | "my" | "both";
export const LANGS: { id: Lang; label: string; long: string }[] = [
  { id: "en", label: "EN", long: "English" },
  { id: "my", label: "မြန်မာ", long: "မြန်မာ (Burmese)" },
  { id: "both", label: "EN + မြန်မာ", long: "English and မြန်မာ together" },
];

/** Stable key for a piece of English source text (FNV-1a, 64-bit as two 32-bit halves → 12 hex chars). */
export function keyOf(en: string): string {
  let h1 = 0x811c9dc5, h2 = 0x01000193;
  for (let i = 0; i < en.length; i++) {
    const c = en.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
    h2 = Math.imul(h2 ^ c, 0x5bd1e995) >>> 0;
  }
  return (h1.toString(16).padStart(8, "0") + h2.toString(16).padStart(8, "0")).slice(0, 12);
}

/** Runs before first paint (inlined in <head>). */
export const langScript = `try{var l=localStorage.getItem("${LANG_KEY}");if(l==="my"||l==="both")document.documentElement.dataset.lang=l}catch(e){}`;
