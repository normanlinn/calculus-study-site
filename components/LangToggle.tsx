"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { LANG_KEY, LANGS, type Lang } from "@/lib/i18n";

/** EN / မြန်မာ / both switch. Saved in this browser; applied by setting data-lang on <html>. */
export default function LangToggle() {
  const [lang, setLang] = useState<Lang>("en");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const v = document.documentElement.dataset.lang;
    if (v === "my" || v === "both") setLang(v);
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", esc); };
  }, [open]);
  const pick = (l: Lang) => {
    setLang(l);
    setOpen(false);
    if (l === "en") delete document.documentElement.dataset.lang;
    else document.documentElement.dataset.lang = l;
    try { localStorage.setItem(LANG_KEY, l); } catch {}
  };
  return (
    <div className="lang" ref={ref}>
      <button type="button" className="lang-btn" aria-haspopup="menu" aria-expanded={open} aria-label="Language / ဘာသာစကား" title="Language / ဘာသာစကား" onClick={() => setOpen((o) => !o)}>
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" /></svg>
        <span lang={lang === "en" ? "en" : "my"}>{LANGS.find((l) => l.id === lang)!.label}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div className="lang-menu" role="menu" initial={{ opacity: 0, y: -6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.97 }} transition={{ duration: 0.15 }}>
            {LANGS.map((l) => (
              <button key={l.id} type="button" role="menuitemradio" aria-checked={lang === l.id} className={lang === l.id ? "on" : ""} onClick={() => pick(l.id)}>
                <span lang={l.id === "en" ? "en" : "my"}>{l.long}</span>
                {lang === l.id && <span aria-hidden>✓</span>}
              </button>
            ))}
            <p className="lang-note" lang="my">မြန်မာဘာသာပြန်ကို တဖြည်းဖြည်း ထည့်နေဆဲ ဖြစ်သည်။ မပြန်ရသေးသော အပိုင်းများ English ဖြင့် ပြမည်။</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
