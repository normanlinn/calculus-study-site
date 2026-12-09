"use client";
import { useEffect, useState, useSyncExternalStore } from "react";

// The visitor's own exams and quiz dates, kept in this browser only.
export const EXAMS_KEY = "study-app-exams";

export interface Exam { id: string; name: string; date: string; time?: string; topics?: string }

let cache: Exam[] | null = null;
const listeners = new Set<() => void>();
const EMPTY: Exam[] = [];

export function readExams(): Exam[] {
  if (cache) return cache;
  try {
    const v = JSON.parse(localStorage.getItem(EXAMS_KEY) || "[]");
    cache = Array.isArray(v) ? v.filter((e) => e && typeof e.name === "string" && /^\d{4}-\d{2}-\d{2}$/.test(e.date)) : [];
  } catch { cache = []; }
  return cache!;
}

export function writeExams(next: Exam[]) {
  cache = [...next].sort((a, b) => (a.date + (a.time ?? "")).localeCompare(b.date + (b.time ?? "")));
  try { localStorage.setItem(EXAMS_KEY, JSON.stringify(cache)); } catch {}
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => { if (e.key === EXAMS_KEY) { cache = null; l(); } };
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(l); window.removeEventListener("storage", onStorage); };
};

/** null until after hydration, so the first client render matches the static page exactly. */
export function useExams(): Exam[] | null {
  const exams = useSyncExternalStore(subscribe, readExams, () => EMPTY);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? exams : null;
}

/** Whole days from today to `date` (YYYY-MM-DD), in local time. */
export function daysUntil(date: string): number {
  const [y, m, d] = date.split("-").map(Number);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((new Date(y, m - 1, d).getTime() - today.getTime()) / 86_400_000);
}
