import Link from "next/link";
import { sections } from "@/content/sections";
import { allProblemIds } from "@/content/nav";
import type { Section } from "@/content/types";
import { plain, problemIds } from "@/lib/tex";
import HeroGraph from "@/components/HeroGraph";
import { CardBar, Ring } from "@/components/Progress";
import { Stagger } from "@/components/Reveal";
import { HeroTitle, HeroFade } from "@/components/HeroTitle";
import MyExams from "@/components/MyExams";
import MathGlyphs from "@/components/MathGlyphs";
import ChapterHead from "@/components/ChapterHead";
import T from "@/components/T";
import { biPlain, biText } from "@/lib/render";

function Cards({ list }: { list: Section[] }) {
  return (
    <Stagger className="cards">
      {list.map((s) => (
        <Link key={s.slug} href={`/${s.slug}/`} className="card">
          <span className="num">{s.num}</span>
          <h3 dangerouslySetInnerHTML={{ __html: biText(s.title) }} />
          <p dangerouslySetInnerHTML={{ __html: biPlain(s.lede, plain) }} />
          <CardBar ids={problemIds(s)} />
          <span className="go" aria-hidden>→</span>
        </Link>
      ))}
    </Stagger>
  );
}

const by = (slugs: string[]) => slugs.map((sl) => sections.find((s) => s.slug === sl)).filter((s): s is Section => !!s);

// Lessons grouped by chapter, in textbook order.
const CHAPTERS: { title: string; note: string; slugs: string[] }[] = [
  { title: "Start here", note: "Algebra and trig you'll use everywhere", slugs: ["warmup", "unit-circle"] },
  { title: "Ch. 2 · Limits and derivatives", note: "§2.1–2.8", slugs: ["2-1", "2-2", "2-3", "2-4", "2-5", "2-6", "2-7", "2-8"] },
  { title: "Ch. 3 · Differentiation rules", note: "§3.1–3.11", slugs: ["3-1", "3-2", "3-3", "3-4", "3-5", "3-6", "3-9", "3-10", "3-11"] },
  { title: "Ch. 4 · Applications of differentiation", note: "§4.1–4.9", slugs: ["4-1", "4-2", "4-3", "4-4", "4-5", "4-7", "4-8", "4-9"] },
  { title: "Ch. 5 · Integrals", note: "§5.1–5.5", slugs: ["5-1", "5-2", "5-3", "5-4", "5-5"] },
];

// Exam prep, grouped the way a typical one-semester course runs.
const EXAMS: { title: string; note: string; slugs: string[] }[] = [
  { title: "Derivatives", note: "§2.8–4.1 · sample quizzes, a sample exam and a study plan", slugs: ["practice-quiz", "quiz-4", "quiz-review", "crash-course", "midterm-2", "midterm-practice"] },
  { title: "Graphs, optimization and integrals", note: "§4.3–5.5 · a sample quiz, sample exams and study plans", slugs: ["quiz-5", "quiz-5-practice", "midterm-3", "quiz-6", "midterm-3-practice", "midterm-3-solved"] },
  { title: "Cumulative final", note: "Ch. 2–5", slugs: ["final", "final-practice"] },
];

const TOOLS = ["generate", "quick-quiz", "memory-tricks", "cheat-sheet", "studio", "grades"];

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <MathGlyphs />
        <HeroFade delay={0}><span className="eyebrow"><T en="Free and open source · Calculus I · limits, derivatives, integrals" /></span></HeroFade>
        <HeroTitle />
        <HeroFade delay={0.35}>
          <p className="lede">
            <T en="A short lesson for every section, interactive graphs, videos that play right on the page, and practice problems you can step through line by line. Add your own exam dates for a countdown, track what you've mastered, and generate fresh problems whenever you want more." />
          </p>
        </HeroFade>
        <HeroFade delay={0.45}>
          <MyExams compact />
        </HeroFade>
        <HeroGraph />
        <HeroFade delay={0.5}>
          <div className="cta-row">
            <Link className="cta" href="/2-1/"><T en="Start with limits →" /></Link>
            <Link className="cta ghost" href="/generate/"><T en="Generate problems" /></Link>
            <Link className="cta ghost" href="/studio/"><T en="Video studio" /></Link>
            <Link className="cta ghost" href="/cheat-sheet/"><T en="Cheat sheet" /></Link>
            <Ring ids={allProblemIds} />
          </div>
        </HeroFade>
      </section>

      <h2 className="unit-head" id="lessons"><T en="Lessons" /></h2>
      {CHAPTERS.map((c) => (
        <section key={c.title} aria-label={c.title}>
          <ChapterHead title={c.title} note={c.note} />
          <Cards list={by(c.slugs)} />
        </section>
      ))}

      <h2 className="unit-head" id="exam-prep"><T en="Exam prep" /> <span><T en="study plans, practice exams, solved sets" /></span></h2>
      <p className="note home-note"><T en="Organized like a typical one-semester course. Every plan says which sections it covers, so match it to your own syllabus." /></p>
      {EXAMS.map((c) => (
        <section key={c.title} aria-label={c.title}>
          <ChapterHead title={c.title} note={c.note} />
          <Cards list={by(c.slugs)} />
        </section>
      ))}

      <h2 className="unit-head" id="tools"><T en="Study tools" /></h2>
      <Cards list={by(TOOLS)} />
    </>
  );
}
