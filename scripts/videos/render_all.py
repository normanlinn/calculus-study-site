"""Render all 11 Midterm 3 (§4.3–5.5) Manim explanation videos and posters."""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
VIDEO_DIR = Path(__file__).resolve().parent
BUILD_DIR = ROOT.parent / "manim_build" / "media"
OUT_DIR = ROOT / "public" / "videos"
OUT_DIR.mkdir(parents=True, exist_ok=True)
BUILD_DIR.mkdir(parents=True, exist_ok=True)

PYTHON = sys.executable
MANIM = str(Path(PYTHON).parent / "manim")

SCENES: list[tuple[str, str, str, float]] = [
    ("4-3", "scenes_ch4.py", "ShapeFromDerivatives", 11.5),
    ("4-4", "scenes_ch4.py", "LHospitalRule", 8.0),
    ("4-5", "scenes_ch4.py", "CurveSketching", 7.0),
    ("4-7", "scenes_ch4.py", "OptimizationProblem", 7.0),
    ("4-8", "scenes_ch4.py", "NewtonsMethod", 7.0),
    ("4-9", "scenes_ch4.py", "AntiderivativesScene", 6.5),
    ("5-1", "scenes_ch5.py", "AreasAndDistances", 10.5),
    ("5-2", "scenes_ch5.py", "DefiniteIntegral", 7.0),
    ("5-3", "scenes_ch5.py", "FundamentalTheorem", 7.0),
    ("5-4", "scenes_ch5.py", "NetChangeTheorem", 7.0),
    ("5-5", "scenes_ch5.py", "SubstitutionRule", 7.5),
]


def main() -> None:
    env_path = "/opt/homebrew/bin:/usr/bin:/bin"
    env = {"PATH": env_path, "PYTHONPATH": str(VIDEO_DIR), "HOME": str(Path.home())}

    only = set(sys.argv[1:])
    for slug, script, cls, poster_ts in SCENES:
        if only and slug not in only:
            continue
        script_path = VIDEO_DIR / script
        print(f"=== Rendering §{slug}: {cls} ===", flush=True)
        subprocess.run(
            [MANIM, "-qm", "--media_dir", str(BUILD_DIR), str(script_path), cls],
            check=True,
            env=env,
        )
        raw_mp4 = BUILD_DIR / "videos" / script_path.stem / "720p30" / f"{cls}.mp4"
        out_mp4 = OUT_DIR / f"{slug}.mp4"
        out_jpg = OUT_DIR / f"{slug}.jpg"

        # Optimize for web streaming (+faststart, yuv420p, compact size for GitHub Pages)
        subprocess.run(
            [
                "/opt/homebrew/bin/ffmpeg",
                "-y",
                "-i",
                str(raw_mp4),
                "-c:v",
                "libx264",
                "-pix_fmt",
                "yuv420p",
                "-crf",
                "23",
                "-preset",
                "medium",
                "-movflags",
                "+faststart",
                "-an",
                str(out_mp4),
            ],
            check=True,
            env=env,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        subprocess.run(
            [
                "/opt/homebrew/bin/ffmpeg",
                "-y",
                "-ss",
                f"{poster_ts:.1f}",
                "-i",
                str(out_mp4),
                "-vframes",
                "1",
                "-q:v",
                "3",
                str(out_jpg),
            ],
            check=True,
            env=env,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        size_kb = out_mp4.stat().st_size // 1024
        print(f"    -> {out_mp4.name} ({size_kb} KB) + {out_jpg.name}", flush=True)


if __name__ == "__main__":
    main()
