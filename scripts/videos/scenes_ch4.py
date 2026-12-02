"""Manim video explanations for Chapter 4 (§4.3, §4.4, §4.5, §4.7, §4.8, §4.9)."""

from __future__ import annotations

import numpy as np
from manim import (
    Create,
    DashedLine,
    Dot,
    DOWN,
    DR,
    FadeIn,
    FadeOut,
    Indicate,
    LEFT,
    Line,
    ORIGIN,
    Rectangle,
    RIGHT,
    ReplacementTransform,
    Scene,
    Transform,
    UL,
    UP,
    VGroup,
    ValueTracker,
    Write,
    always_redraw,
)

from common import (
    C_AXIS,
    C_BAD,
    C_BORDER,
    C_DF,
    C_F,
    C_GOOD,
    C_INK,
    C_MUTED,
    C_SURFACE,
    C_TAN,
    apply_scene_style,
    clamp_right,
    label_text,
    make_axes,
    make_card,
    make_header,
    mono_text,
    tex,
)

apply_scene_style()


class ShapeFromDerivatives(Scene):
    """§4.3: Turning signs of f' and f'' into graph shape, extrema, and inflection points."""

    def construct(self):
        hdr = make_header("§4.3 · Shape of a Graph", "Reading f' and f''")
        self.play(FadeIn(hdr, shift=DOWN * 0.2), run_time=0.6)

        ax = make_axes([-2.4, 2.4, 1], [-3.2, 3.2, 1], x_length=6.0, y_length=4.4)
        ax.shift(LEFT * 2.5 + DOWN * 0.35)

        f = lambda x: x**3 - 3 * x
        df = lambda x: 3 * x**2 - 3

        c_inc1 = ax.plot(f, x_range=[-2.05, -1.0], color=C_GOOD, stroke_width=4.5)
        c_dec = ax.plot(f, x_range=[-1.0, 1.0], color=C_BAD, stroke_width=4.5)
        c_inc2 = ax.plot(f, x_range=[1.0, 2.05], color=C_GOOD, stroke_width=4.5)
        base_curve = ax.plot(f, x_range=[-2.05, 2.05], color=C_F, stroke_width=3.5)

        # Right panel: formulas + sign charts
        fn_eq = tex(r"f(x) = x^3 - 3x", color=C_F, height=0.38)
        df_eq = tex(r"f'(x) = 3(x+1)(x-1)", color=C_DF, height=0.38)
        ddf_eq = tex(r"f''(x) = 6x", color=C_TAN, height=0.38)
        eq_grp = VGroup(fn_eq, df_eq, ddf_eq).arrange(DOWN, aligned_edge=LEFT, buff=0.18)
        eq_card = make_card(eq_grp, padding=0.22)
        eq_card.to_corner(UP + RIGHT, buff=0.45).shift(DOWN * 0.65)
        clamp_right(eq_card)

        self.play(Create(ax), Create(base_curve), FadeIn(eq_card), run_time=1.3)

        # Moving tangent line sweeping across the curve
        x_t = ValueTracker(-1.85)
        dot = always_redraw(lambda: Dot(ax.c2p(x_t.get_value(), f(x_t.get_value())), color=C_TAN, radius=0.08))
        tan_line = always_redraw(
            lambda: Line(
                ax.c2p(x_t.get_value() - 0.75, f(x_t.get_value()) - 0.75 * df(x_t.get_value())),
                ax.c2p(x_t.get_value() + 0.75, f(x_t.get_value()) + 0.75 * df(x_t.get_value())),
                color=C_TAN,
                stroke_width=3.2,
            )
        )
        slope_readout = always_redraw(
            lambda: mono_text(
                f"f'({x_t.get_value():+.2f}) = {df(x_t.get_value()):+.2f}",
                color=C_GOOD if df(x_t.get_value()) > 0.1 else (C_BAD if df(x_t.get_value()) < -0.1 else C_TAN),
                font_size=20,
            ).next_to(eq_card, DOWN, aligned_edge=LEFT, buff=0.25)
        )

        self.add(tan_line, dot, slope_readout)
        self.play(x_t.animate.set_value(-1.0), run_time=1.4)

        max_dot = Dot(ax.c2p(-1, 2), color=C_INK, radius=0.09)
        max_lbl = label_text("Local max (-1, 2)", color=C_GOOD, font_size=18).next_to(max_dot, UP, buff=0.14)
        self.play(Create(c_inc1), FadeIn(max_dot), FadeIn(max_lbl), run_time=0.8)

        self.play(x_t.animate.set_value(0.0), run_time=1.2)
        ip_dot = Dot(ax.c2p(0, 0), color=C_TAN, radius=0.09)
        ip_lbl = label_text("Inflection (0, 0)", color=C_TAN, font_size=18).next_to(ip_dot, RIGHT, buff=0.16)
        self.play(FadeIn(ip_dot), FadeIn(ip_lbl), run_time=0.7)

        self.play(x_t.animate.set_value(1.0), run_time=1.2)
        min_dot = Dot(ax.c2p(1, -2), color=C_INK, radius=0.09)
        min_lbl = label_text("Local min (1, -2)", color=C_BAD, font_size=18).next_to(min_dot, DOWN, buff=0.14)
        self.play(Create(c_dec), FadeIn(min_dot), FadeIn(min_lbl), run_time=0.8)

        self.play(x_t.animate.set_value(1.85), Create(c_inc2), run_time=1.3)
        self.remove(tan_line, dot, slope_readout)

        # Sign maps on the right
        sm1_title = mono_text("f' sign chart (slope):", color=C_DF, font_size=18)
        sm1 = tex(r"+ \;\;\mid_{-1}\;\; - \;\;\mid_{1}\;\; +", color=C_INK, height=0.38)
        sm1_desc = label_text("+ -> - = max   |   - -> + = min", color=C_MUTED, font_size=17)

        sm2_title = mono_text("f'' sign chart (concavity):", color=C_TAN, font_size=18)
        sm2 = tex(r"- \;\;\mid_{0}\;\; +", color=C_INK, height=0.38)
        sm2_desc = label_text("- cap (n)   ->   + cup (U)", color=C_MUTED, font_size=17)

        sm_grp = VGroup(sm1_title, sm1, sm1_desc, sm2_title, sm2, sm2_desc).arrange(DOWN, aligned_edge=LEFT, buff=0.14)
        sm_card = make_card(sm_grp, padding=0.22)
        sm_card.next_to(eq_card, DOWN, aligned_edge=LEFT, buff=0.25)
        clamp_right(sm_card)

        self.play(FadeIn(sm_card, shift=UP * 0.15), run_time=0.9)
        self.wait(2.2)


class LHospitalRule(Scene):
    """§4.4: Geometric zoom showing why 0/0 limits equal the ratio of tangent slopes f'/g'."""

    def construct(self):
        hdr = make_header("§4.4 · l'Hospital's Rule", "Why 0/0 Becomes f' / g'")
        self.play(FadeIn(hdr, shift=DOWN * 0.2), run_time=0.6)

        ax = make_axes([-0.8, 1.8, 0.5], [-0.8, 2.4, 0.5], x_length=5.6, y_length=4.4)
        ax.shift(LEFT * 2.7 + DOWN * 0.35)

        f = lambda x: np.exp(x) - 1.0
        g = lambda x: 2.0 * x + 0.35 * x**2

        cf = ax.plot(f, x_range=[-0.6, 1.2], color=C_F, stroke_width=4)
        cg = ax.plot(g, x_range=[-0.4, 1.0], color=C_DF, stroke_width=4)
        origin_dot = Dot(ax.c2p(0, 0), color=C_TAN, radius=0.08)

        lbl_f = tex(r"f(x)=e^x-1", color=C_F, height=0.34).next_to(ax.c2p(1.1, f(1.1)), LEFT, buff=0.15)
        lbl_g = tex(r"g(x)=2x+0.35x^2", color=C_DF, height=0.34).next_to(ax.c2p(0.85, g(0.85)), RIGHT, buff=0.12)

        self.play(Create(ax), Create(cf), Create(cg), FadeIn(origin_dot), FadeIn(lbl_f), FadeIn(lbl_g), run_time=1.3)

        # Problem on right
        prob = tex(r"\lim_{x\to 0}\frac{e^x-1}{2x+0.35x^2} = \frac{0}{0}", color=C_INK, height=0.55)
        prob_card = make_card(prob, padding=0.20)
        prob_card.to_corner(UP + RIGHT, buff=0.45).shift(DOWN * 0.65)
        clamp_right(prob_card)
        self.play(FadeIn(prob_card), run_time=0.8)

        # Zoom box & tangent lines near x=0
        zoom_note = label_text("Zoom near x = 0: curves act like tangents!", color=C_TAN, font_size=18)
        zoom_note.next_to(prob_card, DOWN, aligned_edge=LEFT, buff=0.24)
        clamp_right(zoom_note)

        tf = ax.plot(lambda x: 1.0 * x, x_range=[-0.6, 1.2], color=C_TAN, stroke_width=2.5)
        tg = ax.plot(lambda x: 2.0 * x, x_range=[-0.4, 1.0], color=C_GOOD, stroke_width=2.5)
        box = Rectangle(width=1.3, height=1.3, color=C_TAN, stroke_width=2.2).move_to(ax.c2p(0, 0))

        self.play(Create(box), FadeIn(zoom_note), run_time=0.8)
        self.play(Create(tf), Create(tg), run_time=1.0)

        approx_eq = tex(r"\frac{f(x)}{g(x)} \approx \frac{f'(0)\,x}{g'(0)\,x} = \frac{f'(0)}{g'(0)} = \frac{1}{2}", color=C_GOOD, height=0.56)
        approx_eq.next_to(zoom_note, DOWN, aligned_edge=LEFT, buff=0.22)
        clamp_right(approx_eq)
        self.play(Write(approx_eq), run_time=1.4)

        # Rewrite cheatsheet card
        r1 = tex(r"0\cdot\infty \;\Rightarrow\; \frac{f}{1/g}", color=C_INK, height=0.40)
        r2 = tex(r"\infty - \infty \;\Rightarrow\; \mathrm{common\ denom.}", color=C_INK, height=0.32)
        r3 = tex(r"1^\infty,\;0^0,\;\infty^0 \;\Rightarrow\; \ln y = g\ln f \;\to\; e^L", color=C_TAN, height=0.34)
        rewrites = VGroup(r1, r2, r3).arrange(DOWN, aligned_edge=LEFT, buff=0.16)
        rcard = make_card(rewrites, padding=0.18, border_color=C_TAN)
        rcard.next_to(approx_eq, DOWN, aligned_edge=LEFT, buff=0.24)
        clamp_right(rcard)
        self.play(FadeIn(rcard, shift=UP * 0.15), run_time=0.9)
        self.wait(2.2)


class CurveSketching(Scene):
    """§4.5: A-H Curve Sketching workflow on f(x) = x^2 / (x - 1)."""

    def construct(self):
        hdr = make_header("§4.5 · Curve Sketching", "The A-H Checklist in Action")
        self.play(FadeIn(hdr, shift=DOWN * 0.2), run_time=0.6)

        ax = make_axes([-3.0, 5.0, 1], [-4.5, 7.5, 2], x_length=6.0, y_length=4.6)
        ax.shift(LEFT * 2.55 + DOWN * 0.35)

        f = lambda x: (x**2) / (x - 1.0)

        fn_tex = tex(r"f(x) = \frac{x^2}{x-1} = x + 1 + \frac{1}{x-1}", color=C_F, height=0.48)
        fn_card = make_card(fn_tex, padding=0.2)
        fn_card.to_corner(UP + RIGHT, buff=0.4).shift(DOWN * 0.65)
        self.play(Create(ax), FadeIn(fn_card), run_time=1.0)

        # Step 1: Domain & VA
        s1 = mono_text("1. VA at x = 1 (denom = 0)", color=C_TAN, font_size=19)
        s1.next_to(fn_card, DOWN, aligned_edge=LEFT, buff=0.24)
        va = DashedLine(ax.c2p(1, -4.5), ax.c2p(1, 7.5), color=C_TAN, stroke_width=2.5)
        va_lbl = mono_text("x=1", color=C_TAN, font_size=16).next_to(ax.c2p(1, 7.2), RIGHT, buff=0.08)
        self.play(FadeIn(s1), Create(va), FadeIn(va_lbl), run_time=0.9)

        # Step 2: Slant asymptote y = x + 1
        s2 = mono_text("2. Slant asymptote y = x + 1", color=C_DF, font_size=19)
        s2.next_to(s1, DOWN, aligned_edge=LEFT, buff=0.16)
        sa = DashedLine(ax.c2p(-3, -2), ax.c2p(5, 6), color=C_DF, stroke_width=2.4)
        sa_lbl = mono_text("y=x+1", color=C_DF, font_size=16).next_to(ax.c2p(4.2, 5.2), RIGHT, buff=0.08)
        self.play(FadeIn(s2), Create(sa), FadeIn(sa_lbl), run_time=0.9)

        # Step 3: Critical points from f'(x) = x(x-2)/(x-1)^2
        s3 = tex(r"f'(x) = \frac{x(x-2)}{(x-1)^2} = 0 \;\Rightarrow\; x=0,\;2", color=C_INK, height=0.45)
        s3.next_to(s2, DOWN, aligned_edge=LEFT, buff=0.20)
        d_max = Dot(ax.c2p(0, 0), color=C_GOOD, radius=0.09)
        l_max = label_text("max (0,0)", color=C_GOOD, font_size=17).next_to(d_max, UL, buff=0.1)
        d_min = Dot(ax.c2p(2, 4), color=C_BAD, radius=0.09)
        l_min = label_text("min (2,4)", color=C_BAD, font_size=17).next_to(d_min, DR, buff=0.1)
        self.play(Write(s3), FadeIn(d_max), FadeIn(l_max), FadeIn(d_min), FadeIn(l_min), run_time=1.1)

        # Step 4: Sketch both branches
        s4 = mono_text("3. Sketch hugging asymptotes!", color=C_GOOD, font_size=19)
        s4.next_to(s3, DOWN, aligned_edge=LEFT, buff=0.20)
        branch_l = ax.plot(f, x_range=[-2.8, 0.78], color=C_F, stroke_width=4.2)
        branch_r = ax.plot(f, x_range=[1.16, 4.9], color=C_F, stroke_width=4.2)
        self.play(FadeIn(s4), Create(branch_l), Create(branch_r), run_time=1.6)
        self.wait(2.2)


class OptimizationProblem(Scene):
    """§4.7: Objective + constraint morphing rectangle + Area curve peak."""

    def construct(self):
        hdr = make_header("§4.7 · Optimization", "Constraint -> One Variable")
        self.play(FadeIn(hdr, shift=DOWN * 0.2), run_time=0.6)

        # Problem statement top right
        prob = label_text("24 ft fence along a river: maximize A = x y", color=C_INK, font_size=19)
        c_eq = tex(r"\mathrm{Constraint:}\ 2x + y = 24 \;\Rightarrow\; y = 24 - 2x", color=C_TAN, height=0.32)
        o_eq = tex(r"\mathrm{Objective:}\ A(x) = x(24 - 2x) = 24x - 2x^2", color=C_F, height=0.32)
        top_grp = VGroup(prob, c_eq, o_eq).arrange(DOWN, aligned_edge=LEFT, buff=0.11)
        top_card = make_card(top_grp, padding=0.16)
        top_card.to_corner(UP + RIGHT, buff=0.4).shift(DOWN * 0.55)
        clamp_right(top_card, left_x=1.15, max_w=5.55)
        self.play(FadeIn(top_card), run_time=0.9)

        # Left side: live river + fenced rectangle
        river = Line(LEFT * 5.8 + DOWN * 1.9, LEFT * 0.8 + DOWN * 1.9, color=C_F, stroke_width=6)
        river_lbl = mono_text("RIVER (no fence needed)", color=C_F, font_size=15).next_to(river, DOWN, buff=0.12)

        x_t = ValueTracker(2.0)
        scale = 0.20  # ft -> scene units

        rect_box = always_redraw(
            lambda: Rectangle(
                width=max(0.1, (24 - 2 * x_t.get_value()) * scale),
                height=max(0.1, x_t.get_value() * scale),
                stroke_color=C_TAN,
                stroke_width=3.5,
                fill_color=C_GOOD,
                fill_opacity=0.22,
            ).move_to(LEFT * 3.3 + DOWN * (1.9 - 0.5 * x_t.get_value() * scale))
        )
        dims_lbl = always_redraw(
            lambda: mono_text(
                f"x = {x_t.get_value():.1f} ft   y = {24 - 2*x_t.get_value():.1f} ft   Area = {x_t.get_value()*(24-2*x_t.get_value()):.1f}",
                color=C_GOOD if abs(x_t.get_value() - 6.0) < 0.25 else C_INK,
                font_size=18,
            ).next_to(river_lbl, DOWN, buff=0.18)
        )

        # Right side: Area graph A(x)
        ax = make_axes([0, 12, 2], [0, 80, 20], x_length=5.3, y_length=3.0)
        ax.to_corner(DOWN + RIGHT, buff=0.4).shift(UP * 0.25)
        a_curve = ax.plot(lambda x: 24 * x - 2 * x**2, x_range=[0, 12], color=C_F, stroke_width=4)
        a_dot = always_redraw(
            lambda: Dot(ax.c2p(x_t.get_value(), x_t.get_value() * (24 - 2 * x_t.get_value())), color=C_TAN, radius=0.09)
        )

        self.play(Create(river), FadeIn(river_lbl), Create(ax), Create(a_curve), run_time=1.1)
        self.add(rect_box, dims_lbl, a_dot)

        self.play(x_t.animate.set_value(10.0), run_time=2.2)
        self.play(x_t.animate.set_value(6.0), run_time=1.5)

        peak = Dot(ax.c2p(6, 72), color=C_GOOD, radius=0.10)
        peak_line = DashedLine(ax.c2p(6, 0), ax.c2p(6, 72), color=C_GOOD, stroke_width=2.2)
        ans = tex(r"A'(x)=24-4x=0 \Rightarrow x=6,\ y=12,\ A_{\max}=72", color=C_GOOD, height=0.33)
        ans.next_to(ax, UP, buff=0.14)
        clamp_right(ans, left_x=1.15, max_w=5.55)
        self.play(FadeIn(peak), Create(peak_line), Write(ans), run_time=1.1)
        self.wait(2.2)


class NewtonsMethod(Scene):
    """§4.8: Sliding down tangent lines to converge on a root."""

    def construct(self):
        hdr = make_header("§4.8 · Newton's Method", "Follow the Tangent Line to the Root")
        self.play(FadeIn(hdr, shift=DOWN * 0.2), run_time=0.6)

        ax = make_axes([0.5, 2.5, 0.5], [-1.5, 3.2, 1], x_length=6.0, y_length=4.4)
        ax.shift(LEFT * 2.5 + DOWN * 0.35)

        f = lambda x: x**2 - 2.0
        df = lambda x: 2.0 * x
        curve = ax.plot(f, x_range=[0.6, 2.25], color=C_F, stroke_width=4)
        root_dot = Dot(ax.c2p(np.sqrt(2), 0), color=C_GOOD, radius=0.08)
        root_lbl = tex(r"\sqrt{2}", color=C_GOOD, height=0.30).next_to(root_dot, UP + LEFT, buff=0.14)

        formula = tex(r"x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}", color=C_TAN, height=0.54)
        f_sub = tex(r"f(x) = x^2 - 2,\quad f'(x) = 2x", color=C_F, height=0.32)
        card = make_card(VGroup(formula, f_sub).arrange(DOWN, buff=0.18), padding=0.20)
        card.to_corner(UP + RIGHT, buff=0.45).shift(DOWN * 0.65)
        clamp_right(card)

        self.play(Create(ax), Create(curve), FadeIn(root_dot), FadeIn(root_lbl), FadeIn(card), run_time=1.2)

        # Iteration 1: x1 = 2.0 -> x2 = 1.5
        x1 = 2.0
        x2 = x1 - f(x1) / df(x1)
        d1 = Dot(ax.c2p(x1, 0), color=C_INK, radius=0.07)
        l1 = tex(r"x_1=2", color=C_INK, height=0.26).next_to(d1, DOWN, buff=0.14)
        v1 = DashedLine(ax.c2p(x1, 0), ax.c2p(x1, f(x1)), color=C_MUTED, stroke_width=2)
        p1 = Dot(ax.c2p(x1, f(x1)), color=C_TAN, radius=0.08)
        t1 = Line(ax.c2p(x2 - 0.15, f(x1) + df(x1) * (x2 - 0.15 - x1)), ax.c2p(x1 + 0.15, f(x1) + df(x1) * 0.15), color=C_TAN, stroke_width=3)

        step1_txt = tex(r"x_2 = 2 - \frac{2}{4} = 1.5", color=C_TAN, height=0.44).next_to(card, DOWN, aligned_edge=LEFT, buff=0.28)

        self.play(FadeIn(d1), FadeIn(l1), Create(v1), FadeIn(p1), run_time=0.8)
        self.play(Create(t1), Write(step1_txt), run_time=1.0)

        d2 = Dot(ax.c2p(x2, 0), color=C_DF, radius=0.07)
        l2 = tex(r"x_2=1.5", color=C_DF, height=0.26).next_to(d2, DOWN, buff=0.14)
        self.play(FadeIn(d2), FadeIn(l2), run_time=0.7)

        # Iteration 2: x2 = 1.5 -> x3 = 1.4167
        x3 = x2 - f(x2) / df(x2)
        v2 = DashedLine(ax.c2p(x2, 0), ax.c2p(x2, f(x2)), color=C_MUTED, stroke_width=2)
        p2 = Dot(ax.c2p(x2, f(x2)), color=C_DF, radius=0.08)
        t2 = Line(ax.c2p(x3 - 0.1, f(x2) + df(x2) * (x3 - 0.1 - x2)), ax.c2p(x2 + 0.1, f(x2) + df(x2) * 0.1), color=C_DF, stroke_width=3)
        step2_txt = tex(r"x_3 = 1.5 - \frac{0.25}{3} \approx 1.4167", color=C_GOOD, height=0.44).next_to(step1_txt, DOWN, aligned_edge=LEFT, buff=0.22)

        self.play(Create(v2), FadeIn(p2), Create(t2), Write(step2_txt), run_time=1.1)

        fail_note = label_text("Fails if f'(x_n) = 0 (horizontal tangent)", color=C_BAD, font_size=18)
        fail_note.next_to(step2_txt, DOWN, aligned_edge=LEFT, buff=0.28)
        clamp_right(fail_note)
        self.play(FadeIn(fail_note), run_time=0.7)
        self.wait(2.2)


class AntiderivativesScene(Scene):
    """§4.9: Why +C creates a family of curves, and how an initial condition picks one."""

    def construct(self):
        hdr = make_header("§4.9 · Antiderivatives", "Running Derivatives Backwards (+ C)")
        self.play(FadeIn(hdr, shift=DOWN * 0.2), run_time=0.6)

        ax = make_axes([-2.2, 2.2, 1], [-2.5, 4.5, 1], x_length=5.8, y_length=4.5)
        ax.shift(LEFT * 2.6 + DOWN * 0.35)

        cs = [-2, -1, 0, 1, 2]
        curves = VGroup(*[
            ax.plot(lambda x, c=c: 0.6 * x**2 + c, x_range=[-1.9, 1.9], color=C_F, stroke_width=2.8)
            for c in cs
        ])
        for c_mob in curves:
            c_mob.set_fill(opacity=0)
            c_mob.set_stroke(opacity=0.65)

        eq1 = tex(r"f(x) = 1.2x \;\Rightarrow\; F(x) = 0.6x^2 + C", color=C_F, height=0.35)
        eq_card = make_card(eq1, padding=0.18)
        eq_card.to_corner(UP + RIGHT, buff=0.45).shift(DOWN * 0.65)
        clamp_right(eq_card)

        self.play(Create(ax), Create(curves), FadeIn(eq_card), run_time=1.3)

        # Show equal slopes at x = 1
        tan_segs = VGroup(*[
            Line(
                ax.c2p(1 - 0.45, 0.6 + c - 0.45 * 1.2),
                ax.c2p(1 + 0.45, 0.6 + c + 0.45 * 1.2),
                color=C_TAN,
                stroke_width=3,
            )
            for c in cs
        ])
        slope_note = label_text("Same slope f(1) at every curve -> +C!", color=C_TAN, font_size=19)
        slope_note.next_to(eq_card, DOWN, aligned_edge=LEFT, buff=0.24)
        self.play(Create(tan_segs), FadeIn(slope_note), run_time=1.0)
        self.wait(0.8)

        # Initial Value Problem picks C = 2
        ivp = tex(r"\mathrm{Given}\ F(0) = 2 \;\Rightarrow\; C = 2", color=C_GOOD, height=0.38)
        ivp.next_to(slope_note, DOWN, aligned_edge=LEFT, buff=0.22)
        pt = Dot(ax.c2p(0, 2), color=C_GOOD, radius=0.10)
        winner = ax.plot(lambda x: 0.6 * x**2 + 2, x_range=[-1.9, 1.9], color=C_GOOD, stroke_width=4.8)

        self.play(FadeOut(tan_segs), curves.animate.set_stroke(opacity=0.22), FadeIn(pt), Create(winner), Write(ivp), run_time=1.2)

        # Essential backwards rules
        rules = VGroup(
            tex(r"\int x^n\,dx = \frac{x^{n+1}}{n+1}+C\ (n\neq -1)", color=C_INK, height=0.42),
            tex(r"\int \frac{1}{x}\,dx = \ln|x|+C,\quad \int e^x\,dx = e^x+C", color=C_INK, height=0.42),
            tex(r"\int \cos x\,dx = \sin x+C,\quad \int \sin x\,dx = -\cos x+C", color=C_INK, height=0.38),
        ).arrange(DOWN, aligned_edge=LEFT, buff=0.14)
        rcard = make_card(rules, padding=0.18)
        rcard.next_to(ivp, DOWN, aligned_edge=LEFT, buff=0.24)
        clamp_right(rcard)
        self.play(FadeIn(rcard), run_time=0.9)
        self.wait(2.2)
