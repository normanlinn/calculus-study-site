"""Manim video explanations for Chapter 5 (§5.1, §5.2, §5.3, §5.4, §5.5)."""

from __future__ import annotations

import numpy as np
from manim import (
    Create,
    DashedLine,
    Dot,
    DOWN,
    FadeIn,
    FadeOut,
    LEFT,
    Line,
    Polygon,
    Rectangle,
    RIGHT,
    Scene,
    UP,
    VGroup,
    ValueTracker,
    Write,
    always_redraw,
)

from common import (
    C_BAD,
    C_DF,
    C_F,
    C_GOOD,
    C_INK,
    C_MUTED,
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


class AreasAndDistances(Scene):
    """§5.1: Riemann rectangles L_n, R_n, M_n and convergence as n grows."""

    def construct(self):
        hdr = make_header("§5.1 · Areas & Distances", "Left, Right & Midpoint Rectangles")
        self.play(FadeIn(hdr, shift=DOWN * 0.2), run_time=0.6)

        ax = make_axes([0, 2.3, 0.5], [0, 4.5, 1], x_length=6.0, y_length=4.4)
        ax.shift(LEFT * 2.55 + DOWN * 0.35)
        f = lambda x: x**2
        curve = ax.plot(f, x_range=[0, 2.05], color=C_F, stroke_width=4.2)

        rule_dx = tex(r"\Delta x = \frac{b-a}{n} = \frac{2-0}{4} = 0.5", color=C_TAN, height=0.42)
        card = make_card(rule_dx, padding=0.18)
        card.to_corner(UP + RIGHT, buff=0.45).shift(DOWN * 0.65)
        clamp_right(card)
        self.play(Create(ax), Create(curve), FadeIn(card), run_time=1.1)

        def make_rects(n: int, mode: str, color: str):
            dx = 2.0 / n
            rects = VGroup()
            total = 0.0
            for i in range(n):
                x0 = i * dx
                if mode == "L":
                    xs = x0
                elif mode == "R":
                    xs = x0 + dx
                else:
                    xs = x0 + 0.5 * dx
                h = f(xs)
                total += h * dx
                p0 = ax.c2p(x0, 0)
                p1 = ax.c2p(x0 + dx, max(h, 0.01))
                w_sc = p1[0] - p0[0]
                h_sc = p1[1] - p0[1]
                r = Rectangle(
                    width=w_sc,
                    height=h_sc,
                    stroke_color=color,
                    stroke_width=2.0 if n <= 12 else 1.0,
                    fill_color=color,
                    fill_opacity=0.28,
                )
                r.move_to([p0[0] + w_sc / 2, p0[1] + h_sc / 2, 0])
                rects.add(r)
            return rects, total

        # L4
        l4, l4_val = make_rects(4, "L", C_BAD)
        lbl = mono_text(f"Left L4 = {l4_val:.3f} (under)", color=C_BAD, font_size=18)
        lbl.next_to(card, DOWN, aligned_edge=LEFT, buff=0.24)
        clamp_right(lbl)
        self.play(FadeIn(l4), FadeIn(lbl), run_time=0.9)
        self.wait(0.8)

        # R4
        r4, r4_val = make_rects(4, "R", C_TAN)
        lbl_r = mono_text(f"Right R4 = {r4_val:.3f} (over)", color=C_TAN, font_size=18)
        lbl_r.next_to(card, DOWN, aligned_edge=LEFT, buff=0.24)
        clamp_right(lbl_r)
        self.play(FadeOut(l4), FadeOut(lbl), FadeIn(r4), FadeIn(lbl_r), run_time=0.9)
        self.wait(0.8)

        # M4
        m4, m4_val = make_rects(4, "M", C_GOOD)
        lbl_m = mono_text(f"Midpoint M4 = {m4_val:.3f} (best)", color=C_GOOD, font_size=18)
        lbl_m.next_to(card, DOWN, aligned_edge=LEFT, buff=0.24)
        clamp_right(lbl_m)
        self.play(FadeOut(r4), FadeOut(lbl_r), FadeIn(m4), FadeIn(lbl_m), run_time=0.9)
        self.wait(0.8)

        # Refine n -> 12 -> 32
        cur_rects, cur_lbl = m4, lbl_m
        for n in [12, 32]:
            nxt, val = make_rects(n, "R", C_F)
            nxt_lbl = mono_text(f"n = {n}: R_{n} = {val:.3f} -> 2.667", color=C_F, font_size=18)
            nxt_lbl.next_to(card, DOWN, aligned_edge=LEFT, buff=0.24)
            clamp_right(nxt_lbl)
            self.play(FadeOut(cur_rects), FadeOut(cur_lbl), FadeIn(nxt), FadeIn(nxt_lbl), run_time=0.8)
            cur_rects, cur_lbl = nxt, nxt_lbl
            self.wait(0.4)

        exact = tex(r"\mathrm{Exact\ area} = \lim_{n\to\infty}\sum_{i=1}^n f(x_i)\Delta x = \frac{8}{3}", color=C_GOOD, height=0.48)
        exact.next_to(cur_lbl, DOWN, aligned_edge=LEFT, buff=0.26)
        clamp_right(exact)
        self.play(Write(exact), run_time=1.0)
        self.wait(2.2)


class DefiniteIntegral(Scene):
    """§5.2: Definite integral as net signed area (+ above, - below) and geometry shortcuts."""

    def construct(self):
        hdr = make_header("§5.2 · The Definite Integral", "Net Signed Area: Above (+) vs Below (-)")
        self.play(FadeIn(hdr, shift=DOWN * 0.2), run_time=0.6)

        ax = make_axes([-0.4, 3.6, 1], [-2.5, 2.5, 1], x_length=6.2, y_length=4.4)
        ax.shift(LEFT * 2.45 + DOWN * 0.35)

        # f(x) = 2 - x on [0, 3]: triangle +2 on [0,2], triangle -0.5 on [2,3]
        f = lambda x: 2.0 - x
        line = ax.plot(f, x_range=[0, 3.0], color=C_F, stroke_width=4.2)

        def_eq = tex(r"\int_a^b f(x)\,dx = \lim_{n\to\infty}\sum_{i=1}^n f(x_i)\Delta x", color=C_INK, height=0.52)
        card = make_card(def_eq, padding=0.20)
        card.to_corner(UP + RIGHT, buff=0.4).shift(DOWN * 0.65)
        self.play(Create(ax), Create(line), FadeIn(card), run_time=1.2)

        # Positive triangle [0,2]
        pos_poly = Polygon(
            ax.c2p(0, 0), ax.c2p(0, 2), ax.c2p(2, 0),
            color=C_GOOD, stroke_width=2, fill_color=C_GOOD, fill_opacity=0.35,
        )
        pos_lbl = tex(r"+2", color=C_GOOD, height=0.34).move_to(ax.c2p(0.65, 0.65))
        self.play(FadeIn(pos_poly), FadeIn(pos_lbl), run_time=0.9)

        # Negative triangle [2,3]
        neg_poly = Polygon(
            ax.c2p(2, 0), ax.c2p(3, 0), ax.c2p(3, -1),
            color=C_BAD, stroke_width=2, fill_color=C_BAD, fill_opacity=0.35,
        )
        neg_lbl = tex(r"-0.5", color=C_BAD, height=0.30).move_to(ax.c2p(2.7, -0.35))
        self.play(FadeIn(neg_poly), FadeIn(neg_lbl), run_time=0.9)

        net_eq = tex(r"\int_0^3 (2-x)\,dx = (+2) + (-0.5) = 1.5", color=C_TAN, height=0.45)
        net_eq.next_to(card, DOWN, aligned_edge=LEFT, buff=0.28)
        self.play(Write(net_eq), run_time=1.0)

        # Key properties card
        p1 = tex(r"\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx", color=C_INK, height=0.44)
        p2 = tex(r"\int_a^c f + \int_c^b f = \int_a^b f,\quad \int_a^a f = 0", color=C_INK, height=0.44)
        p_grp = VGroup(p1, p2).arrange(DOWN, aligned_edge=LEFT, buff=0.16)
        p_card = make_card(p_grp, padding=0.18, border_color=C_TAN)
        p_card.next_to(net_eq, DOWN, aligned_edge=LEFT, buff=0.26)
        self.play(FadeIn(p_card), run_time=0.9)
        self.wait(2.2)


class FundamentalTheorem(Scene):
    """§5.3: FTC Part 1 (rate of area accumulation) and FTC Part 2 (F(b) - F(a))."""

    def construct(self):
        hdr = make_header("§5.3 · Fundamental Theorem", "Derivatives & Integrals Undo Each Other")
        self.play(FadeIn(hdr, shift=DOWN * 0.2), run_time=0.6)

        ax = make_axes([0, 4.2, 1], [0, 3.6, 1], x_length=6.0, y_length=4.4)
        ax.shift(LEFT * 2.55 + DOWN * 0.35)

        f = lambda x: 0.4 * (x - 2.0) ** 2 + 0.8
        curve = ax.plot(f, x_range=[0.2, 3.8], color=C_F, stroke_width=4.2)
        self.play(Create(ax), Create(curve), run_time=1.0)

        # FTC Part 1: moving x from 1.0 to 3.0 with shaded area + thin strip dx
        x_t = ValueTracker(1.2)
        shaded = always_redraw(
            lambda: ax.get_area(curve, x_range=[0.5, x_t.get_value()], color=C_F, opacity=0.28)
        )
        strip = always_redraw(
            lambda: ax.get_area(
                curve,
                x_range=[x_t.get_value(), min(3.75, x_t.get_value() + 0.16)],
                color=C_TAN,
                opacity=0.75,
            )
        )
        g_lbl = always_redraw(
            lambda: tex(r"x", color=C_TAN, height=0.24).next_to(ax.c2p(x_t.get_value(), 0), DOWN, buff=0.12)
        )

        ftc1_title = mono_text("FTC Part 1 (area rate):", color=C_TAN, font_size=18)
        ftc1_eq = tex(r"g(x)=\int_a^x f(t)\,dt \;\Rightarrow\; g'(x)=f(x)", color=C_INK, height=0.42)
        ftc1_chain = tex(r"\frac{d}{dx}\int_a^{u(x)} f(t)\,dt = f(u(x))\,u'(x)", color=C_TAN, height=0.45)
        c1 = make_card(VGroup(ftc1_title, ftc1_eq, ftc1_chain).arrange(DOWN, aligned_edge=LEFT, buff=0.14), padding=0.18)
        c1.to_corner(UP + RIGHT, buff=0.38).shift(DOWN * 0.65)
        clamp_right(c1)

        self.add(shaded, strip, g_lbl)
        self.play(FadeIn(c1), run_time=0.8)
        self.play(x_t.animate.set_value(3.1), run_time=2.4)
        self.wait(0.5)

        # FTC Part 2 card below
        ftc2_title = mono_text("FTC Part 2 (definite integral):", color=C_GOOD, font_size=18)
        ftc2_eq = tex(r"\int_a^b f(x)\,dx = F(b) - F(a)\quad (F'=f)", color=C_GOOD, height=0.42)
        ftc2_note = label_text("Check: f must be continuous on [a, b]!", color=C_BAD, font_size=17)
        c2 = make_card(VGroup(ftc2_title, ftc2_eq, ftc2_note).arrange(DOWN, aligned_edge=LEFT, buff=0.14), padding=0.18, border_color=C_GOOD)
        c2.next_to(c1, DOWN, aligned_edge=LEFT, buff=0.22)
        clamp_right(c2)
        self.play(FadeIn(c2, shift=UP * 0.15), run_time=1.0)
        self.wait(2.2)


class NetChangeTheorem(Scene):
    """§5.4: Indefinite integrals, Net Change Theorem, and Displacement vs Total Distance."""

    def construct(self):
        hdr = make_header("§5.4 · Net Change Theorem", "Displacement vs. Total Distance")
        self.play(FadeIn(hdr, shift=DOWN * 0.2), run_time=0.6)

        ax = make_axes([0, 4.3, 1], [-2.5, 2.5, 1], x_length=6.0, y_length=3.6)
        ax.to_corner(UP + LEFT, buff=0.5).shift(DOWN * 1.15)
        v_fn = lambda t: 2.0 - t
        v_line = ax.plot(v_fn, x_range=[0, 4.0], color=C_F, stroke_width=4.2)
        v_lbl = tex(r"v(t) = 2 - t", color=C_F, height=0.34).next_to(ax.c2p(0.6, 1.4), RIGHT, buff=0.2)

        pos_area = Polygon(ax.c2p(0, 0), ax.c2p(0, 2), ax.c2p(2, 0), color=C_GOOD, fill_color=C_GOOD, fill_opacity=0.32, stroke_width=2)
        neg_area = Polygon(ax.c2p(2, 0), ax.c2p(4, 0), ax.c2p(4, -2), color=C_BAD, fill_color=C_BAD, fill_opacity=0.32, stroke_width=2)

        self.play(Create(ax), Create(v_line), FadeIn(v_lbl), FadeIn(pos_area), FadeIn(neg_area), run_time=1.3)

        # 1D motion track underneath
        track = Line(LEFT * 5.2 + DOWN * 2.5, LEFT * 0.4 + DOWN * 2.5, color=C_MUTED, stroke_width=3)
        t0_mark = mono_text("s=0", color=C_MUTED, font_size=16).next_to(track.get_start(), DOWN, buff=0.1)
        t2_mark = mono_text("s=+2", color=C_GOOD, font_size=16).next_to(track.get_end(), DOWN, buff=0.1)

        t_trk = ValueTracker(0.0)
        # position s(t) = 2t - 0.5 t^2 goes 0 -> 2 -> 0
        particle = always_redraw(
            lambda: Dot(
                track.point_from_proportion((2 * t_trk.get_value() - 0.5 * t_trk.get_value() ** 2) / 2.0),
                color=C_TAN,
                radius=0.11,
            )
        )
        t_readout = always_redraw(
            lambda: mono_text(
                f"t = {t_trk.get_value():.1f}   s(t) = {2*t_trk.get_value() - 0.5*t_trk.get_value()**2:.2f} m",
                color=C_TAN,
                font_size=18,
            ).next_to(track, UP, buff=0.16)
        )

        self.play(Create(track), FadeIn(t0_mark), FadeIn(t2_mark), run_time=0.6)
        self.add(particle, t_readout)
        self.play(t_trk.animate.set_value(2.0), run_time=1.4)
        self.play(t_trk.animate.set_value(4.0), run_time=1.4)

        # Right side summary cards
        disp_card = make_card(
            VGroup(
                mono_text("Displacement (net change):", color=C_F, font_size=18),
                tex(r"\int_0^4 v(t)\,dt = (+2) + (-2) = 0\ \mathrm{m}", color=C_INK, height=0.42),
            ).arrange(DOWN, aligned_edge=LEFT, buff=0.12),
            padding=0.18,
        )
        disp_card.to_corner(UP + RIGHT, buff=0.4).shift(DOWN * 0.7)
        clamp_right(disp_card)

        dist_card = make_card(
            VGroup(
                mono_text("Total distance (split at v=0):", color=C_GOOD, font_size=18),
                tex(r"\int_0^4 |v(t)|\,dt = 2 + 2 = 4\ \mathrm{m}", color=C_GOOD, height=0.42),
            ).arrange(DOWN, aligned_edge=LEFT, buff=0.12),
            padding=0.18,
            border_color=C_GOOD,
        )
        dist_card.next_to(disp_card, DOWN, aligned_edge=LEFT, buff=0.26)
        clamp_right(dist_card)

        self.play(FadeIn(disp_card), FadeIn(dist_card), run_time=1.0)
        self.wait(2.2)


class SubstitutionRule(Scene):
    """§5.5: u-substitution as chain rule backwards + changing limits on definite integrals."""

    def construct(self):
        hdr = make_header("§5.5 · Substitution Rule", "Chain Rule Backwards & Limit Change")
        self.play(FadeIn(hdr, shift=DOWN * 0.2), run_time=0.6)

        # Top formula walkthrough (left)
        step1 = tex(r"\int_0^1 2x\,(x^2+1)^2\,dx", color=C_INK, height=0.58)
        sub_u = tex(r"u = x^2 + 1", color=C_TAN, height=0.38)
        sub_du = tex(r"du = 2x\,dx", color=C_DF, height=0.34)
        sub_lim = tex(r"x=0 \Rightarrow u=1,\quad x=1 \Rightarrow u=2", color=C_GOOD, height=0.34)

        step2 = tex(r"= \int_1^2 u^2\,du = \left[\frac{u^3}{3}\right]_1^2 = \frac{8}{3} - \frac{1}{3} = \frac{7}{3}", color=C_GOOD, height=0.62)

        left_col = VGroup(step1, sub_u, sub_du, sub_lim, step2).arrange(DOWN, aligned_edge=LEFT, buff=0.22)
        left_col.to_edge(LEFT, buff=0.55).shift(DOWN * 0.35)

        self.play(Write(step1), run_time=0.9)
        self.play(FadeIn(sub_u, shift=RIGHT * 0.15), run_time=0.7)
        self.play(FadeIn(sub_du, shift=RIGHT * 0.15), run_time=0.7)
        self.play(FadeIn(sub_lim, shift=RIGHT * 0.15), run_time=0.8)
        self.play(Write(step2), run_time=1.3)

        # Right side: geometric equality of areas in x-space vs u-space
        ax_x = make_axes([0, 1.3, 0.5], [0, 9, 3], x_length=4.3, y_length=2.1)
        ax_x.to_corner(UP + RIGHT, buff=0.5).shift(DOWN * 0.65)
        fx = ax_x.plot(lambda x: 2 * x * (x**2 + 1) ** 2, x_range=[0, 1.05], color=C_F, stroke_width=3.5)
        ax_x_area = ax_x.get_area(fx, x_range=[0, 1.0], color=C_F, opacity=0.35)
        lx = mono_text("x in [0, 1]: Area = 7/3", color=C_F, font_size=16).next_to(ax_x, UP, buff=0.08)

        ax_u = make_axes([0, 2.4, 1], [0, 5, 2], x_length=4.3, y_length=2.1)
        ax_u.to_corner(DOWN + RIGHT, buff=0.5).shift(UP * 0.25)
        fu = ax_u.plot(lambda u: u**2, x_range=[0.8, 2.1], color=C_GOOD, stroke_width=3.5)
        ax_u_area = ax_u.get_area(fu, x_range=[1.0, 2.0], color=C_GOOD, opacity=0.35)
        lu = mono_text("u in [1, 2]: Same Area = 7/3!", color=C_GOOD, font_size=16).next_to(ax_u, UP, buff=0.08)

        self.play(Create(ax_x), Create(fx), FadeIn(ax_x_area), FadeIn(lx), run_time=1.0)
        self.play(Create(ax_u), Create(fu), FadeIn(ax_u_area), FadeIn(lu), run_time=1.1)
        self.wait(2.2)
