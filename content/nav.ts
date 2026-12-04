import { sections } from "./sections";
import type { Unit } from "./types";

/** Short labels for the top bar, in reading order. */
const SHORT: Record<string, string> = {
  "practice-quiz": "Practice quiz",
  "2-8": "2.8",
  "3-1": "3.1",
  "3-2": "3.2",
  "3-3": "3.3",
  "3-4": "3.4",
  "3-5": "3.5",
  "quiz-4": "Quiz 4 plan",
  "3-6": "3.6",
  "3-9": "3.9",
  "3-10": "3.10",
  "3-11": "3.11",
  "4-1": "4.1",
  "quiz-5": "Quiz 5 plan",
  "quiz-5-practice": "Practice quiz",
  "final": "Final plan",
  "warmup": "Warm-up",
  "2-1": "2.1",
  "2-2": "2.2",
  "2-3": "2.3",
  "2-4": "2.4",
  "2-5": "2.5",
  "2-6": "2.6",
  "2-7": "2.7",
  "midterm-3": "Midterm 3 plan",
  "midterm-3-practice": "Practice exam",
  "quiz-6": "Quiz 6",
  "midterm-3-solved": "Midterm 3 solved",
  "final-practice": "Practice final",
  "5-1": "5.1",
  "5-2": "5.2",
  "5-3": "5.3",
  "5-4": "5.4",
  "5-5": "5.5",
  "4-2": "4.2",
  "4-3": "4.3",
  "4-4": "4.4",
  "4-5": "4.5",
  "4-7": "4.7",
  "4-8": "4.8",
  "4-9": "4.9",
  "quiz-review": "Quiz 3 & 4 review",
  "midterm-practice": "Practice exam",
  "crash-course": "Crash course",
  "midterm-2": "Midterm 2",
  "grades": "Grades",
  "quick-quiz": "Quick quiz",
  "generate": "Generate",
  "memory-tricks": "Memorize",
  "unit-circle": "Unit circle",
  "cheat-sheet": "Cheat sheet",
  "studio": "Video studio",
};

export const UNITS: { id: Unit; label: string; long: string; date: string | null }[] = [
  { id: "m3", label: "Midterm 3", long: "Midterm 3 · §4.3–5.5", date: "2026-12-03" },
  { id: "later", label: "Final", long: "Final · everything, Ch. 1–5", date: "2026-12-08" },
  { id: "q5", label: "Q5", long: "Quiz 5 · §4.3, 4.4, 4.5, 4.7", date: "2026-11-17" },
  { id: "q4", label: "Q4", long: "Quiz 4 · §3.6–4.1", date: "2026-10-27" },
  { id: "q3", label: "Q3", long: "Quiz 3 · §2.8–3.5", date: null },
];
export const LATEST_UNIT: Unit = "later";

export const navItems = sections.map((s) => ({
  slug: s.slug,
  label: SHORT[s.slug] ?? s.num,
  num: s.num,
  title: s.title,
  unit: s.unit,
  also: s.also ?? [],
  problemIds: s.blocks.flatMap((b) => (b.type === "practice" ? b.items.map((p) => p.id) : [])),
}));

export interface NavGroup {
  id: string;
  label: string;
  badge?: string;
  slugs: string[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    id: "exams",
    label: "Exams",
    slugs: [
      "final",
      "final-practice",
      "midterm-3-solved",
      "midterm-3-practice",
      "midterm-3",
      "quiz-6",
      "quiz-5-practice",
      "quiz-5",
      "midterm-practice",
      "midterm-2",
      "quiz-review",
      "quiz-4",
      "practice-quiz",
      "crash-course",
      "warmup",
    ],
  },
  {
    id: "ch2",
    label: "Ch. 2",
    slugs: ["2-1", "2-2", "2-3", "2-4", "2-5", "2-6", "2-7", "2-8"],
  },
  {
    id: "ch3",
    label: "Ch. 3",
    slugs: ["3-1", "3-2", "3-3", "3-4", "3-5", "3-6", "3-9", "3-10", "3-11"],
  },
  {
    id: "ch4",
    label: "Ch. 4",
    slugs: ["4-1", "4-2", "4-3", "4-4", "4-5", "4-7", "4-8", "4-9"],
  },
  {
    id: "ch5",
    label: "Ch. 5",
    badge: "Integrals",
    slugs: ["5-1", "5-2", "5-3", "5-4", "5-5"],
  },
];

const idsOf = (pred: (u: Unit | undefined) => boolean) =>
  sections.filter((s) => pred(s.unit) || (s.also ?? []).some(pred)).flatMap((s) => s.blocks.flatMap((b) => (b.type === "practice" ? b.items.map((p) => p.id) : [])));

export const allProblemIds = idsOf(() => true);
export const unitProblemIds = (u: Unit) => idsOf((x) => x === u);
