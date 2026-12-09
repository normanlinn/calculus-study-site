"use client";
import { useSyncExternalStore } from "react";

// Grade calculator scores, kept in this browser (and synced to the account when signed in).
export const GRADES_KEY = "deriv-guide-grades";

export interface Score { got: string; out: string }
/** `extra` is extra credit in percentage points added to the final course grade (as typed, may be ""). */
/** The course's grading rules, typed in by the visitor (percent weights as strings, as typed). */
export interface GradeRules { quizW: string; midW: string; finW: string; dropLowest: boolean; finalAlone: boolean }
export interface GradeState { quizzes: Score[]; mids: Score[]; fin: Score; future: number; extra: string; rules?: GradeRules }
/** What is stored: the scores plus when they were last changed (ms), so the newer copy wins when syncing. */
export type StoredGrades = Partial<GradeState> & { at?: number };

let cache: StoredGrades | null = null;
const listeners = new Set<() => void>();

export function readGrades(): StoredGrades {
  if (cache) return cache;
  try { cache = JSON.parse(localStorage.getItem(GRADES_KEY) || "{}") || {}; } catch { cache = {}; }
  return cache!;
}

/** Replace the stored grades (used both by the calculator and when grades arrive from the account). */
export function writeGrades(next: StoredGrades) {
  cache = next;
  try { localStorage.setItem(GRADES_KEY, JSON.stringify(next)); } catch {}
  listeners.forEach((l) => l());
}

/** True when at least one score has been typed in. */
export function hasScores(g: StoredGrades | undefined): boolean {
  if (!g) return false;
  const cells = [...(g.quizzes ?? []), ...(g.mids ?? []), ...(g.fin ? [g.fin] : [])];
  return cells.some((c) => c && c.got.trim() !== "") || !!g.extra?.trim();
}

/**
 * Combine this device's grades with the account's. If only one side has scores, keep that side.
 * If both do, start from the more recently changed copy and fill its empty boxes from the other,
 * so a score typed on either device is never lost.
 */
export function mergeGrades(local: StoredGrades, remote: StoredGrades | undefined): StoredGrades {
  if (!hasScores(remote)) return local;
  if (!hasScores(local)) return remote!;
  const [base, other] = (remote!.at ?? 0) > (local.at ?? 0) ? [remote!, local] : [local, remote!];
  const fill = (a: Score[] = [], b: Score[] = []) =>
    Array.from({ length: Math.max(a.length, b.length) }, (_, i) => (a[i]?.got.trim() ? a[i] : b[i] ?? a[i]));
  return {
    ...base,
    quizzes: fill(base.quizzes, other.quizzes),
    mids: fill(base.mids, other.mids),
    fin: base.fin?.got.trim() ? base.fin : other.fin ?? base.fin,
    extra: base.extra?.trim() ? base.extra : other.extra ?? base.extra,
  };
}

export const subscribeGrades = (l: () => void) => { listeners.add(l); return () => listeners.delete(l); };
/** null until the browser has loaded (so the first render matches the static page). */
export const useGrades = () => useSyncExternalStore(subscribeGrades, readGrades, () => null);
