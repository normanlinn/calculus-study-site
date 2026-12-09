"""Shared visual palette, typography, and math-SVG helpers for Manim calculus videos."""

from __future__ import annotations

import os

import hashlib
import re
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib import mathtext
from manim import (
    Axes,
    DOWN,
    LEFT,
    RIGHT,
    RoundedRectangle,
    SVGMobject,
    Text,
    UP,
    VGroup,
    config,
)

# Site-matched dark graph-pad palette (3Blue1Brown clarity + app/globals.css dark tokens)
C_BG = "#0d131c"
C_SURFACE = "#141c28"
C_BORDER = "#2a3647"
C_INK = "#e4eaf3"
C_MUTED = "#9aa7b8"
C_GRID = "#1f2a39"
C_AXIS = "#6b7b92"
C_F = "#7aa2ff"
C_DF = "#ff78b9"
C_TAN = "#ffa04d"
C_GOOD = "#5fd08f"
C_BAD = "#ff8a80"

FONT_DISPLAY = "Avenir Next"
FONT_MONO = "Menlo"

# Rendered TeX snippets are cached next to this script (override with TEX_CACHE=/some/dir).
TEX_CACHE = Path(os.environ.get("TEX_CACHE", Path(__file__).resolve().parent / ".tex_cache"))
TEX_CACHE.mkdir(parents=True, exist_ok=True)

plt.rcParams["mathtext.fontset"] = "cm"
plt.rcParams["svg.fonttype"] = "path"


def apply_scene_style() -> None:
    config.background_color = C_BG


def tex(expr: str, color: str = C_INK, height: float = 0.44) -> SVGMobject:
    """Render a LaTeX math expression via Matplotlib mathtext into a crisp vector SVGMobject."""
    wrapped = expr if expr.startswith("$") else f"${expr}$"
    digest = hashlib.sha256(wrapped.encode("utf-8")).hexdigest()[:16]
    svg_path = TEX_CACHE / f"v2_{digest}.svg"
    if not svg_path.exists():
        mathtext.math_to_image(wrapped, str(svg_path), format="svg", dpi=300)
        raw = svg_path.read_text(encoding="utf-8")
        # Remove Matplotlib's opaque background rectangle (<g id="patch_1">...</g>)
        cleaned = re.sub(r'<g id="patch_1">.*?</g>', "", raw, count=1, flags=re.DOTALL)
        svg_path.write_text(cleaned, encoding="utf-8")
    mob = SVGMobject(str(svg_path))
    mob.set_fill(color, opacity=1.0)
    mob.set_stroke(width=0)
    if mob.height > 0:
        mob.scale_to_fit_height(height)
    return mob


def label_text(text: str, color: str = C_INK, font_size: int = 26, weight: str = "NORMAL") -> Text:
    return Text(text, font=FONT_DISPLAY, color=color, font_size=font_size, weight=weight)


def mono_text(text: str, color: str = C_MUTED, font_size: int = 20) -> Text:
    return Text(text, font=FONT_MONO, color=color, font_size=font_size)


def make_header(section_tag: str, title: str) -> VGroup:
    tag = mono_text(section_tag.upper(), color=C_TAN, font_size=18)
    head = label_text(title, color=C_INK, font_size=30, weight="BOLD")
    head.next_to(tag, DOWN, aligned_edge=LEFT, buff=0.08)
    grp = VGroup(tag, head)
    grp.to_corner(UP + LEFT, buff=0.45)
    return grp


def make_card(content, padding: float = 0.22, border_color: str = C_BORDER, fill_color: str = C_SURFACE) -> VGroup:
    box = RoundedRectangle(
        corner_radius=0.14,
        width=content.width + 2 * padding,
        height=content.height + 2 * padding,
        stroke_color=border_color,
        stroke_width=2,
        fill_color=fill_color,
        fill_opacity=0.95,
    )
    box.move_to(content.get_center())
    return VGroup(box, content)


def clamp_right(mob, left_x: float = 1.35, max_w: float = 5.35):
    """Scale mob if needed so it never clips past the right edge of the 16:9 frame."""
    if mob.width > max_w:
        mob.scale_to_fit_width(max_w)
    mob.set_x(left_x + mob.width / 2)
    return mob


def make_axes(
    x_range: list[float],
    y_range: list[float],
    x_length: float = 6.2,
    y_length: float = 4.2,
) -> Axes:
    return Axes(
        x_range=x_range,
        y_range=y_range,
        x_length=x_length,
        y_length=y_length,
        axis_config={
            "color": C_AXIS,
            "stroke_width": 2,
            "include_tip": True,
            "tip_width": 0.14,
            "tip_height": 0.14,
            "include_numbers": False,
        },
    )
