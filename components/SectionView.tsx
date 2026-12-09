import type { Block } from "@/content/types";
import Lab from "./Lab";
import VideoExplainer from "./VideoExplainer";
import Problem from "./Problem";
import Quiz from "./Quiz";
import Flashcards from "./Flashcards";
import SheetCards from "./SheetCards";
import { LazyChecker, LazyGenerator, LazyGrades, LazyInvTrig, LazyMock, LazyStudio, LazyUnitCircle } from "./GenerateTools";
import MyExams from "./MyExams";
import Reveal, { Stagger } from "./Reveal";
import ExamScore from "./ExamScore";

const H = ({ html, className }: { html: string; className?: string }) => <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;

function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case "heading":
      return <Reveal><h3 id={b.id} dangerouslySetInnerHTML={{ __html: b.text }} /></Reveal>;
    case "prose":
      return <Reveal><H className="prose" html={b.html} /></Reveal>;
    case "lab":
      return <Reveal><Lab id={b.id} html={b.html} /></Reveal>;
    case "video":
      return (
        <Reveal>
          <VideoExplainer
            id={b.id}
            title={b.title}
            summary={b.summary}
            src={b.src}
            poster={b.poster}
            duration={b.duration}
          />
        </Reveal>
      );
    case "rules":
      return <Stagger className="rules">{b.items.map((r, i) => <H key={i} className={"rule" + (r.key ? " key" : "")} html={r.html} />)}</Stagger>;
    case "examples":
      return (
        <div className="examples">
          {b.items.map((e, i) => (
            <Reveal key={i}>
              <div className="ex"><span className="label" dangerouslySetInnerHTML={{ __html: e.label }} /><H html={e.html} /></div>
            </Reveal>
          ))}
        </div>
      );
    case "practice":
      return <Stagger className="practice">{b.items.map((p) => <Problem key={p.id} p={p} />)}</Stagger>;
    case "traps":
      return <Stagger className="traps">{b.items.map((t, i) => <div key={i} className="trap"><b dangerouslySetInnerHTML={{ __html: t.title }} /><H html={t.html} /></div>)}</Stagger>;
    case "quiz":
      return <Quiz items={b.items} />;
    case "flashcards":
      return <Flashcards items={b.items} />;
    case "sheet":
      return <SheetCards items={b.items} />;
    case "generator":
      return <LazyGenerator />;
    case "checker":
      return <LazyChecker />;
    case "countdown":
      return <MyExams suggest={b.label} />;
    case "mock":
      return <LazyMock />;
    case "gradecalc":
      return <LazyGrades />;
    case "invtrig":
      return <LazyInvTrig />;
    case "unitcircle":
      return <LazyUnitCircle />;
    case "studio":
      return <LazyStudio />;
    case "examscore":
      return <ExamScore items={b.items} total={b.total} />;
  }
}

export default function SectionView({ blocks }: { blocks: Block[] }) {
  return <div className="blocks">{blocks.map((b, i) => <BlockView key={i} b={b} />)}</div>;
}
