import Link from "next/link";
import { sections } from "@/content/sections";
import { unitProblemIds } from "@/content/nav";
import type { Section } from "@/content/types";
import { plain, problemIds } from "@/lib/tex";
import HeroGraph from "@/components/HeroGraph";
import { CardBar, Ring } from "@/components/Progress";
import { Stagger } from "@/components/Reveal";
import { HeroTitle, HeroFade } from "@/components/HeroTitle";
import Countdown from "@/components/Countdown";
import MathGlyphs from "@/components/MathGlyphs";

function Cards({ list }: { list: Section[] }) {
  return (
    <Stagger className="cards">
      {list.map((s) => (
        <Link key={s.slug} href={`/${s.slug}/`} className="card">
          <span className="num">{s.num}</span>
          <h3>{s.title}</h3>
          <p>{plain(s.lede)}</p>
          <CardBar ids={problemIds(s)} />
          <span className="go" aria-hidden>→</span>
        </Link>
      ))}
    </Stagger>
  );
}

const studyPackets = [
  {
    file: "targeted-final-practice.pdf",
    title: "Targeted final practice",
    description: "20 new problems with worked answers, based on the mistakes marked on the quizzes and midterms.",
  },
  {
    file: "blank-quizzes-and-midterms.pdf",
    title: "Blank quizzes and midterms",
    description: "Redo Quizzes 1–6 and Midterms 1 and 3 with blank graphs and space to show your work.",
  },
  {
    file: "quiz-midterm-comparison.pdf",
    title: "Quiz and midterm comparison",
    description: "See which problem types repeat and how the midterms change them.",
  },
  {
    file: "annotated-assessment-scans.pdf",
    title: "Annotated assessment scans",
    description: "Scans of Quizzes 1–6 and Midterms 1 and 3 with handwritten work and feedback. Names and total scores are covered. Midterm 2 is unavailable.",
  },
];

export default function Home() {
  const m3Own = sections.filter((s) => s.unit === "m3");
  const m3 = [m3Own[0], ...sections.filter((s) => s.also?.includes("m3")), ...m3Own.slice(1)];
  const q5 = sections.filter((s) => s.unit === "q5");
  const later = sections.filter((s) => s.unit === "later");
  const q4 = sections.filter((s) => s.unit === "q4");
  const q3 = sections.filter((s) => s.unit === "q3");
  const tools = sections.filter((s) => !s.unit);
  return (
    <>
      <section className="home-hero">
        <MathGlyphs />
        <HeroFade delay={0}><span className="eyebrow">Stewart · Calculus: Early Transcendentals 9e · Math 190</span></HeroFade>
        <HeroTitle />
        <HeroFade delay={0.35}>
          <p className="lede">
            Midterm 3 is done. Next is the final on Tue, Dec 8 (everything, Ch. 1–5). Start by redoing the real Midterm 3, now solved step by step.
            Every section has a short lesson and practice problems you can step through line by line, plus a practice exam for each test and a day-by-day plan.
          </p>
        </HeroFade>
        <HeroFade delay={0.45}>
          <div className="countdowns">
                        <Link href="/final/"><Countdown target="2026-12-08" label="Final" /></Link>
          </div>
        </HeroFade>
        <HeroGraph />
        <HeroFade delay={0.5}>
          <div className="cta-row">
            <Link className="cta" href="/final/#plan">Final plan →</Link>
            <Link className="cta ghost" href="/studio/">Video &amp; audio studio</Link>
            <Link className="cta ghost" href="/midterm-3-solved/">Midterm 3 solved</Link>
            <Link className="cta ghost" href="/final-practice/">Practice final</Link>
            <a className="cta ghost" href="#study-packets">Study PDFs</a>
            <Link className="cta ghost" href="/warmup/">Warm-up</Link>
            <Ring ids={unitProblemIds("later")} />
          </div>
        </HeroFade>
      </section>
      <section aria-labelledby="study-packets">
        <h2 className="unit-head" id="study-packets">Study PDFs</h2>
        <Stagger className="cards">
          {studyPackets.map(({ file, title, description }) => (
            <a key={file} className="card" href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/study-packets/${file}`}>
              <span className="num">PDF</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="go" aria-hidden>→</span>
            </a>
          ))}
        </Stagger>
      </section>
      <h2 className="unit-head">Final · Ch. 1–5, plus Midterm 1 material <span>Tue, Dec 8</span></h2>
      <Cards list={later} />
      <h2 className="unit-head">Midterm 3 · §4.3–5.5 <span>Done · Dec 3</span></h2>
      <Cards list={m3} />
      <h2 className="unit-head">Quiz 5 · §4.3–4.5, 4.7 <span>Done · Nov 17</span></h2>
      <Cards list={q5} />
      <h2 className="unit-head">Quiz 4 · §3.6–4.1 <span>Midterm 2 review</span></h2>
      <Cards list={q4} />
      <h2 className="unit-head">Quiz 3 · §2.8–3.5 <span>Midterm 2 review</span></h2>
      <Cards list={q3} />
      <h2 className="unit-head">Study tools</h2>
      <Cards list={tools} />
    </>
  );
}
