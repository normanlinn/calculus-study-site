"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  STUDIO_AUDIO_META,
  STUDIO_PROBLEMS,
  STUDIO_TABS,
  type StudioProblem,
  type StudioTabId,
} from "@/content/studio";
import { YOUTUBE_REFS } from "@/content/youtube";
import YouTubePlayer from "./YouTubePlayer";
import { setDone, useDone } from "@/lib/progress";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function readThemePalette() {
  const cs = getComputedStyle(document.documentElement);
  const v = (name: string, fb: string) => cs.getPropertyValue(name).trim() || fb;
  return {
    bg: v("--bg", "#fbfaf7"),
    surface: v("--surface", "#ffffff"),
    ink: v("--ink", "#18212e"),
    muted: v("--muted", "#606a78"),
    line: v("--line", "#e3ded4"),
    accent: v("--accent", "#2563eb"),
    deriv: v("--deriv", "#0d9488"),
    good: v("--good", "#16a34a"),
    bad: v("--bad", "#dc2626"),
    tangent: v("--tangent", "#d97706"),
  };
}

function drawStudioCanvas(canvas: HTMLCanvasElement, prob: StudioProblem, step: number, t: number) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = 560;
  const H = 320;
  if (canvas.width !== W * dpr || canvas.height !== H * dpr) {
    canvas.width = W * dpr;
    canvas.height = H * dpr;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.save();
  ctx.scale(dpr, dpr);

  const col = readThemePalette();
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = col.bg;
  ctx.fillRect(0, 0, W, H);

  const vis = prob.vis;
  const pad = 40;
  const xmin = vis.xmin ?? -3;
  const xmax = vis.xmax ?? 4;
  const ymin = vis.ymin ?? -2;
  const ymax = vis.ymax ?? 6;
  const sx = (x: number) => pad + ((x - xmin) / (xmax - xmin)) * (W - 2 * pad);
  const sy = (y: number) => H - pad - ((y - ymin) / (ymax - ymin)) * (H - 2 * pad);

  // Grid
  ctx.strokeStyle = col.line;
  ctx.lineWidth = 0.8;
  const gxStep = xmax - xmin > 8 ? 2 : 1;
  for (let gx = Math.ceil(xmin); gx <= Math.floor(xmax); gx += gxStep) {
    ctx.beginPath();
    ctx.moveTo(sx(gx), pad);
    ctx.lineTo(sx(gx), H - pad);
    ctx.stroke();
  }

  // Axes
  ctx.strokeStyle = col.muted;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  if (ymin <= 0 && ymax >= 0) {
    ctx.moveTo(pad, sy(0));
    ctx.lineTo(W - pad, sy(0));
  }
  if (xmin <= 0 && xmax >= 0) {
    ctx.moveTo(sx(0), pad);
    ctx.lineTo(sx(0), H - pad);
  }
  ctx.stroke();

  ctx.fillStyle = col.muted;
  ctx.font = "11px monospace";
  if (ymin <= 0 && ymax >= 0) ctx.fillText("x", W - pad + 6, sy(0) + 4);
  if (xmin <= 0 && xmax >= 0) ctx.fillText("y", sx(0) - 4, pad - 8);

  const fn = vis.fn ?? ((x: number) => x * x);

  if (vis.kind === "ladder") {
    const xBase = 5 + (step >= 1 ? Math.sin(t * 1.4) * 1.1 : 0);
    const yTop = Math.sqrt(Math.max(1, 169 - xBase * xBase));
    const bx = 90 + xBase * 22;
    const ty = H - 52 - yTop * 17;
    const ox = 90;
    const oy = H - 52;
    ctx.strokeStyle = col.muted;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(ox, 36);
    ctx.lineTo(ox, oy);
    ctx.lineTo(W - 40, oy);
    ctx.stroke();

    ctx.strokeStyle = col.tangent;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(ox, ty);
    ctx.lineTo(bx, oy);
    ctx.stroke();

    ctx.fillStyle = col.ink;
    ctx.font = "12px sans-serif";
    ctx.fillText("13 ft", (ox + bx) / 2 + 10, (ty + oy) / 2 - 6);
    ctx.fillStyle = col.accent;
    ctx.fillText("x = 5 ft, dx/dt = +2 ft/s", bx - 25, oy + 18);
    ctx.fillStyle = col.bad;
    ctx.fillText("y = 12 ft, dy/dt = −5/6 ft/s", ox + 10, ty - 10);
    ctx.restore();
    return;
  }

  if (vis.kind === "rect_parabola") {
    ctx.strokeStyle = col.accent;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const x = xmin + (i / 120) * (xmax - xmin);
      const y = 12 - x * x;
      if (i === 0) ctx.moveTo(sx(x), sy(y));
      else ctx.lineTo(sx(x), sy(y));
    }
    ctx.stroke();
    const rx = step >= 2 ? 2 : 1.1 + 0.9 * Math.abs(Math.sin(t));
    const ry = 12 - rx * rx;
    ctx.fillStyle = "rgba(13, 148, 136, 0.22)";
    ctx.strokeStyle = col.deriv;
    ctx.lineWidth = 2;
    ctx.fillRect(sx(-rx), sy(ry), sx(rx) - sx(-rx), sy(0) - sy(ry));
    ctx.strokeRect(sx(-rx), sy(ry), sx(rx) - sx(-rx), sy(0) - sy(ry));
    ctx.fillStyle = col.ink;
    ctx.font = "12px monospace";
    ctx.fillText(`x=${rx.toFixed(2)}, Area=${(2 * rx * ry).toFixed(1)}`, sx(-1.8), sy(ry) - 10);
    ctx.restore();
    return;
  }

  if (vis.kind === "riemann") {
    const a = vis.a ?? 0;
    const b = vis.b ?? 2;
    const n = vis.n ?? 4;
    const mode = vis.mode ?? "R";
    const dx = (b - a) / n;
    const showN = step >= 1 ? n : Math.min(n, Math.max(1, Math.floor((step + 1) * n / 2)));
    for (let i = 0; i < showN; i++) {
      const xL = a + i * dx;
      const xR = xL + dx;
      const xSample = mode === "L" ? xL : mode === "M" ? (xL + xR) / 2 : xR;
      const h = fn(xSample);
      ctx.fillStyle = h >= 0 ? "rgba(13, 148, 136, 0.25)" : "rgba(220, 38, 38, 0.22)";
      ctx.strokeStyle = h >= 0 ? col.deriv : col.bad;
      ctx.lineWidth = 1.5;
      const top = sy(Math.max(0, h));
      const bot = sy(Math.min(0, h));
      ctx.fillRect(sx(xL), top, sx(xR) - sx(xL), bot - top);
      ctx.strokeRect(sx(xL), top, sx(xR) - sx(xL), bot - top);
      ctx.fillStyle = col.ink;
      ctx.font = "10px monospace";
      ctx.fillText(h.toFixed(2), sx(xL) + 4, Math.max(pad + 12, top - 4));
    }
  }

  if (vis.kind === "area" || vis.kind === "ftc" || vis.kind === "motion") {
    const a = vis.a ?? 0;
    const b = vis.b ?? 2;
    const upper = vis.kind === "ftc" ? a + (b - a) * (0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t))) : b;
    const N = 80;
    for (let i = 0; i < N; i++) {
      const x0 = a + (i / N) * (upper - a);
      const x1 = a + ((i + 1) / N) * (upper - a);
      const ym = fn((x0 + x1) / 2);
      ctx.fillStyle = ym >= 0 ? "rgba(37, 99, 235, 0.2)" : "rgba(220, 38, 38, 0.2)";
      ctx.beginPath();
      ctx.moveTo(sx(x0), sy(0));
      ctx.lineTo(sx(x0), sy(fn(x0)));
      ctx.lineTo(sx(x1), sy(fn(x1)));
      ctx.lineTo(sx(x1), sy(0));
      ctx.closePath();
      ctx.fill();
    }
    if (vis.kind === "ftc") {
      ctx.strokeStyle = col.tangent;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(sx(upper), pad);
      ctx.lineTo(sx(upper), H - pad);
      ctx.stroke();
    }
  }

  // Curve
  ctx.strokeStyle = col.accent;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  let penDown = false;
  let prevY: number | null = null;
  for (let i = 0; i <= 200; i++) {
    const x = xmin + (i / 200) * (xmax - xmin);
    const y = fn(x);
    if (!Number.isFinite(y) || y < ymin - 4 || y > ymax + 4 || (prevY !== null && Math.abs(y - prevY) > (ymax - ymin) * 0.7)) {
      penDown = false;
      prevY = y;
      continue;
    }
    const px = sx(x);
    const py = sy(y);
    if (!penDown) {
      ctx.moveTo(px, py);
      penDown = true;
    } else {
      ctx.lineTo(px, py);
    }
    prevY = y;
  }
  ctx.stroke();

  if (vis.tangentAt !== undefined && step >= 1) {
    const a = vis.tangentAt;
    const fa = fn(a);
    const df = (fn(a + 0.001) - fn(a - 0.001)) / 0.002;
    ctx.strokeStyle = col.tangent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(sx(xmin), sy(fa + df * (xmin - a)));
    ctx.lineTo(sx(xmax), sy(fa + df * (xmax - a)));
    ctx.stroke();
    ctx.fillStyle = col.tangent;
    ctx.beginPath();
    ctx.arc(sx(a), sy(fa), 5, 0, Math.PI * 2);
    ctx.fill();
  }

  if (vis.holeAt) {
    const [hx, hy] = vis.holeAt;
    ctx.fillStyle = col.bg;
    ctx.strokeStyle = col.bad;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(sx(hx), sy(hy), 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    const d = 0.7 * (1 - Math.abs(Math.sin(t)));
    ctx.fillStyle = col.deriv;
    ctx.beginPath();
    ctx.arc(sx(hx - d), sy(fn(hx - d)), 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(sx(hx + d), sy(fn(hx + d)), 4, 0, Math.PI * 2);
    ctx.fill();
  }

  if (vis.label) {
    ctx.fillStyle = col.muted;
    ctx.font = "11px monospace";
    ctx.fillText(vis.label, pad + 6, pad + 14);
  }
  ctx.restore();
}

export default function StudioPlayer() {
  const done = useDone();
  const [tab, setTab] = useState<StudioTabId>("5-1");
  const [probIdx, setProbIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [mute, setMute] = useState(false);
  const [autoNext, setAutoNext] = useState(true);
  const [query, setQuery] = useState("");
  const [onlyTodo, setOnlyTodo] = useState(false);
  const [showYt, setShowYt] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const animTRef = useRef(0);

  const tabProblems = useMemo(() => STUDIO_PROBLEMS.filter((p) => p.tab === tab), [tab]);
  const current = tabProblems[probIdx] ?? tabProblems[0];
  const currentTab = STUDIO_TABS.find((t) => t.id === tab) ?? STUDIO_TABS[0];
  const audioMeta = STUDIO_AUDIO_META[current.id];
  const ytRef = YOUTUBE_REFS[current.id];

  const filteredList = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tabProblems
      .map((p, i) => ({ p, i }))
      .filter(({ p }) => (!onlyTodo || !done[p.id]) && (!q || `${p.id} ${p.topic} ${p.question}`.toLowerCase().includes(q)));
  }, [tabProblems, query, onlyTodo, done]);

  const masteredCount = useMemo(
    () => STUDIO_PROBLEMS.filter((p) => done[p.id]).length,
    [done]
  );

  // Canvas animation loop
  useEffect(() => {
    let raf = 0;
    const loop = () => {
      animTRef.current += 0.03;
      if (canvasRef.current) drawStudioCanvas(canvasRef.current, current, stepIdx, animTRef.current);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [current, stepIdx]);

  const stopAll = () => {
    setPlaying(false);
    if (timerRef.current) clearTimeout(timerRef.current);
    if (audioRef.current && !audioRef.current.paused) audioRef.current.pause();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    a.playbackRate = speed;
  }, [speed, current.id]);

  const handleFinishProblem = () => {
    setDone(current.id, true);
    if (autoNext && probIdx < tabProblems.length - 1) {
      timerRef.current = setTimeout(() => {
        setProbIdx((i) => i + 1);
        setStepIdx(0);
      }, 900);
    } else {
      setPlaying(false);
    }
  };

  // Auto-play next problem when probIdx changes while playing
  useEffect(() => {
    if (!playing) return;
    if (mute) {
      const st = current.steps[stepIdx];
      const ms = Math.max(2600, st.say.length * 46) / speed;
      timerRef.current = setTimeout(() => {
        if (stepIdx < current.steps.length - 1) setStepIdx((s) => s + 1);
        else handleFinishProblem();
      }, ms);
      return () => { if (timerRef.current) clearTimeout(timerRef.current); };
    }
    const a = audioRef.current;
    if (a) {
      a.playbackRate = speed;
      a.play().catch(() => {
        if ("speechSynthesis" in window) {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(current.steps[stepIdx].say);
          u.rate = speed;
          u.onend = () => {
            if (stepIdx < current.steps.length - 1) setStepIdx((s) => s + 1);
            else handleFinishProblem();
          };
          window.speechSynthesis.speak(u);
        }
      });
    }
  }, [playing, current.id, mute]);

  const togglePlay = () => {
    if (playing) {
      stopAll();
    } else {
      setPlaying(true);
    }
  };

  const jumpToStep = (i: number) => {
    stopAll();
    setStepIdx(i);
    const a = audioRef.current;
    if (a && audioMeta && Number.isFinite(a.duration) && a.duration > 0) {
      a.currentTime = (audioMeta.s[i] ?? 0) * a.duration;
    }
  };

  return (
    <div className="studio-wrap">
      {/* Studio Top Progress & Ordered Tabs */}
      <div className="studio-bar">
        <div className="studio-tabs" role="tablist" aria-label="Ordered study chapters">
          {STUDIO_TABS.map((t) => {
            const active = t.id === tab;
            const count = STUDIO_PROBLEMS.filter((p) => p.tab === t.id).length;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={"studio-tab" + (active ? " on" : "")}
                onClick={() => {
                  stopAll();
                  setTab(t.id);
                  setProbIdx(0);
                  setStepIdx(0);
                }}
              >
                {active && (
                  <motion.span
                    layoutId="studio-tab-pill"
                    className="studio-tab-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span>{t.label} ({count})</span>
              </button>
            );
          })}
        </div>
        <div className="studio-progress-pill">
          <span>Mastered {masteredCount}/{STUDIO_PROBLEMS.length}</span>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="studio-grid">
        {/* Sidebar Queue */}
        <aside className="studio-sidebar">
          <div className="studio-search">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter problems..."
              aria-label="Filter problems"
            />
            <button
              type="button"
              className={onlyTodo ? "on" : undefined}
              onClick={() => setOnlyTodo((v) => !v)}
            >
              Todo
            </button>
          </div>
          <div className="studio-list">
            {filteredList.map(({ p, i }) => {
              const active = i === probIdx;
              const isDone = !!done[p.id];
              return (
                <button
                  key={p.id}
                  type="button"
                  className={"studio-item" + (active ? " on" : "")}
                  onClick={() => {
                    stopAll();
                    setProbIdx(i);
                    setStepIdx(0);
                  }}
                >
                  <div className="studio-item-head">
                    <b>#{i + 1} · {p.id}</b>
                    <span>{isDone ? "✓ Done" : p.topic}</span>
                  </div>
                  <p>{p.question}</p>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Stage */}
        <section className="studio-stage">
          <div className="studio-card">
            <div className="studio-meta-row">
              <div className="studio-badges">
                <span className="tag">{currentTab.label} · {probIdx + 1}/{tabProblems.length}</span>
                <span className="tag">{current.topic}</span>
              </div>
              <div className="studio-links">
                {ytRef && (
                  <button type="button" className="yt-pill" aria-expanded={showYt} onClick={() => { if (!showYt) stopAll(); setShowYt((v) => !v); }} title={`${ytRef.title} (${ytRef.channel})`}>
                    {showYt ? "▾ Hide video" : "▶ Watch on this page"}
                  </button>
                )}
                <Link href={`/${currentTab.slug}/#${current.id}`} className="src-link">
                  Open problem ↗
                </Link>
              </div>
            </div>
            <h3 className="studio-q">{current.question}</h3>
            <AnimatePresence initial={false}>
              {ytRef && showYt && (
                <motion.div key={current.id} className="video-drawer" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                  <YouTubePlayer video={ytRef} autoStart />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Transport & Audio Bar */}
          <div className="studio-card studio-controls">
            <div className="studio-btns">
              <button type="button" className="cta studio-play" onClick={togglePlay}>
                {playing ? "⏸ Pause" : "▶ Play Lesson"}
              </button>
              <button type="button" className="btn-sm" onClick={() => jumpToStep(Math.max(0, stepIdx - 1))}>‹ Step</button>
              <button type="button" className="btn-sm" onClick={() => jumpToStep(Math.min(current.steps.length - 1, stepIdx + 1))}>Step ›</button>
              <button type="button" className="btn-sm" onClick={() => { stopAll(); if (probIdx > 0) { setProbIdx(probIdx - 1); setStepIdx(0); } }}>« Prev</button>
              <button type="button" className="btn-sm" onClick={() => { stopAll(); if (probIdx < tabProblems.length - 1) { setProbIdx(probIdx + 1); setStepIdx(0); } }}>Next »</button>
            </div>
            <div className="studio-opts">
              <label>
                Speed
                <select value={speed} onChange={(e) => setSpeed(parseFloat(e.target.value))}>
                  <option value={0.85}>0.85×</option>
                  <option value={1}>1.0×</option>
                  <option value={1.2}>1.2×</option>
                  <option value={1.4}>1.4×</option>
                </select>
              </label>
              <label><input type="checkbox" checked={mute} onChange={(e) => setMute(e.target.checked)} /> Visual-only</label>
              <label><input type="checkbox" checked={autoNext} onChange={(e) => setAutoNext(e.target.checked)} /> Auto-next</label>
              <button type="button" className={"btn-sm" + (done[current.id] ? " done-btn" : "")} onClick={() => setDone(current.id, !done[current.id])}>
                {done[current.id] ? "I can do this ✓" : "Mark done"}
              </button>
            </div>
            <div className="studio-audio-row">
              <span className="tag">{audioMeta?.e === "g" ? "Gemini 3.8 Flash TTS" : "Voiceover Audio"}</span>
              <audio
                ref={audioRef}
                controls
                preload="metadata"
                src={`${BASE}/audio/${current.id}.m4a`}
                onTimeUpdate={() => {
                  const a = audioRef.current;
                  if (!a || !a.duration || !Number.isFinite(a.duration) || !audioMeta) return;
                  const frac = a.currentTime / a.duration;
                  let idx = 0;
                  for (let i = 0; i < audioMeta.s.length; i++) {
                    if (frac >= audioMeta.s[i]) idx = i;
                  }
                  if (idx !== stepIdx) setStepIdx(idx);
                }}
                onPlay={() => setPlaying(true)}
                onPause={() => { if (audioRef.current && !audioRef.current.ended) setPlaying(false); }}
                onEnded={() => { if (playing) handleFinishProblem(); }}
              />
              <a href={`${BASE}/audio/${current.id}.m4a`} download={`${current.id}.m4a`} className="src-link">
                Download .m4a
              </a>
            </div>
          </div>

          {/* Step Timeline */}
          <div className="studio-timeline">
            {current.steps.map((st, i) => (
              <button
                key={i}
                type="button"
                className={"tl-seg" + (i <= stepIdx ? " on" : "")}
                title={`Step ${i + 1}: ${st.title}`}
                onClick={() => jumpToStep(i)}
              />
            ))}
          </div>

          {/* Canvas + Steps */}
          <div className="studio-split">
            <div className="studio-card">
              <div className="studio-subhead">
                <b>Visual Intuition</b>
                <span>{current.vis.label ?? current.topic}</span>
              </div>
              <canvas ref={canvasRef} className="studio-canvas" />
              <div className="studio-sub">
                <b>Narration: </b>
                <span>{current.steps[stepIdx]?.say}</span>
              </div>
            </div>

            <div className="studio-card studio-steps">
              <div className="studio-subhead">
                <b>Step-by-Step Blackboard</b>
                <span>Step {stepIdx + 1} of {current.steps.length}</span>
              </div>
              <div className="studio-step-list">
                {current.steps.map((st, i) => (
                  <button
                    key={i}
                    type="button"
                    className={"studio-step" + (i === stepIdx ? " active" : i < stepIdx ? " done" : " future")}
                    onClick={() => jumpToStep(i)}
                  >
                    <span className="step-title">Step {i + 1}: {st.title}</span>
                    <pre className="step-math">{st.math}</pre>
                  </button>
                ))}
              </div>
              <div className="studio-answer">
                <b>Final Answer: </b>
                <code>{current.answer}</code>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
