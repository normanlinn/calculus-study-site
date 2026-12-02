"use client";
import { useRef, useState } from "react";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const SPEEDS = [1, 1.25, 1.5] as const;

export interface VideoExplainerProps {
  id: string;
  title: string;
  summary: string;
  src: string;
  poster?: string;
  duration?: string;
}

/** Embedded Manim math explanation video card matching the site's lab pad styling. */
export default function VideoExplainer({ id, title, summary, src, poster, duration }: VideoExplainerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [speed, setSpeed] = useState<number>(1);

  const changeSpeed = (rate: number) => {
    setSpeed(rate);
    if (videoRef.current) videoRef.current.playbackRate = rate;
  };

  return (
    <div className="lab video-card" id={id}>
      <div className="lab-head">
        <h4>{title}</h4>
        <div className="video-meta">
          <span className="tag">Video explanation{duration ? ` · ${duration}` : ""}</span>
          <div className="video-speeds" role="group" aria-label="Playback speed">
            {SPEEDS.map((r) => (
              <button
                key={r}
                type="button"
                className={speed === r ? "on" : undefined}
                onClick={() => changeSpeed(r)}
              >
                {r}×
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="video-frame">
        <video
          ref={videoRef}
          controls
          playsInline
          preload="metadata"
          poster={poster ? `${BASE}${poster}` : undefined}
          onLoadedMetadata={() => {
            if (videoRef.current) videoRef.current.playbackRate = speed;
          }}
        >
          <source src={`${BASE}${src}`} type="video/mp4" />
          Your browser does not support embedded MP4 videos.
        </video>
      </div>
      <p className="note" dangerouslySetInnerHTML={{ __html: summary }} />
    </div>
  );
}
