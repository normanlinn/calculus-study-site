"use client";
import Link from "next/link";
import LangToggle from "./LangToggle";
import T from "./T";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { allProblemIds, NAV_GROUPS, navItems, type NavGroup } from "@/content/nav";
import { useDone } from "@/lib/progress";
import AccountButton from "./AccountButton";

const THEME_KEY = "deriv-guide-theme";

function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null);
  useEffect(() => {
    const t = document.documentElement.dataset.theme;
    setDark(t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
  }, []);
  const flip = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    try { localStorage.setItem(THEME_KEY, next ? "dark" : "light"); } catch {}
  };
  return (
    <button type="button" className="iconbtn" onClick={flip} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}>
      <motion.svg key={String(dark)} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        initial={{ rotate: -90, scale: 0.6, opacity: 0 }} animate={{ rotate: 0, scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 300, damping: 18 }}>
        {dark ? (
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4.5" />
            <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        )}
      </motion.svg>
    </button>
  );
}

const TOOLS_DESC: Record<string, string> = {
  grades: "What you need for an A or a B",
  "quick-quiz": "Fast mixed questions with instant feedback",
  generate: "Unlimited new problems, and check your own",
  "memory-tricks": "Learn the formulas, with a flashcard drill",
  "unit-circle": "Drag around the circle and drill exact values",
  "cheat-sheet": "Every rule on one page",
};

const toolItems = navItems.filter((n) => n.slug in TOOLS_DESC);
const itemBySlug = new Map(navItems.map((n) => [n.slug, n]));

function GroupMenu({
  group,
  path,
  open,
  onToggle,
  done,
}: {
  group: NavGroup;
  path: string;
  open: boolean;
  onToggle: () => void;
  done: Record<string, boolean>;
}) {
  const items = group.slugs.map((s) => itemBySlug.get(s)).filter((x): x is NonNullable<typeof x> => !!x);
  const current = items.find((t) => path.endsWith("/" + t.slug));
  const isActive = !!current;

  return (
    <div className="nav-group">
      <button
        type="button"
        className={"navlink nav-dd-btn" + (isActive ? " active" : "") + (group.id === "ch5" && !isActive ? " highlight-ch5" : "")}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={onToggle}
      >
        {isActive && <motion.span layoutId="nav-pill" className="pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
        <span>{current && group.id !== "exams" ? `${group.label} · ${current.label}` : <T en={group.label} />}</span>
        <motion.svg width="11" height="11" viewBox="0 0 12 12" aria-hidden animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.18 }}>
          <path d="M2.5 4.5L6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </motion.svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="nav-dropdown"
            role="menu"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 450, damping: 32 }}
          >
            <div className="nav-dd-head">
              <b>{group.label}</b>
              {group.badge && <span className="nav-dd-badge">{group.badge}</span>}
            </div>
            <div className="nav-dd-list">
              {items.map((item) => {
                const active = current?.slug === item.slug;
                const total = item.problemIds.length;
                const solved = item.problemIds.filter((id) => done[id]).length;
                return (
                  <Link
                    key={item.slug}
                    href={`/${item.slug}/`}
                    role="menuitem"
                    className={"nav-dd-item" + (active ? " on" : "")}
                    aria-current={active ? "page" : undefined}
                  >
                    <div className="nav-dd-row">
                      <b>{item.num.startsWith("§") ? item.num : item.label}</b>
                      {total > 0 && <span className="nav-dd-prog">{solved}/{total}</span>}
                    </div>
                    <span>{item.title}</span>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ToolsMenu({ path, open, onToggle }: { path: string; open: boolean; onToggle: () => void }) {
  const current = toolItems.find((t) => path.endsWith("/" + t.slug));
  return (
    <div className="tools">
      <button type="button" className={"navlink tools-btn" + (current ? " active" : "")} aria-expanded={open} aria-haspopup="menu" onClick={onToggle}>
        {current && <motion.span layoutId="nav-pill" className="pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
        <span>{current ? current.label : <T en="Tools" />}</span>
        <motion.svg width="11" height="11" viewBox="0 0 12 12" aria-hidden animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.18 }}>
          <path d="M2.5 4.5L6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </motion.svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="tools-menu"
            role="menu"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 450, damping: 32 }}
          >
            {toolItems.map((t) => {
              const active = current?.slug === t.slug;
              return (
                <Link key={t.slug} href={`/${t.slug}/`} role="menuitem" className={"tools-item" + (active ? " on" : "")} aria-current={active ? "page" : undefined}>
                  <b>{t.label}</b>
                  <span>{TOOLS_DESC[t.slug]}</span>
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Nav() {
  const path = usePathname().replace(/\/$/, "");
  const done = useDone();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const navWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => setOpenMenu(null), [path]);
  // On phones the chapter row scrolls sideways: bring the current chapter into view.
  useEffect(() => {
    const nav = navWrapRef.current?.querySelector<HTMLElement>(".navlinks");
    const on = nav?.querySelector<HTMLElement>(".navlink.active");
    if (!nav || !on || nav.scrollWidth <= nav.clientWidth) return;
    const a = on.getBoundingClientRect(), b = nav.getBoundingClientRect();
    nav.scrollLeft += a.left - b.left - (b.width - a.width) / 2;
  }, [path]);
  useEffect(() => {
    if (!openMenu) return;
    const onDown = (e: PointerEvent) => {
      if (!navWrapRef.current?.contains(e.target as Node)) setOpenMenu(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [openMenu]);

  const totalCount = allProblemIds.length;
  const doneCount = allProblemIds.filter((id) => done[id]).length;
  const isStudio = path.endsWith("/studio");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  return (
    <>
      <motion.div className="scrollbar" style={{ scaleX }} aria-hidden />
      <header className="topbar topbar-animated" ref={navWrapRef}>
        <div className="topbar-inner">
          <Link href="/" className="brand" aria-label="Calculus Field Guide home">
            <motion.span
              className="brand-mark brand-mark-fx"
              whileHover={{ scale: 1.08, rotate: -4 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 420, damping: 20 }}
            >
              f′
            </motion.span>
            <span className="brand-name">Field Guide</span>
          </Link>

          <nav className="navlinks navlinks-no-clip" aria-label="Chapters and exams">
            {NAV_GROUPS.map((g) => (
              <GroupMenu
                key={g.id}
                group={g}
                path={path}
                open={openMenu === g.id}
                onToggle={() => setOpenMenu((cur) => (cur === g.id ? null : g.id))}
                done={done}
              />
            ))}

            <Link
              href="/studio/"
              className={"navlink nav-studio-link" + (isStudio ? " active" : "")}
              title="Video and audio studio: integrals and exam review"
              aria-current={isStudio ? "page" : undefined}
            >
              {isStudio && <motion.span layoutId="nav-pill" className="pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              <span><T en="Studio" /></span>
            </Link>

            <ToolsMenu
              path={path}
              open={openMenu === "tools"}
              onToggle={() => setOpenMenu((cur) => (cur === "tools" ? null : "tools"))}
            />
          </nav>

          <div className="navtools">
            <motion.span
              key={doneCount}
              className="count"
              title={`${doneCount} of ${totalCount} problems marked “I can do this”`}
              initial={{ y: -4, opacity: 0.7 }}
              animate={{ y: 0, opacity: 1 }}
            >
              <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden>
                <path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {doneCount}/{totalCount}
            </motion.span>
            <LangToggle />
            <AccountButton />
            <ThemeToggle />
          </div>
        </div>
      </header>
    </>
  );
}
