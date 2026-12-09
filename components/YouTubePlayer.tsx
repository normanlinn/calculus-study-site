"use client";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { YouTubeRef } from "@/content/youtube";
import T from "./T";

// Minimal typings for the parts of the YouTube IFrame Player API used here.
interface YTPlayer {
  playVideo(): void;
  pauseVideo(): void;
  seekTo(s: number, allowSeekAhead: boolean): void;
  getCurrentTime(): number;
  getDuration(): number;
  setPlaybackRate(r: number): void;
  getPlayerState(): number;
  destroy(): void;
}
interface YTNamespace {
  Player: new (el: HTMLElement, opts: Record<string, unknown>) => YTPlayer;
  PlayerState: { PLAYING: number; PAUSED: number; ENDED: number };
}
declare global {
  interface Window { YT?: YTNamespace; onYouTubeIframeAPIReady?: () => void }
}

let apiPromise: Promise<YTNamespace> | null = null;
/** Loads the IFrame API once, on the first press of Play. */
function loadApi(): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve, reject) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { prev?.(); resolve(window.YT!); };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.async = true;
    s.onerror = () => { apiPromise = null; reject(new Error("YouTube player didn't load")); };
    document.head.appendChild(s);
  });
  return apiPromise;
}

/** Pull the 11-character video id and an optional start time out of a YouTube URL. */
export function parseYouTube(url: string): { id: string | null; start: number } {
  const id = url.match(/[?&]v=([\w-]{11})/)?.[1] ?? url.match(/youtu\.be\/([\w-]{11})/)?.[1] ?? url.match(/embed\/([\w-]{11})/)?.[1] ?? null;
  const t = url.match(/[?&](?:t|start)=(\d+)(?:s)?/)?.[1];
  return { id, start: t ? +t : 0 };
}

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
const fmt = (s: number) => {
  if (!Number.isFinite(s) || s < 0) return "0:00";
  const m = Math.floor(s / 60), r = Math.floor(s % 60);
  return `${m}:${r.toString().padStart(2, "0")}`;
};

// Only one embedded video plays at a time across the page.
const PAUSE_OTHERS = "cfg-yt-play";

/** An embedded YouTube video with its own play/pause, skip, speed and seek controls. */
export default function YouTubePlayer({ video, autoStart = false }: { video: YouTubeRef; autoStart?: boolean }) {
  const { id, start } = parseYouTube(video.url);
  const uid = useId();
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const [phase, setPhase] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(start);
  const [dur, setDur] = useState(0);
  const [speed, setSpeed] = useState(1);

  const boot = useCallback(async () => {
    if (!id || playerRef.current || !hostRef.current) return;
    setPhase("loading");
    try {
      const YT = await loadApi();
      const el = document.createElement("div");
      hostRef.current.replaceChildren(el);
      playerRef.current = new YT.Player(el, {
        host: "https://www.youtube-nocookie.com",
        videoId: id,
        playerVars: { autoplay: 1, rel: 0, playsinline: 1, start, modestbranding: 1 },
        events: {
          onReady: (e: { target: YTPlayer }) => {
            setPhase("ready");
            setDur(e.target.getDuration());
            e.target.setPlaybackRate(speed);
            e.target.playVideo();
          },
          onStateChange: (e: { data: number }) => {
            const on = e.data === YT.PlayerState.PLAYING;
            setPlaying(on);
            if (on) {
              setDur(playerRef.current?.getDuration() ?? 0);
              window.dispatchEvent(new CustomEvent(PAUSE_OTHERS, { detail: uid }));
            }
          },
          onPlaybackRateChange: (e: { data: number }) => setSpeed(e.data),
          onError: () => setPhase("error"),
        },
      });
    } catch {
      setPhase("error");
    }
  }, [id, start, speed, uid]);

  useEffect(() => { if (autoStart) boot(); }, [autoStart, boot]);

  // keep the clock moving while it plays
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setTime(playerRef.current?.getCurrentTime() ?? 0), 250);
    return () => clearInterval(t);
  }, [playing]);

  // pause when another embedded video starts
  useEffect(() => {
    const on = (e: Event) => { if ((e as CustomEvent).detail !== uid) playerRef.current?.pauseVideo(); };
    window.addEventListener(PAUSE_OTHERS, on);
    return () => window.removeEventListener(PAUSE_OTHERS, on);
  }, [uid]);

  useEffect(() => () => { try { playerRef.current?.destroy(); } catch {} playerRef.current = null; }, []);

  if (!id) return null;
  const p = playerRef.current;
  const ready = phase === "ready" && p;
  const toggle = () => {
    if (!p) return boot();
    if (playing) p.pauseVideo(); else p.playVideo();
  };
  const skip = (d: number) => { if (!p) return; const t = Math.max(0, Math.min(dur || Infinity, p.getCurrentTime() + d)); p.seekTo(t, true); setTime(t); };
  const setRate = (r: number) => { setSpeed(r); p?.setPlaybackRate(r); };
  const onKey = (e: React.KeyboardEvent) => {
    if ((e.target as HTMLElement).tagName === "INPUT" || (e.target as HTMLElement).tagName === "SELECT") return;
    if (e.key === "k" || e.key === " ") { e.preventDefault(); toggle(); }
    else if (e.key === "j" || e.key === "ArrowLeft") { e.preventDefault(); skip(-10); }
    else if (e.key === "l" || e.key === "ArrowRight") { e.preventDefault(); skip(10); }
  };

  return (
    <div className="ytp" onKeyDown={onKey}>
      <div className="ytp-frame">
        <div ref={hostRef} className="ytp-host" />
        <AnimatePresence>
          {phase !== "ready" && (
            <motion.button
              type="button"
              className="ytp-poster"
              onClick={boot}
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              aria-label={`Play video: ${video.title}`}
              style={{ backgroundImage: `url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)` }}
            >
              <motion.span className="ytp-big" whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }} aria-hidden>
                {phase === "loading" ? <span className="ytp-spin" /> : <svg viewBox="0 0 24 24" width="30" height="30"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>}
              </motion.span>
              {phase === "error" && <span className="ytp-err">The video couldn't load here. Use “Open on YouTube”.</span>}
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <div className="ytp-bar" role="group" aria-label="Video controls">
        <button type="button" className="ytp-btn ytp-play" onClick={toggle} aria-label={playing ? "Pause" : "Play"} title={playing ? "Pause (k)" : "Play (k)"}>
          {playing
            ? <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" /></svg>
            : <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden><path d="M8 5v14l11-7z" fill="currentColor" /></svg>}
        </button>
        <button type="button" className="ytp-btn" onClick={() => skip(-10)} disabled={!ready} aria-label="Back 10 seconds" title="Back 10 s (j)">−10</button>
        <button type="button" className="ytp-btn" onClick={() => skip(10)} disabled={!ready} aria-label="Forward 10 seconds" title="Forward 10 s (l)">+10</button>
        <span className="ytp-time" aria-live="off">{fmt(time)} / {dur ? fmt(dur) : video.duration || "–:–"}</span>
        <input
          className="ytp-seek"
          type="range"
          min={0}
          max={Math.max(1, Math.floor(dur))}
          step={1}
          value={Math.min(Math.floor(time), Math.floor(dur) || 0)}
          disabled={!ready}
          aria-label="Seek"
          onChange={(e) => { const t = +e.target.value; setTime(t); p?.seekTo(t, true); }}
          style={{ ["--pct" as string]: dur ? `${(100 * time) / dur}%` : "0%" }}
        />
        <label className="ytp-speed">
          <span className="sr-only">Playback speed</span>
          <select value={speed} onChange={(e) => setRate(+e.target.value)} aria-label="Playback speed">
            {SPEEDS.map((r) => <option key={r} value={r}>{r}×</option>)}
          </select>
        </label>
      </div>
      <div className="ytp-meta">
        <span className="ytp-title">{video.title}</span>
        <span className="ytp-sub">
          {video.channel}
          {video.match === "Exact" ? <em className="ytp-tag exact"><T en="Same problem" /></em> : <em className="ytp-tag"><T en="Similar problem" /></em>}
          <a href={video.url} target="_blank" rel="noopener noreferrer"><T en="Open on YouTube ↗" /></a>
        </span>
      </div>
    </div>
  );
}
