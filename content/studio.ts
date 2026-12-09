export type StudioTabId = "5-1" | "5-2" | "5-3" | "5-4" | "5-5" | "quiz5" | "quiz6" | "mt3s" | "mt3p" | "final";

export interface StudioTab {
  id: StudioTabId;
  label: string;
  slug: string;
}

export interface StudioVis {
  kind: "curve" | "riemann" | "area" | "ftc" | "motion" | "ladder" | "rect_parabola";
  fn?: (x: number) => number;
  a?: number;
  b?: number;
  n?: number;
  mode?: "L" | "R" | "M";
  xmin?: number;
  xmax?: number;
  ymin?: number;
  ymax?: number;
  tangentAt?: number;
  holeAt?: [number, number];
  label?: string;
}

export interface StudioStep {
  title: string;
  math: string;
  say: string;
}

export interface StudioProblem {
  id: string;
  tab: StudioTabId;
  topic: string;
  question: string;
  answer: string;
  vis: StudioVis;
  steps: StudioStep[];
}

export interface AudioMeta {
  e: "g" | "s";
  s: number[];
}

export const STUDIO_TABS: StudioTab[] = [
  { id: "5-1", label: "1. §5.1 Areas", slug: "5-1" },
  { id: "5-2", label: "2. §5.2 Integrals", slug: "5-2" },
  { id: "5-3", label: "3. §5.3 FTC", slug: "5-3" },
  { id: "5-4", label: "4. §5.4 Net Change", slug: "5-4" },
  { id: "5-5", label: "5. §5.5 u-Sub", slug: "5-5" },
  { id: "quiz5", label: "6. Sample quiz", slug: "quiz-5-practice" },
  { id: "quiz6", label: "7. Ch. 5 practice set", slug: "quiz-6" },
  { id: "mt3s", label: "8. Sample Ch. 4–5 exam", slug: "midterm-3-solved" },
  { id: "mt3p", label: "9. Sample exam, Ch. 4–5", slug: "midterm-3-practice" },
  { id: "final", label: "10. Sample final", slug: "final-practice" }
];

export const STUDIO_PROBLEMS: StudioProblem[] = [
  // 1. §5.1 Areas and Distances (5)
  {
    id: "p51-1", tab: "5-1", topic: "§5.1 Right Riemann Sum",
    question: "Estimate the area under f(x) = x² on [0, 2] using R₄ (4 rectangles, right endpoints).",
    answer: "R₄ = 3.75 (15/4)",
    vis: { kind: "riemann", fn: (x: number) => x*x, a: 0, b: 2, n: 4, mode: "R", xmin: -0.2, xmax: 2.3, ymin: 0, ymax: 4.5, label: "R₄ on [0, 2] for f(x) = x²" },
    steps: [
      { title: "Compute width Δx", math: "Δx = (b − a) / n = (2 − 0) / 4 = 0.5", say: "Divide the interval length 2 by 4 rectangles to get width delta x equals 0.5." },
      { title: "List right endpoints", math: "x₁ = 0.5,  x₂ = 1.0,  x₃ = 1.5,  x₄ = 2.0", say: "Starting from 0 and stepping by 0.5, the four right endpoints are 0.5, 1, 1.5, and 2." },
      { title: "Sum heights × Δx", math: "R₄ = 0.5 · (0.5² + 1² + 1.5² + 2²) = 0.5 · (0.25 + 1 + 2.25 + 4) = 3.75", say: "Square each endpoint, add them to get 7.5, and multiply by 0.5 to get 3.75." }
    ]
  },
  {
    id: "p51-2", tab: "5-1", topic: "§5.1 Left Riemann Sum",
    question: "Estimate the area under f(x) = x² on [0, 2] using L₄ (4 rectangles, left endpoints).",
    answer: "L₄ = 1.75 (7/4)",
    vis: { kind: "riemann", fn: (x: number) => x*x, a: 0, b: 2, n: 4, mode: "L", xmin: -0.2, xmax: 2.3, ymin: 0, ymax: 4.5, label: "L₄ on [0, 2] for f(x) = x²" },
    steps: [
      { title: "Use Δx = 0.5 and left endpoints", math: "x₀ = 0,  x₁ = 0.5,  x₂ = 1.0,  x₃ = 1.5", say: "Same subintervals of width 0.5, but now pick the left edge of each interval: 0, 0.5, 1, and 1.5." },
      { title: "Evaluate heights f(xᵢ)", math: "f(0) = 0,  f(0.5) = 0.25,  f(1) = 1,  f(1.5) = 2.25", say: "Square each left endpoint to get heights 0, 0.25, 1, and 2.25." },
      { title: "Multiply by Δx", math: "L₄ = 0.5 · (0 + 0.25 + 1 + 2.25) = 0.5 · 3.5 = 1.75", say: "Add the heights to get 3.5, times 0.5 gives 1.75. Notice L 4 underestimates because x squared is increasing." }
    ]
  },
  {
    id: "p51-3", tab: "5-1", topic: "§5.1 Midpoint Rule",
    question: "Estimate the area under f(x) = x³ on [0, 2] with M₂.",
    answer: "M₂ = 3.5 (7/2)",
    vis: { kind: "riemann", fn: (x: number) => x*x*x, a: 0, b: 2, n: 2, mode: "M", xmin: -0.2, xmax: 2.3, ymin: 0, ymax: 8.5, label: "M₂ on [0, 2] for f(x) = x³" },
    steps: [
      { title: "Split [0, 2] into 2 subintervals", math: "Δx = (2 − 0) / 2 = 1\nIntervals: [0, 1] and [1, 2]", say: "With 2 rectangles on 0 to 2, each subinterval has width 1: from 0 to 1, and from 1 to 2." },
      { title: "Find midpoints", math: "m₁ = 0.5,   m₂ = 1.5", say: "The midpoints of those two intervals are 0.5 and 1.5." },
      { title: "Compute M₂", math: "M₂ = 1 · (0.5³ + 1.5³) = 0.125 + 3.375 = 3.5", say: "Cube 0.5 to get 0.125 and cube 1.5 to get 3.375. Their sum times 1 is 3.5." }
    ]
  },
  {
    id: "p51-4", tab: "5-1", topic: "§5.1 Distance from Velocity Table",
    question: "Speed at t = 0, 1, 2, 3 s is v = 2, 4, 7, 9 m/s. Estimate distance in 3 s using left and right endpoints.",
    answer: "Left = 13 m; Right = 20 m",
    vis: { kind: "riemann", fn: (t: number) => 2 + 2.3*t, a: 0, b: 3, n: 3, mode: "L", xmin: -0.2, xmax: 3.3, ymin: 0, ymax: 10, label: "Velocity table on [0, 3] with Δt = 1 s" },
    steps: [
      { title: "Read Δt from table", math: "Δt = 1 second, n = 3 intervals ([0,1], [1,2], [2,3])", say: "Readings are every 1 second, so delta t is 1, and there are three 1-second intervals." },
      { title: "Left-endpoint estimate", math: "L₃ = 1 · (v(0) + v(1) + v(2)) = 1 · (2 + 4 + 7) = 13 m", say: "Using the speed at the start of each second gives 2 plus 4 plus 7, equals 13 meters." },
      { title: "Right-endpoint estimate", math: "R₃ = 1 · (v(1) + v(2) + v(3)) = 1 · (4 + 7 + 9) = 20 m", say: "Using the speed at the end of each second gives 4 plus 7 plus 9, equals 20 meters." }
    ]
  },
  {
    id: "p51-5", tab: "5-1", topic: "§5.1 Limit of Right Sums",
    question: "Write the area under f(x) = x² on [1, 4] as a limit of right sums. (Don't evaluate.)",
    answer: "lim(n→∞) Σ(i=1 to n) (3/n)(1 + 3i/n)²",
    vis: { kind: "riemann", fn: (x: number) => x*x, a: 1, b: 4, n: 8, mode: "R", xmin: 0.5, xmax: 4.3, ymin: 0, ymax: 17, label: "Right sums on [1, 4]: Δx = 3/n, xᵢ = 1 + 3i/n" },
    steps: [
      { title: "Find Δx in terms of n", math: "Δx = (4 − 1) / n = 3 / n", say: "The interval from 1 to 4 has length 3, so with n rectangles, delta x is 3 over n." },
      { title: "Find the i-th right endpoint xᵢ", math: "xᵢ = a + i·Δx = 1 + 3i/n", say: "Start at left endpoint a equals 1 and take i steps of size 3 over n: x i equals 1 plus 3 i over n." },
      { title: "Assemble lim Σ f(xᵢ) Δx", math: "Area = lim(n → ∞) Σ(i=1..n) (1 + 3i/n)² · (3/n)", say: "Plug x i into f of x equals x squared, multiply by delta x equals 3 over n, sum from i equals 1 to n, and take the limit as n approaches infinity." }
    ]
  },

  // 2. §5.2 The Definite Integral (6)
  {
    id: "p52-1", tab: "5-2", topic: "§5.2 Area Geometry (Trapezoid)",
    question: "Evaluate ∫₀³ (2x + 1) dx by interpreting it as an area.",
    answer: "12",
    vis: { kind: "area", fn: (x: number) => 2*x + 1, a: 0, b: 3, xmin: -0.3, xmax: 3.5, ymin: 0, ymax: 8, label: "Trapezoid under y = 2x + 1 on [0, 3]" },
    steps: [
      { title: "Sketch the line on [0, 3]", math: "At x = 0: y = 1\nAt x = 3: y = 7  (line stays above x-axis)", say: "y equals 2x plus 1 is a straight line going from height 1 at x equals 0 up to height 7 at x equals 3." },
      { title: "Recognize a trapezoid", math: "b₁ = 1,  b₂ = 7,  width h = 3", say: "The region under the line is a trapezoid with parallel vertical sides 1 and 7, and width 3." },
      { title: "Compute trapezoid area", math: "Area = (b₁ + b₂)/2 · h = (1 + 7)/2 · 3 = 4 · 3 = 12", say: "Average the two heights: 1 plus 7 over 2 is 4, times width 3 gives 12." }
    ]
  },
  {
    id: "p52-2", tab: "5-2", topic: "§5.2 Semicircle Area",
    question: "Evaluate ∫₋₂² √(4 − x²) dx.",
    answer: "2π",
    vis: { kind: "area", fn: (x: number) => Math.sqrt(Math.max(0, 4 - x*x)), a: -2, b: 2, xmin: -2.5, xmax: 2.5, ymin: -0.3, ymax: 2.5, label: "Upper semicircle of radius r = 2" },
    steps: [
      { title: "Identify the curve", math: "y = √(4 − x²)  ⇒  x² + y² = 4 with y ≥ 0", say: "y equals square root of 4 minus x squared is the upper half of a circle centered at the origin with radius 2." },
      { title: "Check limits [−2, 2]", math: "Covers the full semicircle from x = −2 to x = 2.", say: "The integral runs from minus 2 to 2, which covers the entire top half of the circle." },
      { title: "Use ½ π r²", math: "Area = (1/2) π (2)² = 2π", say: "Half the area of a radius-2 circle is one-half pi times 2 squared, which equals 2 pi." }
    ]
  },
  {
    id: "p52-3", tab: "5-2", topic: "§5.2 Signed Areas",
    question: "Evaluate ∫₀⁴ (x − 2) dx using areas.",
    answer: "0",
    vis: { kind: "area", fn: (x: number) => x - 2, a: 0, b: 4, xmin: -0.3, xmax: 4.3, ymin: -2.5, ymax: 2.5, label: "Negative triangle on [0,2] cancels positive on [2,4]" },
    steps: [
      { title: "Find where the line crosses the x-axis", math: "x − 2 = 0 at x = 2.\nBelow axis on [0, 2]; above axis on [2, 4].", say: "The line y equals x minus 2 crosses the x-axis at x equals 2. It's below the axis from 0 to 2, and above from 2 to 4." },
      { title: "Compute each triangle's area", math: "A₁ (below) = ½(2)(2) = 2  (counts as −2)\nA₂ (above) = ½(2)(2) = 2  (counts as +2)", say: "Both triangles have base 2 and height 2, so each has area 2. The one below counts as negative 2, and the one above counts as positive 2." },
      { title: "Sum signed areas", math: "∫₀⁴ (x − 2) dx = −2 + 2 = 0", say: "Negative 2 plus positive 2 cancels out to 0." }
    ]
  },
  {
    id: "p52-4", tab: "5-2", topic: "§5.2 Limit Definition of Integral",
    question: "Use the limit definition (right endpoints) to evaluate ∫₀² x² dx.",
    answer: "8/3",
    vis: { kind: "riemann", fn: (x: number) => x*x, a: 0, b: 2, n: 10, mode: "R", xmin: -0.2, xmax: 2.3, ymin: 0, ymax: 4.3, label: "Rₙ → ∫₀² x² dx = 8/3 as n → ∞" },
    steps: [
      { title: "Set up Δx and xᵢ", math: "Δx = 2/n,   xᵢ = 0 + i(2/n) = 2i/n", say: "On 0 to 2, delta x is 2 over n, and the right endpoint x i is 2 i over n." },
      { title: "Plug into Riemann sum & apply Σi² formula", math: "Σ(i=1..n) (2i/n)² (2/n) = (8/n³) Σ i² = (8/n³) · [ n(n+1)(2n+1)/6 ]", say: "Factor out 8 over n cubed, then replace the sum of i squared with n times n plus 1 times 2n plus 1 over 6." },
      { title: "Take limit as n → ∞", math: "lim(n→∞) (8/6) · (1 + 1/n)(2 + 1/n) = (8/6) · 2 = 8/3", say: "Cancel powers of n and let n go to infinity: 8 sixths times 2 simplifies to 8 thirds." }
    ]
  },
  {
    id: "p52-5", tab: "5-2", topic: "§5.2 Integral Properties",
    question: "If ∫₀⁵ f(x) dx = 10 and ∫₀² f(x) dx = 3, find ∫₂⁵ f(x) dx and ∫₅² 2f(x) dx.",
    answer: "7 and −14",
    vis: { kind: "area", fn: (x: number) => 2, a: 2, b: 5, xmin: 0, xmax: 5.5, ymin: 0, ymax: 4, label: "Additivity: ∫₀² + ∫₂⁵ = ∫₀⁵" },
    steps: [
      { title: "Split [0, 5] at x = 2", math: "∫₀⁵ f(x) dx = ∫₀² f(x) dx + ∫₂⁵ f(x) dx\n10 = 3 + ∫₂⁵ f(x) dx", say: "By additivity of integrals, the integral from 0 to 5 equals 0 to 2 plus 2 to 5." },
      { title: "Solve for ∫₂⁵ f(x) dx", math: "∫₂⁵ f(x) dx = 10 − 3 = 7", say: "Subtract 3 from 10 to get 7 for the integral from 2 to 5." },
      { title: "Flip limits and pull out constant 2", math: "∫₅² 2f(x) dx = −2 ∫₂⁵ f(x) dx = −2(7) = −14", say: "Reversing the limits from 5-to-2 introduces a minus sign, and pulling out 2 gives negative 2 times 7, which is negative 14." }
    ]
  },
  {
    id: "p52-6", tab: "5-2", topic: "§5.2 Sum → Integral",
    question: "Write lim(n→∞) Σ(i=1..n) (1/n)(i/n)³ as a definite integral and evaluate it.",
    answer: "∫₀¹ x³ dx = 1/4",
    vis: { kind: "riemann", fn: (x: number) => x*x*x, a: 0, b: 1, n: 8, mode: "R", xmin: -0.1, xmax: 1.2, ymin: 0, ymax: 1.2, label: "Δx = 1/n, xᵢ = i/n ⇒ ∫₀¹ x³ dx" },
    steps: [
      { title: "Match Δx and xᵢ", math: "Δx = 1/n  (interval length 1)\nxᵢ = 0 + i/n  ⇒  a = 0, b = 1", say: "Spot delta x equals 1 over n and x i equals i over n. That corresponds to the interval from 0 to 1." },
      { title: "Identify f(x)", math: "(i/n)³ = (xᵢ)³  ⇒  f(x) = x³\nLimit = ∫₀¹ x³ dx", say: "Since i over n is cubed, our function is f of x equals x cubed, so the limit equals the definite integral of x cubed from 0 to 1." },
      { title: "Evaluate using antiderivative", math: "[ x⁴ / 4 ]₀¹ = 1/4 − 0 = 1/4", say: "The antiderivative of x cubed is x to the fourth over 4. From 0 to 1, that equals one fourth." }
    ]
  },

  // 3. §5.3 Fundamental Theorem of Calculus (8)
  {
    id: "p53-1", tab: "5-3", topic: "§5.3 FTC Part 1",
    question: "Find g'(x) for g(x) = ∫₁ˣ (t² + 1)⁵ dt.",
    answer: "(x² + 1)⁵",
    vis: { kind: "ftc", fn: (t: number) => Math.pow(t*t + 1, 1.2), a: 1, b: 2.5, xmin: 0, xmax: 3, ymin: 0, ymax: 10, label: "Derivative of accumulation = height at upper limit x" },
    steps: [
      { title: "Check standard FTC1 form", math: "Lower limit is constant (1), upper limit is just x.", say: "The lower limit is a constant and the upper limit is plain x, so FTC Part 1 applies directly without any extra chain rule factor." },
      { title: "Replace dummy variable t with x", math: "g'(x) = (x² + 1)⁵", say: "Simply substitute x in place of t inside the integrand: x squared plus 1, all to the fifth power." }
    ]
  },
  {
    id: "p53-2", tab: "5-3", topic: "§5.3 FTC1 + Chain Rule",
    question: "Find dy/dx for y = ∫₀^(x²) sin(t) dt.",
    answer: "2x sin(x²)",
    vis: { kind: "ftc", fn: (t: number) => Math.sin(t) + 1.2, a: 0, b: 3, xmin: -0.2, xmax: 3.5, ymin: 0, ymax: 2.5, label: "Upper limit u(x) = x² multiplies by u'(x) = 2x" },
    steps: [
      { title: "Identify upper limit u(x) = x²", math: "dy/dx = sin(u(x)) · u'(x)", say: "The upper limit is x squared rather than plain x, so we must multiply by its derivative using the Chain Rule." },
      { title: "Substitute t = x² and multiply by (x²)' = 2x", math: "dy/dx = sin(x²) · 2x = 2x sin(x²)", say: "Plug x squared in for t to get sine of x squared, then multiply by 2x." }
    ]
  },
  {
    id: "p53-3", tab: "5-3", topic: "§5.3 FTC1 (Lower Limit x)",
    question: "Find dy/dx for y = ∫ₓ³ e^(t²) dt.",
    answer: "−e^(x²)",
    vis: { kind: "ftc", fn: (t: number) => Math.exp(0.2*t*t), a: 0.5, b: 3, xmin: 0, xmax: 3.2, ymin: 0, ymax: 6, label: "x in the lower limit flips the sign!" },
    steps: [
      { title: "Flip limits so x is on top", math: "y = −∫₃ˣ e^(t²) dt", say: "x is in the lower limit, so reverse the limits of integration and put a minus sign in front." },
      { title: "Apply FTC Part 1", math: "dy/dx = −e^(x²)", say: "Now apply FTC Part 1 directly: keep the minus sign and plug x in for t, giving negative e to the x squared." }
    ]
  },
  {
    id: "p53-4", tab: "5-3", topic: "§5.3 FTC1 (Both Limits Vary)",
    question: "Find dy/dx for y = ∫ₓ^(x²) t³ dt.",
    answer: "2x⁷ − x³",
    vis: { kind: "ftc", fn: (t: number) => t*t*t, a: 0.5, b: 2, xmin: 0, xmax: 2.5, ymin: 0, ymax: 9, label: "Split at 0: ∫ₓ^(x²) = ∫₀^(x²) − ∫₀ˣ" },
    steps: [
      { title: "Split at any constant c (say 0)", math: "y = ∫₀^(x²) t³ dt − ∫₀ˣ t³ dt", say: "When both limits depend on x, split the integral at a constant like 0 into top-limit minus bottom-limit." },
      { title: "Differentiate each part with FTC1 + Chain", math: "dy/dx = (x²)³ · (2x) − (x)³ · (1)", say: "For the first term, plug x squared into t cubed and multiply by 2x. Subtract the second term, which is just x cubed." },
      { title: "Simplify exponents", math: "= x⁶ · 2x − x³ = 2x⁷ − x³", say: "x squared cubed is x to the sixth, times 2x gives 2 x to the seventh minus x cubed." }
    ]
  },
  {
    id: "p53-5", tab: "5-3", topic: "§5.3 FTC Part 2",
    question: "Evaluate ∫₁³ (x² − 2x) dx.",
    answer: "2/3",
    vis: { kind: "area", fn: (x: number) => x*x - 2*x, a: 1, b: 3, xmin: 0.5, xmax: 3.5, ymin: -1.5, ymax: 3.5, label: "∫₁³ (x² − 2x) dx = 2/3" },
    steps: [
      { title: "Find antiderivative F(x)", math: "F(x) = x³/3 − x²", say: "Integrate term by term: x cubed over 3 minus x squared." },
      { title: "Compute F(3) − F(1)", math: "F(3) = 27/3 − 9 = 0\nF(1) = 1/3 − 1 = −2/3\nF(3) − F(1) = 0 − (−2/3) = 2/3", say: "At 3 we get 9 minus 9 which is 0. At 1 we get one-third minus 1 which is negative two-thirds. Subtracting gives positive two-thirds." }
    ]
  },
  {
    id: "p53-6", tab: "5-3", topic: "§5.3 Trig Integral",
    question: "Evaluate ∫₀^(π/2) cos(x) dx.",
    answer: "1",
    vis: { kind: "area", fn: (x: number) => Math.cos(x), a: 0, b: Math.PI/2, xmin: -0.2, xmax: 2, ymin: -0.2, ymax: 1.3, label: "One arch half of cos(x) has exact area 1" },
    steps: [
      { title: "Antiderivative of cos(x)", math: "F(x) = sin(x)  (since d/dx sin(x) = cos(x))", say: "The antiderivative of cosine x is sine x." },
      { title: "Evaluate from 0 to π/2", math: "sin(π/2) − sin(0) = 1 − 0 = 1", say: "Sine of pi over 2 is 1, minus sine of 0 which is 0, giving exact area 1." }
    ]
  },
  {
    id: "p53-7", tab: "5-3", topic: "§5.3 Power Rule Integral",
    question: "Evaluate ∫₁⁴ (1 / √x) dx.",
    answer: "2",
    vis: { kind: "area", fn: (x: number) => 1/Math.sqrt(x), a: 1, b: 4, xmin: 0.3, xmax: 4.5, ymin: 0, ymax: 1.5, label: "∫₁⁴ x^(−1/2) dx = 2" },
    steps: [
      { title: "Rewrite as x^(−1/2)", math: "∫₁⁴ x^(−1/2) dx", say: "Write 1 over square root of x as x to the negative one-half." },
      { title: "Integrate and evaluate", math: "F(x) = x^(1/2) / (1/2) = 2√x\n[ 2√x ]₁⁴ = 2√4 − 2√1 = 4 − 2 = 2", say: "Add 1 to the exponent to get positive one-half and divide by one-half, giving 2 root x. Evaluating from 1 to 4 gives 4 minus 2, which is 2." }
    ]
  },
  {
    id: "p53-8", tab: "5-3", topic: "§5.3 Exponential & Arctan",
    question: "Evaluate ∫₀¹ (eˣ + 1/(1 + x²)) dx.",
    answer: "e + π/4 − 1",
    vis: { kind: "area", fn: (x: number) => Math.exp(x) + 1/(1 + x*x), a: 0, b: 1, xmin: -0.2, xmax: 1.3, ymin: 0, ymax: 3.6, label: "∫₀¹ (eˣ + 1/(1+x²)) dx" },
    steps: [
      { title: "Recognize both standard antiderivatives", math: "∫ eˣ dx = eˣ\n∫ 1/(1 + x²) dx = tan⁻¹(x)", say: "The antiderivative of e to the x is e to the x, and the antiderivative of 1 over 1 plus x squared is arctangent x." },
      { title: "Evaluate at 1 and 0", math: "[ e¹ + tan⁻¹(1) ] − [ e⁰ + tan⁻¹(0) ]\n= (e + π/4) − (1 + 0) = e + π/4 − 1", say: "At x equals 1 we get e plus pi over 4. At x equals 0, remember e to the 0 is 1, not 0! Subtracting gives e plus pi over 4 minus 1." }
    ]
  },

  // 4. §5.4 Indefinite Integrals and Net Change (6)
  {
    id: "p54-1", tab: "5-4", topic: "§5.4 Basic Indefinite Integrals",
    question: "Find ∫ (x³ − 4/x + sec²x) dx.",
    answer: "x⁴/4 − 4 ln|x| + tan(x) + C",
    vis: { kind: "curve", fn: (x: number) => Math.pow(x,4)/4 - 4*Math.log(Math.abs(x)+0.05), xmin: 0.2, xmax: 3, ymin: -5, ymax: 15, label: "Remember |x| inside ln|x| and + C" },
    steps: [
      { title: "Integrate each term separately", math: "∫ x³ dx = x⁴/4\n∫ (−4/x) dx = −4 ln|x|\n∫ sec²x dx = tan(x)", say: "Integrate term by term: x cubed becomes x to the fourth over 4, minus 4 over x becomes minus 4 natural log of absolute value of x, and secant squared x becomes tangent x." },
      { title: "Add constant + C", math: "= x⁴/4 − 4 ln|x| + tan(x) + C", say: "Because this is an indefinite integral, add plus C at the end." }
    ]
  },
  {
    id: "p54-2", tab: "5-4", topic: "§5.4 Expand Before Integrating",
    question: "Find ∫ (1 + √x)² dx.",
    answer: "x + (4/3)x^(3/2) + x²/2 + C",
    vis: { kind: "curve", fn: (x: number) => x >= 0 ? Math.pow(1 + Math.sqrt(x), 2) : NaN, xmin: 0, xmax: 4, ymin: 0, ymax: 10, label: "FOIL (1 + √x)² first before integrating!" },
    steps: [
      { title: "Expand (FOIL) — no power rule for products!", math: "(1 + √x)² = 1 + 2√x + x = 1 + 2x^(1/2) + x", say: "Never use the power rule directly on a composite square unless u-substitution works. Expand 1 plus root x squared first to get 1 plus 2 x to the one-half plus x." },
      { title: "Integrate term by term", math: "= x + 2 · (x^(3/2) / (3/2)) + x²/2 + C\n= x + (4/3)x^(3/2) + x²/2 + C", say: "Integrate each term: 1 becomes x, 2 x to the one-half becomes four-thirds x to the three-halves, and x becomes x squared over 2, plus C." }
    ]
  },
  {
    id: "p54-3", tab: "5-4", topic: "§5.4 Trig Rewrite",
    question: "Find ∫ (sin θ / cos²θ) dθ.",
    answer: "sec(θ) + C",
    vis: { kind: "curve", fn: (x: number) => 1/Math.cos(x), xmin: -1.2, xmax: 1.2, ymin: 0, ymax: 4, label: "sinθ/cos²θ = secθ tanθ ⇒ antiderivative secθ + C" },
    steps: [
      { title: "Split denominator cos²θ = cosθ · cosθ", math: "sin θ / cos²θ = (1 / cos θ) · (sin θ / cos θ) = sec θ tan θ", say: "Split cosine squared into cosine times cosine. That turns the integrand into 1 over cosine times sine over cosine, which is secant theta tangent theta." },
      { title: "Recognize derivative of sec θ", math: "∫ sec θ tan θ dθ = sec θ + C", say: "Since the derivative of secant theta is secant theta tangent theta, the integral is simply secant theta plus C." }
    ]
  },
  {
    id: "p54-4", tab: "5-4", topic: "§5.4 Absolute Value Integral",
    question: "Evaluate ∫₋₁² |x| dx.",
    answer: "5/2 (2.5)",
    vis: { kind: "area", fn: (x: number) => Math.abs(x), a: -1, b: 2, xmin: -1.4, xmax: 2.4, ymin: 0, ymax: 2.5, label: "Two triangles under |x|: area 1/2 + 2 = 5/2" },
    steps: [
      { title: "Split at x = 0 where |x| changes sign", math: "∫₋₁² |x| dx = ∫₋₁⁰ (−x) dx + ∫₀² x dx", say: "Absolute value of x equals minus x for negative x, and x for positive x. Split the integral at 0." },
      { title: "Add both triangle areas", math: "[ −x²/2 ]₋₁⁰ + [ x²/2 ]₀² = (0 − (−1/2)) + (2 − 0) = 1/2 + 2 = 5/2", say: "The left triangle has area one-half and the right triangle has area 2. Add them to get 5 halves." }
    ]
  },
  {
    id: "p54-5", tab: "5-4", topic: "§5.4 Displacement & Total Distance",
    question: "v(t) = t² − 2t − 3 m/s on [2, 4]. Find (a) displacement and (b) total distance travelled.",
    answer: "(a) 2/3 m; (b) 4 m",
    vis: { kind: "motion", fn: (t: number) => t*t - 2*t - 3, a: 2, b: 4, xmin: 1.7, xmax: 4.3, ymin: -4.5, ymax: 5.5, label: "v(t) = (t−3)(t+1) changes sign at t = 3" },
    steps: [
      { title: "(a) Displacement = ∫₂⁴ v(t) dt", math: "F(t) = t³/3 − t² − 3t\nF(4) − F(2) = (64/3 − 16 − 12) − (8/3 − 4 − 6) = (−20/3) − (−22/3) = 2/3 m", say: "For displacement, integrate velocity straight from 2 to 4. Evaluating the antiderivative gives negative 20 thirds minus negative 22 thirds, which is 2 thirds of a meter." },
      { title: "Find where v(t) = 0 on [2, 4]", math: "t² − 2t − 3 = (t − 3)(t + 1) = 0  ⇒  t = 3\nv ≤ 0 on [2, 3],  v ≥ 0 on [3, 4]", say: "For total distance, factor velocity as t minus 3 times t plus 1. It crosses zero at t equals 3." },
      { title: "(b) Total distance = |∫₂³ v| + |∫₃⁴ v|", math: "F(3) = 9 − 9 − 9 = −9\n|F(3) − F(2)| = |−9 − (−22/3)| = 5/3\n|F(4) − F(3)| = |−20/3 − (−9)| = 7/3\nTotal = 5/3 + 7/3 = 12/3 = 4 m", say: "Take absolute values on 2 to 3 and 3 to 4 separately: 5 thirds plus 7 thirds equals 12 thirds, or 4 meters." }
    ]
  },
  {
    id: "p54-6", tab: "5-4", topic: "§5.4 Net Change Theorem",
    question: "Water flows into a tank at r(t) = 100 − 4t L/min for 0 ≤ t ≤ 10. How much water enters?",
    answer: "800 L",
    vis: { kind: "area", fn: (t: number) => 100 - 4*t, a: 0, b: 10, xmin: -0.5, xmax: 11, ymin: 0, ymax: 110, label: "Total water = ∫₀¹⁰ (100 − 4t) dt = 800 L" },
    steps: [
      { title: "Set up Net Change integral", math: "Total water = ∫₀¹⁰ (100 − 4t) dt", say: "By the Net Change Theorem, integrating the flow rate from t equals 0 to 10 gives the total liters that entered." },
      { title: "Integrate and evaluate", math: "[ 100t − 2t² ]₀¹⁰ = (1000 − 200) − 0 = 800 L", say: "The antiderivative is 100t minus 2t squared. Plugging in 10 gives 1000 minus 200, which equals 800 liters." }
    ]
  },

  // 5. §5.5 The Substitution Rule (9)
  {
    id: "p55-1", tab: "5-5", topic: "§5.5 u-Sub (Power)",
    question: "Find ∫ 2x (x² + 1)⁵ dx.",
    answer: "(1/6)(x² + 1)⁶ + C",
    vis: { kind: "area", fn: (x: number) => 2*x*Math.pow(x*x+1, 2), a: 0, b: 1.5, xmin: -0.3, xmax: 1.8, ymin: 0, ymax: 12, label: "u = x² + 1 ⇒ du = 2x dx (exact match!)" },
    steps: [
      { title: "Choose u = x² + 1", math: "u = x² + 1  ⇒  du = 2x dx", say: "Notice 2x is the exact derivative of x squared plus 1! So let u equal x squared plus 1, and d u is 2x d x." },
      { title: "Integrate u⁵ du and back-substitute", math: "∫ u⁵ du = u⁶ / 6 + C = (1/6)(x² + 1)⁶ + C", say: "The integral becomes simply u to the fifth d u, which gives u to the sixth over 6 plus C, or one-sixth of x squared plus 1 to the sixth plus C." }
    ]
  },
  {
    id: "p55-2", tab: "5-5", topic: "§5.5 u-Sub (Root & Constant Factor)",
    question: "Find ∫ x² √(x³ + 1) dx.",
    answer: "(2/9)(x³ + 1)^(3/2) + C",
    vis: { kind: "area", fn: (x: number) => x*x*Math.sqrt(x*x*x + 1), a: 0, b: 1.5, xmin: -0.3, xmax: 1.8, ymin: 0, ymax: 5, label: "u = x³ + 1 ⇒ x² dx = (1/3) du" },
    steps: [
      { title: "Substitute u = x³ + 1", math: "u = x³ + 1  ⇒  du = 3x² dx  ⇒  x² dx = (1/3) du", say: "Pick the inside of the square root: u equals x cubed plus 1. Then d u is 3x squared d x, so x squared d x is one-third d u." },
      { title: "Integrate u^(1/2) and back-substitute", math: "(1/3) ∫ u^(1/2) du = (1/3) · (2/3) u^(3/2) + C = (2/9)(x³ + 1)^(3/2) + C", say: "Integrate u to the one-half to get two-thirds u to the three-halves. Multiply by one-third to get two-ninths times x cubed plus 1 to the three-halves plus C." }
    ]
  },
  {
    id: "p55-3", tab: "5-5", topic: "§5.5 Linear u-Sub",
    question: "Find ∫ cos(3x) dx and ∫ e^(5x) dx.",
    answer: "(1/3)sin(3x) + C and (1/5)e^(5x) + C",
    vis: { kind: "curve", fn: (x: number) => Math.cos(3*x), xmin: -1.5, xmax: 1.5, ymin: -1.3, ymax: 1.3, label: "Linear inside kx divides by k" },
    steps: [
      { title: "First integral: u = 3x", math: "du = 3 dx ⇒ dx = (1/3) du\n∫ cos(3x) dx = (1/3) ∫ cos(u) du = (1/3) sin(3x) + C", say: "Whenever the inside is a linear k x, u-substitution divides by k. So the integral of cosine 3x is one-third sine 3x plus C." },
      { title: "Second integral: u = 5x", math: "du = 5 dx ⇒ dx = (1/5) du\n∫ e^(5x) dx = (1/5) ∫ eᵘ du = (1/5) e^(5x) + C", say: "Similarly, for e to the 5x, divide by 5 to get one-fifth e to the 5x plus C." }
    ]
  },
  {
    id: "p55-4", tab: "5-5", topic: "§5.5 Log Derivative Pattern",
    question: "Find ∫ (ln x) / x dx.",
    answer: "(1/2)(ln x)² + C",
    vis: { kind: "area", fn: (x: number) => x > 0.2 ? Math.log(x)/x : NaN, a: 1, b: 4, xmin: 0.2, xmax: 4.5, ymin: -0.5, ymax: 0.6, label: "u = ln(x) ⇒ du = (1/x) dx" },
    steps: [
      { title: "Spot u = ln x and du = (1/x) dx", math: "u = ln x  ⇒  du = (1/x) dx", say: "Notice 1 over x is sitting right there, and that's the exact derivative of ln x! So let u equal ln x." },
      { title: "Integrate u du", math: "∫ u du = u² / 2 + C = (1/2)(ln x)² + C", say: "The integral turns into just u d u, which integrates to u squared over 2, giving one-half of ln x squared plus C." }
    ]
  },
  {
    id: "p55-5", tab: "5-5", topic: "§5.5 du/u → ln|u|",
    question: "Find ∫ x / (x² + 4) dx.",
    answer: "(1/2) ln(x² + 4) + C",
    vis: { kind: "area", fn: (x: number) => x/(x*x + 4), a: 0, b: 3, xmin: -0.5, xmax: 3.5, ymin: -0.1, ymax: 0.4, label: "u = x² + 4 ⇒ ∫ (1/2)(1/u) du" },
    steps: [
      { title: "Let u = denominator x² + 4", math: "u = x² + 4  ⇒  du = 2x dx  ⇒  x dx = (1/2) du", say: "Try u equal to the entire denominator x squared plus 4. Its derivative is 2x d x, which matches the x in the numerator up to a factor of 2." },
      { title: "Integrate (1/2) ∫ du/u", math: "= (1/2) ln|x² + 4| + C = (1/2) ln(x² + 4) + C", say: "Integrating 1 over u gives natural log, and since x squared plus 4 is always positive, we get one-half ln of x squared plus 4, plus C." }
    ]
  },
  {
    id: "p55-6", tab: "5-5", topic: "§5.5 Integral of tan(x)",
    question: "Find ∫ tan(x) dx.",
    answer: "−ln|cos x| + C  (or ln|sec x| + C)",
    vis: { kind: "curve", fn: (x: number) => Math.tan(x), xmin: -1.3, xmax: 1.3, ymin: -4, ymax: 4, label: "tan(x) = sin(x)/cos(x), let u = cos(x)" },
    steps: [
      { title: "Rewrite tan x = sin x / cos x", math: "∫ (sin x / cos x) dx\nLet u = cos x  ⇒  du = −sin x dx", say: "Rewrite tangent x as sine x over cosine x. Then let u equal the denominator cosine x, so d u is negative sine x d x." },
      { title: "Integrate −∫ du/u", math: "= −ln|cos x| + C = ln|sec x| + C", say: "That becomes minus the integral of 1 over u, giving negative ln of absolute value of cosine x plus C, or equivalently ln of absolute secant x plus C." }
    ]
  },
  {
    id: "p55-7", tab: "5-5", topic: "§5.5 Definite Integral u-Sub",
    question: "Evaluate ∫₀¹ x e^(x²) dx.",
    answer: "(e − 1) / 2",
    vis: { kind: "area", fn: (x: number) => x*Math.exp(x*x), a: 0, b: 1, xmin: -0.2, xmax: 1.3, ymin: 0, ymax: 3, label: "u = x² changes [0, 1] → [0, 1]" },
    steps: [
      { title: "Substitute u = x² and update limits", math: "u = x²,  du = 2x dx ⇒ x dx = (1/2) du\nx = 0 → u = 0;   x = 1 → u = 1", say: "Let u equal x squared, so x d x is one-half d u. Check the limits: 0 squared is 0 and 1 squared is 1." },
      { title: "Evaluate (1/2) ∫₀¹ eᵘ du", math: "= (1/2) [ eᵘ ]₀¹ = (1/2)(e¹ − e⁰) = (e − 1) / 2", say: "Integrate e to the u from 0 to 1: e to the 1 minus e to the 0 is e minus 1, times one-half gives e minus 1 over 2." }
    ]
  },
  {
    id: "p55-8", tab: "5-5", topic: "§5.5 Definite Trig u-Sub",
    question: "Evaluate ∫₀^(π/4) sec²(x) tan(x) dx.",
    answer: "1/2",
    vis: { kind: "area", fn: (x: number) => Math.tan(x)/(Math.cos(x)*Math.cos(x)), a: 0, b: Math.PI/4, xmin: -0.1, xmax: 1, ymin: 0, ymax: 2.3, label: "u = tan(x) ⇒ du = sec²(x) dx, bounds [0, 1]" },
    steps: [
      { title: "Pick u = tan(x) and convert bounds", math: "u = tan(x)  ⇒  du = sec²(x) dx\nx = 0 → u = tan(0) = 0\nx = π/4 → u = tan(π/4) = 1", say: "Let u equal tangent x because its derivative secant squared x is right beside it. At 0, tangent is 0; at pi over 4, tangent is 1." },
      { title: "Evaluate ∫₀¹ u du", math: "= [ u² / 2 ]₀¹ = 1/2 − 0 = 1/2", say: "The integral simplifies to u d u from 0 to 1, which equals u squared over 2 at 1, giving one-half." }
    ]
  },
  {
    id: "p55-9", tab: "5-5", topic: "§5.5 Symmetry (Odd Function)",
    question: "Evaluate ∫₋₂² x³ cos(x) dx.",
    answer: "0",
    vis: { kind: "area", fn: (x: number) => Math.pow(x,3)*Math.cos(x), a: -2, b: 2, xmin: -2.3, xmax: 2.3, ymin: -3.5, ymax: 3.5, label: "f(−x) = −f(x) (odd) on [−2, 2] ⇒ integral is 0" },
    steps: [
      { title: "Check parity on symmetric interval [−2, 2]", math: "f(x) = x³ cos(x)\nf(−x) = (−x)³ cos(−x) = −x³ cos(x) = −f(x)  (ODD!)", say: "Before trying any substitution, notice the interval is symmetric from minus 2 to 2! Plug in minus x: minus x cubed is negative x cubed, and cosine of minus x is cosine x, so f is an odd function." },
      { title: "Use odd-symmetry theorem", math: "For any continuous odd function on [−a, a]:\n∫₋₂² x³ cos(x) dx = 0", say: "For any continuous odd function on a symmetric interval, the negative area on the left cancels the positive area on the right, so the integral is immediately 0." }
    ]
  },

  // 6. Sample quiz (§4.3, 4.4, 4.5, 4.7) (7)
  {
    id: "q5p-1", tab: "quiz5", topic: "§4.3 Curve Analysis",
    question: "1. For f(x) = x³ − 6x² + 9x + 1: find intervals of increase/decrease, local max/min, concavity, and inflection point.",
    answer: "Inc (-∞,1),(3,∞); Dec (1,3); Max f(1)=5, Min f(3)=1; IP (2,3)",
    vis: { kind: "curve", fn: (x: number) => x*x*x - 6*x*x + 9*x + 1, xmin: -0.5, xmax: 4.5, ymin: -1, ymax: 7, tangentAt: 1, label: "f(x) = x³ − 6x² + 9x + 1" },
    steps: [
      { title: "Find f'(x) and critical numbers", math: "f'(x) = 3x² − 12x + 9 = 3(x − 1)(x − 3) = 0  ⇒  x = 1, 3\nInc: (−∞, 1) ∪ (3, ∞);   Dec: (1, 3)", say: "Take the first derivative 3x squared minus 12x plus 9, factor out 3 to get x minus 1 times x minus 3. f increases before 1 and after 3, and decreases between 1 and 3." },
      { title: "Local max & min values", math: "Local max at x = 1: f(1) = 1 − 6 + 9 + 1 = 5\nLocal min at x = 3: f(3) = 27 − 54 + 27 + 1 = 1", say: "So local maximum is 5 at x equals 1, and local minimum is 1 at x equals 3." },
      { title: "Second derivative for concavity & IP", math: "f''(x) = 6x − 12 = 0  ⇒  x = 2\nCD: (−∞, 2),  CU: (2, ∞),  Inflection point: (2, 3)", say: "f double prime is 6x minus 12, zero at x equals 2. It's concave down before 2, concave up after 2, with inflection point 2 comma 3." }
    ]
  },
  {
    id: "q5p-2", tab: "quiz5", topic: "§4.3 Second Derivative Test",
    question: "2. Use the Second Derivative Test to find local max and min values of f(x) = x⁴ − 8x².",
    answer: "Local max f(0) = 0; Local min f(±2) = −16",
    vis: { kind: "curve", fn: (x: number) => Math.pow(x,4) - 8*x*x, xmin: -3.2, xmax: 3.2, ymin: -18, ymax: 6, tangentAt: 0, label: "f(x) = x⁴ − 8x²: W-shaped quartic" },
    steps: [
      { title: "Find critical numbers from f'(x) = 0", math: "f'(x) = 4x³ − 16x = 4x(x² − 4) = 0  ⇒  x = −2, 0, 2", say: "Differentiate to get 4x cubed minus 16x, which factors as 4x times x squared minus 4, giving critical numbers minus 2, 0, and 2." },
      { title: "Plug critical numbers into f''(x)", math: "f''(x) = 12x² − 16\nf''(0) = −16 < 0  ⇒  Local MAX at (0, 0)\nf''(±2) = 48 − 16 = 32 > 0  ⇒  Local MIN f(±2) = −16", say: "At x equals 0, f double prime is negative 16, meaning concave down so local max 0. At plus and minus 2, f double prime is positive 32, meaning concave up so local min negative 16." }
    ]
  },
  {
    id: "q5p-3", tab: "quiz5", topic: "§4.4 l'Hospital's Rule (Twice)",
    question: "3. Find lim(x → 0) of (1 − cos 2x) / x².",
    answer: "2",
    vis: { kind: "curve", fn: (x: number) => Math.abs(x)<0.01 ? 2 : (1-Math.cos(2*x))/(x*x), xmin: -2, xmax: 2, ymin: -0.5, ymax: 3, holeAt: [0, 2], label: "lim(x→0) (1−cos 2x)/x² = 2" },
    steps: [
      { title: "Check 0/0 and apply l'Hospital once", math: "At x = 0: (1 − 1)/0 = 0/0\nlim(x → 0) [ 2 sin(2x) ] / (2x) = 0/0 again!", say: "Plugging in 0 gives 0 over 0. Differentiate top and bottom once to get 2 sine 2x over 2x, which is still 0 over 0." },
      { title: "Apply l'Hospital a second time", math: "lim(x → 0) [ 4 cos(2x) ] / 2 = 4(1) / 2 = 2", say: "Differentiate top and bottom once more: 4 cosine 2x over 2. Plugging in 0 gives 4 over 2, which is 2." }
    ]
  },
  {
    id: "q5p-4", tab: "quiz5", topic: "§4.4 Product 0·(−∞)",
    question: "4. Find lim(x → 0⁺) sin(x) · ln(x).",
    answer: "0",
    vis: { kind: "curve", fn: (x: number) => x > 0.01 ? Math.sin(x)*Math.log(x) : NaN, xmin: 0, xmax: 2, ymin: -1, ymax: 1, label: "sin(x)·ln(x) → 0 as x → 0⁺" },
    steps: [
      { title: "Rewrite 0 · (−∞) as ∞ / ∞ fraction", math: "lim(x → 0⁺) [ ln x ] / [ csc x ]   (form −∞ / ∞)", say: "Move sine x to the denominator as 1 over sine x, which is cosecant x, turning the product into minus infinity over infinity." },
      { title: "Apply l'Hospital and simplify", math: "= lim(x → 0⁺) (1/x) / (−csc x cot x) = lim(x → 0⁺) −sin²x / (x cos x)\n= lim(x → 0⁺) −(sin x / x) · tan x = −1 · 0 = 0", say: "Differentiate top and bottom and flip trig functions to get minus sine squared x over x cosine x. Since sine x over x goes to 1 and tangent 0 is 0, the limit is 0." }
    ]
  },
  {
    id: "q5p-5", tab: "quiz5", topic: "§4.4 Power 1^∞",
    question: "5. Find lim(x → 0⁺) (1 + 2x)^(1/x).",
    answer: "e²",
    vis: { kind: "curve", fn: (x: number) => x > 0.02 ? Math.pow(1+2*x, 1/x) : NaN, xmin: 0, xmax: 2, ymin: 0, ymax: 9, label: "(1 + 2x)^(1/x) → e² ≈ 7.389 as x → 0⁺" },
    steps: [
      { title: "Take ln to turn 1^∞ into 0/0", math: "ln y = ln(1 + 2x) / x   (0/0 as x → 0⁺)", say: "Set y equal to 1 plus 2x to the 1 over x and take the natural log, getting ln of 1 plus 2x over x." },
      { title: "Apply l'Hospital, then exponentiate", math: "lim(x → 0⁺) [ 2/(1 + 2x) ] / 1 = 2\n⇒  lim y = e²", say: "By l'Hospital's rule, the limit of ln y is 2. Exponentiate back to get e squared." }
    ]
  },
  {
    id: "q5p-6", tab: "quiz5", topic: "§4.5 Curve Sketching",
    question: "6. Sketch y = x² / (x² − 4): domain, symmetry, asymptotes, increase/decrease, extremes, concavity.",
    answer: "Even; VA x=±2; HA y=1; Max (0,0); CU (-∞,-2),(2,∞); CD (-2,2)",
    vis: { kind: "curve", fn: (x: number) => (x*x)/(x*x - 4), xmin: -4.5, xmax: 4.5, ymin: -5, ymax: 6, label: "y = x²/(x²−4): VA x=±2, HA y=1, even" },
    steps: [
      { title: "Domain, symmetry, and asymptotes", math: "Domain: x ≠ ±2;   Even: f(−x) = f(x)\nVA: x = −2, x = 2;   HA: lim(x→±∞) x²/(x²−4) = 1", say: "The denominator vanishes at plus and minus 2, giving vertical asymptotes there. It's an even function, and the horizontal asymptote is y equals 1." },
      { title: "First derivative & local extremum", math: "y' = −8x / (x² − 4)² = 0  ⇒  x = 0\nInc: (−∞, −2) ∪ (−2, 0);  Dec: (0, 2) ∪ (2, ∞)\nLocal max at (0, 0)", say: "y prime is negative 8x over x squared minus 4 squared. It's positive for negative x and negative for positive x, giving a local max at the origin." },
      { title: "Second derivative & concavity", math: "y'' = 8(3x² + 4) / (x² − 4)³\nCU: (−∞, −2) ∪ (2, ∞);  CD: (−2, 2);  No inflection points", say: "The numerator of y double prime is always positive, so concavity flips across the asymptotes: concave up outside minus 2 to 2, concave down inside." }
    ]
  },
  {
    id: "q5p-7", tab: "quiz5", topic: "§4.7 Optimization (Box)",
    question: "7. An open box is made from a 12×12 in sheet by cutting x×x corners. Find the largest volume.",
    answer: "128 in³ (at x = 2 in)",
    vis: { kind: "curve", fn: (x: number) => (x>=0 && x<=6) ? x*(12-2*x)*(12-2*x) : NaN, xmin: 0, xmax: 6.2, ymin: 0, ymax: 145, tangentAt: 2, label: "V(x) = x(12−2x)² peaks at x = 2, V = 128" },
    steps: [
      { title: "Write Volume V(x) and domain", math: "Base = (12 − 2x) × (12 − 2x),  Height = x\nV(x) = x(12 − 2x)² = 4x³ − 48x² + 144x   on [0, 6]", say: "Cutting x from both ends leaves base sides of 12 minus 2x and height x. Expand V of x to 4x cubed minus 48x squared plus 144x on 0 to 6." },
      { title: "Set V'(x) = 0", math: "V'(x) = 12x² − 96x + 144 = 12(x − 2)(x − 6) = 0  ⇒  x = 2", say: "Differentiate and factor out 12: 12 times x minus 2 times x minus 6 equals 0. Since x equals 6 gives 0 volume, x equals 2 is our maximum." },
      { title: "Compute max volume", math: "V(2) = 2 · (12 − 4)² = 2 · 64 = 128 in³", say: "Plug x equals 2 back into V: 2 times 8 squared equals 128 cubic inches." }
    ]
  },

  // 7. Ch. 5 practice set (§4.8, 4.9, 5.2, 5.3, 5.5) (6)
  {
    id: "q6-1", tab: "quiz6", topic: "§4.8 Newton's Method",
    question: "1. Use Newton's method to find x₃ (as a fraction) for ³√2 starting at x₁ = 1 using f(x) = x³ − 2.",
    answer: "x₃ = 91/72",
    vis: { kind: "curve", fn: (x: number) => x*x*x - 2, xmin: 0.5, xmax: 1.8, ymin: -1.5, ymax: 2.5, tangentAt: 1, label: "x₁=1 → x₂=4/3 → x₃=91/72 ≈ 1.2639" },
    steps: [
      { title: "Set up Newton update formula", math: "f(x) = x³ − 2,  f'(x) = 3x²\nxₙ₊₁ = xₙ − (xₙ³ − 2) / (3xₙ²)", say: "With f of x equals x cubed minus 2 and f prime equals 3x squared, each Newton step subtracts x cubed minus 2 over 3x squared." },
      { title: "Compute x₂ from x₁ = 1", math: "x₂ = 1 − (1 − 2) / 3 = 1 + 1/3 = 4/3", say: "At x 1 equals 1, we get 1 minus negative 1 over 3, so x 2 equals 4 thirds." },
      { title: "Compute x₃ from x₂ = 4/3", math: "f(4/3) = 64/27 − 2 = 10/27,   f'(4/3) = 3(16/9) = 16/3\nx₃ = 4/3 − (10/27)/(16/3) = 4/3 − 5/72 = 96/72 − 5/72 = 91/72", say: "Plug 4 thirds in: f is 10 over 27 and f prime is 16 thirds. Subtracting 5 over 72 from 96 over 72 gives x 3 equals 91 over 72." }
    ]
  },
  {
    id: "q6-2", tab: "quiz6", topic: "§4.9 Second-Order IVP",
    question: "2. Find f if f''(x) = eˣ − 2 sin(x), f(0) = 3, and f(π/2) = 0.",
    answer: "f(x) = eˣ + 2 sin(x) − [2(e^(π/2) + 4)/π]x + 2",
    vis: { kind: "curve", fn: (x: number) => Math.exp(x) + 2*Math.sin(x) - 5.61*x + 2, xmin: -0.2, xmax: 1.8, ymin: -0.5, ymax: 4, label: "Boundary conditions at x=0 and x=π/2 fix C₁, C₂" },
    steps: [
      { title: "Integrate twice to get f'(x) and f(x)", math: "f'(x) = eˣ + 2 cos(x) + C₁\nf(x) = eˣ + 2 sin(x) + C₁x + C₂", say: "Integrate once to get e to the x plus 2 cosine x plus C 1. Integrate again to get e to the x plus 2 sine x plus C 1 x plus C 2." },
      { title: "Use f(0) = 3 to find C₂", math: "f(0) = e⁰ + 0 + 0 + C₂ = 1 + C₂ = 3  ⇒  C₂ = 2", say: "Plug in x equals 0: remember e to the 0 is 1, so 1 plus C 2 equals 3 gives C 2 equals 2." },
      { title: "Use f(π/2) = 0 to find C₁", math: "e^(π/2) + 2(1) + C₁(π/2) + 2 = 0\n⇒  C₁ = −2(e^(π/2) + 4) / π", say: "Plug in pi over 2 and set to 0 to solve for C 1: negative 2 times the quantity e to the pi halves plus 4, all over pi." }
    ]
  },
  {
    id: "q6-3a", tab: "quiz6", topic: "§5.3 FTC (Split Fraction)",
    question: "3a. Evaluate ∫₁⁴ (2 + x²) / √x dx.",
    answer: "82/5 (16.4)",
    vis: { kind: "area", fn: (x: number) => (2 + x*x)/Math.sqrt(x), a: 1, b: 4, xmin: 0.5, xmax: 4.5, ymin: 0, ymax: 10, label: "Divide term-by-term: 2x^(−1/2) + x^(3/2)" },
    steps: [
      { title: "Split numerator over √x = x^(1/2)", math: "(2 + x²) / x^(1/2) = 2x^(−1/2) + x^(3/2)", say: "Always split a single-term denominator! Dividing by x to the one-half gives 2 x to the minus one-half plus x to the three-halves." },
      { title: "Integrate & evaluate on [1, 4]", math: "[ 4x^(1/2) + (2/5)x^(5/2) ]₁⁴ = (8 + 64/5) − (4 + 2/5) = 4 + 62/5 = 82/5", say: "Integrate to get 4 root x plus two-fifths x to the five-halves. Evaluating at 4 minus at 1 gives 82 fifths." }
    ]
  },
  {
    id: "q6-3b", tab: "quiz6", topic: "§5.3 FTC (xᵉ vs eˣ)",
    question: "3b. Evaluate ∫₀¹ (xᵉ + eˣ) dx.",
    answer: "1/(e + 1) + e − 1",
    vis: { kind: "area", fn: (x: number) => Math.pow(x, Math.E) + Math.exp(x), a: 0, b: 1, xmin: -0.1, xmax: 1.2, ymin: 0, ymax: 4, label: "xᵉ uses Power Rule; eˣ uses Exponential Rule!" },
    steps: [
      { title: "Watch the difference: xᵉ vs eˣ", math: "∫ xᵉ dx = x^(e+1) / (e + 1)   (Power Rule)\n∫ eˣ dx = eˣ   (Exponential Rule)", say: "Don't confuse x to the e with e to the x! x to the e has a constant exponent, so it uses the power rule." },
      { title: "Evaluate F(1) − F(0)", math: "[ 1/(e + 1) + e¹ ] − [ 0 + e⁰ ] = 1/(e + 1) + e − 1", say: "At 1 we get 1 over e plus 1, plus e. At 0, e to the 0 is 1, so subtract 1." }
    ]
  },
  {
    id: "q6-3c", tab: "quiz6", topic: "§5.5 u-Sub with sin(2x)",
    question: "3c. Evaluate ∫ sin(2x) / (1 + cos²x) dx.",
    answer: "−ln(1 + cos²x) + C",
    vis: { kind: "area", fn: (x: number) => Math.sin(2*x)/(1 + Math.cos(x)*Math.cos(x)), a: 0, b: 1.5, xmin: -0.2, xmax: 1.8, ymin: -0.1, ymax: 1, label: "u = 1 + cos²x ⇒ du = −sin(2x) dx" },
    steps: [
      { title: "Substitute u = 1 + cos²x", math: "u = 1 + cos²x\ndu = 2 cos x (−sin x) dx = −sin(2x) dx", say: "Let u equal the entire denominator 1 plus cosine squared x. By the chain rule and double-angle identity, d u is negative sine 2x d x!" },
      { title: "Integrate −∫ du/u", math: "= −∫ (1/u) du = −ln|1 + cos²x| + C = −ln(1 + cos²x) + C", say: "So the integral becomes minus the integral of 1 over u, giving negative ln of 1 plus cosine squared x, plus C." }
    ]
  },
  {
    id: "q6-4", tab: "quiz6", topic: "§5.2 Limit of Riemann Sums",
    question: "4. Use lim(n→∞) Σ f(xᵢ) Δx (right endpoints) to evaluate ∫₀² (2 − x²) dx.",
    answer: "4/3",
    vis: { kind: "riemann", fn: (x: number) => 2 - x*x, a: 0, b: 2, n: 8, mode: "R", xmin: -0.2, xmax: 2.3, ymin: -2.2, ymax: 2.5, label: "∫₀² (2 − x²) dx via right endpoints = 4/3" },
    steps: [
      { title: "Compute Δx and xᵢ on [0, 2]", math: "Δx = 2/n,   xᵢ = 2i/n\nf(xᵢ) = 2 − 4i²/n²", say: "On 0 to 2, delta x is 2 over n and x i is 2 i over n. Plug into 2 minus x squared to get 2 minus 4 i squared over n squared." },
      { title: "Split sum and apply Σ formulas", math: "Σ (2 − 4i²/n²)(2/n) = (4/n)·n − (8/n³)·[n(n+1)(2n+1)/6]", say: "Multiply by 2 over n and sum from i equals 1 to n: the constant part gives 4, and the i squared part uses n times n plus 1 times 2n plus 1 over 6." },
      { title: "Take limit as n → ∞", math: "= 4 − (8/6)(2) = 4 − 8/3 = 4/3", say: "As n goes to infinity, 8 sixths times 2 becomes 8 thirds. 4 minus 8 thirds equals 4 thirds." }
    ]
  },
  // 8. Sample Ch. 4–5 exam (15)
  {
    id: "mt3-1a", tab: "mt3s", topic: "§4.3 Increasing / Decreasing",
    question: "1a. For f(x) = x e^(−x): find the intervals on which f is increasing or decreasing.",
    answer: "Inc (−∞, 1); Dec (1, ∞)",
    vis: { kind: "curve", fn: (x: number) => x*Math.exp(-x), xmin: -1, xmax: 5, ymin: -1, ymax: 0.6, tangentAt: 1, label: "f(x) = x e^(−x) peaks at x = 1" },
    steps: [
      { title: "Differentiate with Product + Chain Rule", math: "f'(x) = 1·e^(−x) + x·(−e^(−x)) = (1 − x)e^(−x)", say: "Apply the product rule to x times e to the minus x: e to the minus x minus x e to the minus x, which factors as 1 minus x times e to the minus x." },
      { title: "Test sign of f'(x) (remember e^(−x) > 0 always)", math: "f'(x) = 0 at x = 1\nFor x < 1: (1 − x) > 0  ⇒  Increasing on (−∞, 1)\nFor x > 1: (1 − x) < 0  ⇒  Decreasing on (1, ∞)", say: "Since e to the minus x is always positive, the sign depends only on 1 minus x: increasing on minus infinity to 1, and decreasing on 1 to infinity." }
    ]
  },
  {
    id: "mt3-1b", tab: "mt3s", topic: "§4.3 Local Extrema",
    question: "1b. Find the local maximum and minimum values of f(x) = x e^(−x).",
    answer: "Local max = 1/e (at x = 1); no local min",
    vis: { kind: "curve", fn: (x: number) => x*Math.exp(-x), xmin: -1, xmax: 5, ymin: -1, ymax: 0.6, tangentAt: 1, label: "Local max at (1, 1/e) ≈ (1, 0.368)" },
    steps: [
      { title: "Apply First Derivative Test at x = 1", math: "f'(x) switches + → − at x = 1  ⇒  Local maximum at x = 1", say: "From part 1a, f prime changes from positive to negative at x equals 1, so there is a local maximum at x equals 1 and no local minimum." },
      { title: "Evaluate f(1)", math: "f(1) = 1 · e^(−1) = 1/e", say: "Plug x equals 1 into the original function f to get 1 over e." }
    ]
  },
  {
    id: "mt3-1c", tab: "mt3s", topic: "§4.3 Concavity & Inflection",
    question: "1c. Find the intervals of concavity and the inflection points of f(x) = x e^(−x).",
    answer: "CD (−∞, 2); CU (2, ∞); IP (2, 2/e²)",
    vis: { kind: "curve", fn: (x: number) => x*Math.exp(-x), xmin: -1, xmax: 5, ymin: -1, ymax: 0.6, tangentAt: 2, label: "Inflection point at (2, 2/e²)" },
    steps: [
      { title: "Differentiate f'(x) = (1 − x)e^(−x) for f''(x)", math: "f''(x) = (−1)e^(−x) + (1 − x)(−e^(−x)) = (x − 2)e^(−x)", say: "Use the product rule again on 1 minus x times e to the minus x. Combining like terms gives x minus 2 times e to the minus x." },
      { title: "Find sign change and IP", math: "f''(x) = 0 at x = 2\nCD: (−∞, 2);   CU: (2, ∞)\nInflection point: (2, 2/e²)", say: "It's concave down before 2 and concave up after 2, with an inflection point at 2 comma 2 over e squared." }
    ]
  },
  {
    id: "mt3-1d", tab: "mt3s", topic: "§4.5 Curve Sketching",
    question: "1d. Using parts a–c, sketch the graph of f(x) = x e^(−x). Label the important points.",
    answer: "Intercept (0,0), Max (1,1/e), IP (2,2/e²), HA y=0 as x→∞",
    vis: { kind: "curve", fn: (x: number) => x*Math.exp(-x), xmin: -1, xmax: 5, ymin: -1, ymax: 0.6, tangentAt: 1, label: "(0,0), Max (1, 1/e), IP (2, 2/e²), HA y=0" },
    steps: [
      { title: "Check end behavior & intercept", math: "Intercept: (0, 0)\nlim(x → ∞) x/eˣ = 0 (HA y = 0);   lim(x → −∞) x e^(−x) = −∞", say: "Plot the origin 0 comma 0. As x goes to infinity, e to the x wins so y approaches 0; as x goes to minus infinity, the graph drops to minus infinity." },
      { title: "Connect labeled points", math: "Rise through (0,0) CD → peak at (1, 1/e) → fall CD to IP (2, 2/e²) → bend CU toward y = 0", say: "Rise concave down through the origin to the peak at 1 comma 1 over e, curve down to the inflection point at 2 comma 2 over e squared, then bend concave up hugging the x-axis." }
    ]
  },
  {
    id: "mt3-2a", tab: "mt3s", topic: "§4.4 l'Hospital (Trig 0/0)",
    question: "2a. Find lim(θ → π/2) of (1 − sin θ) / (1 + cos 2θ).",
    answer: "1/4",
    vis: { kind: "curve", fn: (x: number) => Math.abs(x-Math.PI/2)<0.01 ? 0.25 : (1-Math.sin(x))/(1+Math.cos(2*x)), xmin: 0.3, xmax: 2.8, ymin: 0, ymax: 1, holeAt: [Math.PI/2, 0.25], label: "lim(θ→π/2) = 1/4" },
    steps: [
      { title: "Verify 0/0 and apply l'Hospital once", math: "At π/2: (1 − 1)/(1 − 1) = 0/0\nlim(θ → π/2) (−cos θ) / (−2 sin 2θ) = 0/0 again!", say: "At pi over 2, both top and bottom are 0. Differentiate once to get minus cosine theta over minus 2 sine 2 theta, which is still 0 over 0." },
      { title: "Apply l'Hospital a second time", math: "= lim(θ → π/2) (sin θ) / (−4 cos 2θ) = 1 / (−4(−1)) = 1/4", say: "Differentiate once more: sine theta over minus 4 cosine 2 theta. At pi over 2, cosine pi is minus 1, giving 1 over 4." }
    ]
  },
  {
    id: "mt3-2b", tab: "mt3s", topic: "§4.4 l'Hospital (0·∞)",
    question: "2b. Find lim(x → 1⁺) ln(x) · tan(πx / 2).",
    answer: "−2/π",
    vis: { kind: "curve", fn: (x: number) => Math.abs(x-1)<0.01 ? -2/Math.PI : Math.log(x)*Math.tan(Math.PI*x/2), xmin: 0.4, xmax: 1.6, ymin: -2, ymax: 1, holeAt: [1, -2/Math.PI], label: "lim(x→1⁺) ln(x)tan(πx/2) = −2/π" },
    steps: [
      { title: "Convert 0 · (−∞) to 0 / 0 using cot", math: "tan(πx/2) = 1 / cot(πx/2)\nlim(x → 1⁺) ln(x) / cot(πx/2)   (form 0 / 0)", say: "Move tangent to the bottom as cotangent of pi x over 2, giving 0 over 0." },
      { title: "Apply l'Hospital and evaluate", math: "= lim(x → 1⁺) (1/x) / [ −(π/2) csc²(πx/2) ] = 1 / (−π/2 · 1) = −2/π", say: "Differentiate top to 1 over x and bottom to minus pi halves cosecant squared. At x equals 1, cosecant of pi halves is 1, leaving negative 2 over pi." }
    ]
  },
  {
    id: "mt3-2c", tab: "mt3s", topic: "§4.4 Power 1^∞",
    question: "2c. Find lim(x → 0⁺) (1 + sin 3x)^(1/x).",
    answer: "e³",
    vis: { kind: "curve", fn: (x: number) => x>0.02 ? Math.pow(1+Math.sin(3*x), 1/x) : NaN, xmin: 0, xmax: 0.8, ymin: 0, ymax: 22, label: "lim(x→0⁺) (1 + sin 3x)^(1/x) = e³ ≈ 20.09" },
    steps: [
      { title: "Take ln of y = (1 + sin 3x)^(1/x)", math: "ln y = ln(1 + sin 3x) / x   (0/0 as x → 0⁺)", say: "Take natural log to bring 1 over x down in front, creating a 0 over 0 fraction." },
      { title: "Apply l'Hospital, then exponentiate", math: "lim(x → 0⁺) [ 3 cos(3x) / (1 + sin 3x) ] / 1 = 3\n⇒  lim y = e³", say: "Differentiate top and bottom: at x equals 0 we get 3 over 1 equals 3. Exponentiate back to get e cubed." }
    ]
  },
  {
    id: "mt3-3", tab: "mt3s", topic: "§4.7 Closest Point",
    question: "3. Find the point on the line y = 2x + 3 that is closest to the origin.",
    answer: "(−6/5, 3/5)",
    vis: { kind: "curve", fn: (x: number) => 2*x + 3, xmin: -3, xmax: 1, ymin: -1, ymax: 5, tangentAt: -1.2, label: "Line y = 2x + 3; closest point (−6/5, 3/5)" },
    steps: [
      { title: "Minimize squared distance D(x) = x² + y²", math: "D(x) = x² + (2x + 3)² = 5x² + 12x + 9", say: "Minimizing distance is the same as minimizing distance squared, which avoids square roots. Plug y equals 2x plus 3 into x squared plus y squared." },
      { title: "Set D'(x) = 0 and solve for (x, y)", math: "D'(x) = 10x + 12 = 0  ⇒  x = −6/5\ny = 2(−6/5) + 3 = 3/5", say: "Differentiate to get 10x plus 12 equals 0, so x is minus 6 fifths. Plug into the line equation to get y equals 3 fifths." }
    ]
  },
  {
    id: "mt3-4", tab: "mt3s", topic: "§4.8 Newton's Method",
    question: "4. Use Newton's method with x₁ = 1 to find x₃ (as a fraction) for x³ − x² − 1 = 0.",
    answer: "x₃ = 13/8",
    vis: { kind: "curve", fn: (x: number) => x*x*x - x*x - 1, xmin: 0.5, xmax: 2.3, ymin: -2, ymax: 4, tangentAt: 2, label: "x₁=1 → x₂=2 → x₃=13/8" },
    steps: [
      { title: "Compute f'(x) and x₂", math: "f(x) = x³ − x² − 1,  f'(x) = 3x² − 2x\nx₂ = 1 − (1 − 1 − 1)/(3 − 2) = 1 − (−1)/1 = 2", say: "f prime is 3x squared minus 2x. Starting at x 1 equals 1 gives 1 minus negative 1 over 1, so x 2 equals 2." },
      { title: "Compute x₃ from x₂ = 2", math: "f(2) = 8 − 4 − 1 = 3,   f'(2) = 12 − 4 = 8\nx₃ = 2 − 3/8 = 13/8", say: "At x 2 equals 2, f is 3 and f prime is 8. Subtract 3 eighths from 2 to get x 3 equals 13 eighths." }
    ]
  },
  {
    id: "mt3-5", tab: "mt3s", topic: "§4.9 Antiderivatives",
    question: "5. Find the most general antiderivative of f(x) = 3 + 2/x + 1/x².",
    answer: "3x + 2 ln|x| − 1/x + C",
    vis: { kind: "curve", fn: (x: number) => 3 + 2/x + 1/(x*x), xmin: 0.4, xmax: 4, ymin: 0, ymax: 12, label: "Watch 2/x → 2 ln|x| vs x⁻² → −1/x" },
    steps: [
      { title: "Rewrite 1/x² as x⁻² (keep 2/x as ln!)", math: "f(x) = 3 + 2(1/x) + x⁻²", say: "Notice 2 over x integrates to a logarithm, whereas 1 over x squared is x to the negative 2 and uses the power rule." },
      { title: "Integrate term by term + C", math: "F(x) = 3x + 2 ln|x| − 1/x + C", say: "So the general antiderivative is 3x plus 2 ln absolute value of x, minus 1 over x, plus C." }
    ]
  },
  {
    id: "mt3-6a", tab: "mt3s", topic: "§5.3 FTC (Expand Product)",
    question: "6a. Evaluate ∫₀¹ (u + 2)(u − 3) du.",
    answer: "−37/6",
    vis: { kind: "area", fn: (u: number) => (u+2)*(u-3), a: 0, b: 1, xmin: -0.2, xmax: 1.3, ymin: -7, ymax: 1, label: "Expand to u² − u − 6 before integrating" },
    steps: [
      { title: "Multiply out (FOIL) first", math: "(u + 2)(u − 3) = u² − u − 6", say: "Expand the product into u squared minus u minus 6 before integrating." },
      { title: "Integrate and evaluate on [0, 1]", math: "[ u³/3 − u²/2 − 6u ]₀¹ = 1/3 − 1/2 − 6 = −37/6", say: "Integrate term by term and plug in 1 minus 0: one-third minus one-half minus 6 equals negative 37 sixths." }
    ]
  },
  {
    id: "mt3-6b", tab: "mt3s", topic: "§5.3 FTC (x/2 − 2/x)",
    question: "6b. Evaluate ∫₁² (x/2 − 2/x) dx.",
    answer: "3/4 − 2 ln(2)",
    vis: { kind: "area", fn: (x: number) => x/2 - 2/x, a: 1, b: 2, xmin: 0.7, xmax: 2.3, ymin: -1.8, ymax: 0.5, label: "∫₁² (x/2 − 2/x) dx = 3/4 − 2 ln 2" },
    steps: [
      { title: "Find antiderivative", math: "F(x) = x²/4 − 2 ln|x|", say: "Integrate x over 2 to x squared over 4, and 2 over x to 2 ln absolute value of x." },
      { title: "Evaluate F(2) − F(1)", math: "(4/4 − 2 ln 2) − (1/4 − 2 ln 1) = (1 − 2 ln 2) − 1/4 = 3/4 − 2 ln 2", say: "Since ln 1 is 0, subtracting gives 1 minus one-fourth minus 2 ln 2, which is 3 fourths minus 2 ln 2." }
    ]
  },
  {
    id: "mt3-6c", tab: "mt3s", topic: "§5.5 u-Substitution",
    question: "6c. Evaluate ∫ eˣ √(1 + eˣ) dx.",
    answer: "(2/3)(1 + eˣ)^(3/2) + C",
    vis: { kind: "area", fn: (x: number) => Math.exp(x)*Math.sqrt(1+Math.exp(x)), a: -1, b: 1, xmin: -1.3, xmax: 1.3, ymin: 0, ymax: 6, label: "u = 1 + eˣ ⇒ du = eˣ dx" },
    steps: [
      { title: "Choose u = 1 + eˣ", math: "u = 1 + eˣ  ⇒  du = eˣ dx", say: "Let u equal the expression under the square root, 1 plus e to the x. Its derivative is e to the x d x, which matches cleanly." },
      { title: "Integrate √u du and back-substitute", math: "∫ u^(1/2) du = (2/3) u^(3/2) + C = (2/3)(1 + eˣ)^(3/2) + C", say: "Integrating u to the one-half gives two-thirds u to the three-halves, so substitute 1 plus e to the x back in plus C." }
    ]
  },
  {
    id: "mt3-7", tab: "mt3s", topic: "§5.2 Limit of Riemann Sums",
    question: "7. Use the limit definition with right endpoints to evaluate ∫₀¹ (1 + 3x) dx.",
    answer: "5/2 (2.5)",
    vis: { kind: "riemann", fn: (x: number) => 1 + 3*x, a: 0, b: 1, n: 8, mode: "R", xmin: -0.1, xmax: 1.2, ymin: 0, ymax: 4.3, label: "Δx = 1/n, xᵢ = i/n ⇒ ∫₀¹ (1 + 3x) dx = 5/2" },
    steps: [
      { title: "Set up Δx, xᵢ, and Riemann sum", math: "Δx = 1/n,  xᵢ = i/n\nΣ(i=1..n) (1 + 3i/n)(1/n) = (1/n)·n + (3/n²)·[n(n+1)/2]", say: "With delta x equals 1 over n and x i equals i over n, split the sum into the constant 1 part plus 3 over n squared times the sum of i." },
      { title: "Take limit as n → ∞", math: "= lim(n→∞) [ 1 + (3/2)(1 + 1/n) ] = 1 + 3/2 = 5/2", say: "As n approaches infinity, 1 over n vanishes, leaving 1 plus 3 halves equals 5 halves." }
    ]
  },
  {
    id: "mt3-ec", tab: "mt3s", topic: "§5.1 Sigma Notation",
    question: "Extra credit. Σ(i=1 to n) (i · p) = ?  (p is a constant)",
    answer: "p n(n + 1) / 2",
    vis: { kind: "riemann", fn: (x: number) => x, a: 0, b: 5, n: 5, mode: "R", xmin: 0, xmax: 5.5, ymin: 0, ymax: 5.5, label: "Factor constant p out of Σ(i=1..n) i" },
    steps: [
      { title: "Factor constant p outside the sum", math: "Σ(i=1..n) i·p = p · Σ(i=1..n) i", say: "Because p does not depend on the index i, pull p straight out in front of the sigma." },
      { title: "Apply Gauss's Σi formula", math: "= p · [ n(n + 1) / 2 ]", say: "Replace the sum of i from 1 to n with n times n plus 1 over 2." }
    ]
  },

  // 9. Sample exam, Ch. 4–5 (14)
  {
    id: "m3-1", tab: "mt3p", topic: "§4.3 Graph Shape",
    question: "1. For f(x) = x³ − 3x² − 9x + 5: intervals of inc/dec, local max/min, concavity, and inflection point.",
    answer: "Inc (-∞,-1),(3,∞); Dec (-1,3); Max 10, Min −22; IP (1,−6)",
    vis: { kind: "curve", fn: (x: number) => x*x*x - 3*x*x - 9*x + 5, xmin: -2.5, xmax: 4.5, ymin: -25, ymax: 14, tangentAt: -1, label: "Max (−1, 10), IP (1, −6), Min (3, −22)" },
    steps: [
      { title: "First derivative sign chart", math: "f'(x) = 3x² − 6x − 9 = 3(x − 3)(x + 1) = 0  ⇒  x = −1, 3\nInc: (−∞, −1) ∪ (3, ∞);   Dec: (−1, 3)", say: "Factor f prime as 3 times x minus 3 times x plus 1. Increasing outside minus 1 and 3, decreasing between them." },
      { title: "Local extrema & Inflection point", math: "Local max f(−1) = 10;   Local min f(3) = −22\nf''(x) = 6x − 6 = 0 ⇒ x = 1;  CD (−∞, 1), CU (1, ∞), IP (1, −6)", say: "Plug minus 1 and 3 into f to get local max 10 and local min minus 22. Second derivative is 6x minus 6, giving inflection point 1 comma minus 6." }
    ]
  },
  {
    id: "m3-2", tab: "mt3p", topic: "§4.4 l'Hospital (Twice)",
    question: "2. Find lim(x → 0) of (x − sin x) / x³.",
    answer: "1/6",
    vis: { kind: "curve", fn: (x: number) => Math.abs(x)<0.02 ? 1/6 : (x-Math.sin(x))/(x*x*x), xmin: -2, xmax: 2, ymin: 0, ymax: 0.3, holeAt: [0, 1/6], label: "lim(x→0) (x − sin x)/x³ = 1/6" },
    steps: [
      { title: "Apply l'Hospital twice", math: "0/0 → lim(x→0) (1 − cos x)/(3x²) → 0/0 → lim(x→0) (sin x)/(6x)", say: "Differentiating top and bottom twice takes us from 1 minus cosine x over 3x squared to sine x over 6x." },
      { title: "Evaluate (or l'Hospital a 3rd time)", math: "= lim(x→0) (cos x) / 6 = 1/6", say: "One more round gives cosine x over 6, which at x equals 0 equals 1 sixth." }
    ]
  },
  {
    id: "m3-3", tab: "mt3p", topic: "§4.4 Power 1^∞",
    question: "3. Find lim(x → ∞) (1 + 3/x)^(2x).",
    answer: "e⁶",
    vis: { kind: "curve", fn: (x: number) => x>0.5 ? Math.pow(1+3/x, 2*x) : NaN, xmin: 0, xmax: 20, ymin: 0, ymax: 420, label: "(1 + 3/x)^(2x) → e⁶ ≈ 403.4" },
    steps: [
      { title: "Take ln and rewrite as t = 1/x → 0", math: "ln y = 2x ln(1 + 3/x) = 2 ln(1 + 3/x) / (1/x)", say: "Take natural log and move x to the denominator as 1 over x so we have a 0 over 0 fraction." },
      { title: "Apply l'Hospital and exponentiate", math: "lim(x→∞) 2 [ −3/x² / (1 + 3/x) ] / (−1/x²) = 6  ⇒  lim y = e⁶", say: "Differentiate top and bottom: the minus 1 over x squared terms cancel, leaving 2 times 3 equals 6. Exponentiate to get e to the sixth." }
    ]
  },
  {
    id: "m3-4", tab: "mt3p", topic: "§4.5 Slant Asymptote Sketch",
    question: "4. Sketch y = x² / (x + 1): domain, asymptotes (including slant), inc/dec, extremes, concavity.",
    answer: "VA x=−1; Slant y=x−1; Max (−2,−4), Min (0,0)",
    vis: { kind: "curve", fn: (x: number) => (x*x)/(x+1), xmin: -5, xmax: 4, ymin: -10, ymax: 6, label: "VA x=−1, Slant asymptote y=x−1" },
    steps: [
      { title: "Long divide for slant asymptote", math: "x²/(x + 1) = x − 1 + 1/(x + 1)\nDomain: x ≠ −1;   VA: x = −1;   Slant asymptote: y = x − 1", say: "Divide x squared by x plus 1 to get x minus 1 plus remainder 1 over x plus 1. So x equals minus 1 is a vertical asymptote and y equals x minus 1 is a slant asymptote." },
      { title: "First & second derivatives", math: "y' = x(x + 2)/(x + 1)² = 0 ⇒ Max (−2, −4), Min (0, 0)\ny'' = 2/(x + 1)³ ⇒ CD (−∞, −1), CU (−1, ∞)", say: "y prime equals 0 at minus 2 and 0, giving a local max at minus 2 comma minus 4 and a local min at the origin. Concavity flips at the vertical asymptote x equals minus 1." }
    ]
  },
  {
    id: "m3-5", tab: "mt3p", topic: "§4.7 Fence Optimization",
    question: "5. 240 m of fence encloses a rectangle and divides it in two parallel to one side. Find max total area.",
    answer: "2400 m² (40 m × 60 m)",
    vis: { kind: "curve", fn: (x: number) => (x>=0 && x<=80) ? x*(120 - 1.5*x) : NaN, xmin: 0, xmax: 85, ymin: 0, ymax: 2600, tangentAt: 40, label: "3x + 2y = 240 ⇒ A(x) peaks at x = 40, A = 2400" },
    steps: [
      { title: "Write constraint with 3 dividers of length x", math: "3x + 2y = 240  ⇒  y = 120 − (3/2)x\nA(x) = x(120 − 1.5x) = 120x − 1.5x²", say: "Counting the middle divider, there are 3 segments of length x and 2 of length y, so 3x plus 2y equals 240. Solve for y and plug into Area." },
      { title: "Set A'(x) = 0", math: "A'(x) = 120 − 3x = 0  ⇒  x = 40 m,  y = 60 m\nMax area = 40 · 60 = 2400 m²", say: "Differentiate to get 120 minus 3x equals 0, giving x equals 40 meters, y equals 60 meters, and maximum area 2400 square meters." }
    ]
  },
  {
    id: "m3-6", tab: "mt3p", topic: "§4.8 Newton's Method",
    question: "6. Use one step of Newton's method on x³ − 2x − 5 = 0 with x₁ = 2. Find x₂.",
    answer: "x₂ = 21/10 = 2.1",
    vis: { kind: "curve", fn: (x: number) => x*x*x - 2*x - 5, xmin: 1, xmax: 2.6, ymin: -4, ymax: 4, tangentAt: 2, label: "x₁ = 2 ⇒ x₂ = 2.1" },
    steps: [
      { title: "Evaluate f(2) and f'(2)", math: "f(x) = x³ − 2x − 5 ⇒ f(2) = 8 − 4 − 5 = −1\nf'(x) = 3x² − 2 ⇒ f'(2) = 12 − 2 = 10", say: "At x 1 equals 2, f of 2 is negative 1, and f prime of 2 is 10." },
      { title: "Compute x₂", math: "x₂ = 2 − (−1)/10 = 2.1  (21/10)", say: "Subtract negative 1 tenth from 2 to get x 2 equals 2.1." }
    ]
  },
  {
    id: "m3-7", tab: "mt3p", topic: "§4.9 Antiderivative IVP",
    question: "7. Find f if f'(x) = 4x³ − 3/x² and f(1) = 2.",
    answer: "f(x) = x⁴ + 3/x − 2",
    vis: { kind: "curve", fn: (x: number) => Math.pow(x,4) + 3/x - 2, xmin: 0.4, xmax: 2.2, ymin: 0, ymax: 12, tangentAt: 1, label: "f(x) = x⁴ + 3/x − 2 passing through (1, 2)" },
    steps: [
      { title: "Integrate f'(x) = 4x³ − 3x⁻²", math: "f(x) = x⁴ + 3x⁻¹ + C = x⁴ + 3/x + C", say: "Integrate 4x cubed to x to the fourth, and minus 3 x to the minus 2 to plus 3 over x, plus C." },
      { title: "Use f(1) = 2 to solve for C", math: "f(1) = 1 + 3 + C = 2  ⇒  C = −2\nf(x) = x⁴ + 3/x − 2", say: "Plug in x equals 1: 4 plus C equals 2 gives C equals negative 2." }
    ]
  },
  {
    id: "m3-8", tab: "mt3p", topic: "§5.1 Left Riemann Sum",
    question: "8. Estimate the area under f(x) = x² + 1 on [0, 3] with L₃.",
    answer: "L₃ = 8",
    vis: { kind: "riemann", fn: (x: number) => x*x + 1, a: 0, b: 3, n: 3, mode: "L", xmin: -0.2, xmax: 3.3, ymin: 0, ymax: 10.5, label: "L₃ on [0, 3] under x² + 1" },
    steps: [
      { title: "Find Δx and left endpoints", math: "Δx = (3 − 0)/3 = 1\nLeft endpoints: x = 0, 1, 2", say: "Width delta x is 1, so the three left endpoints on 0 to 3 are 0, 1, and 2." },
      { title: "Sum heights × Δx", math: "L₃ = 1 · (f(0) + f(1) + f(2)) = 1 · (1 + 2 + 5) = 8", say: "Plug into x squared plus 1 to get heights 1, 2, and 5, which sum to 8." }
    ]
  },
  {
    id: "m3-9", tab: "mt3p", topic: "§5.2 Sum → Integral",
    question: "9. Write lim(n→∞) Σ(i=1..n) (3/n)(1 + 3i/n)² as a definite integral, then evaluate it.",
    answer: "∫₁⁴ x² dx = 21",
    vis: { kind: "riemann", fn: (x: number) => x*x, a: 1, b: 4, n: 8, mode: "R", xmin: 0.5, xmax: 4.3, ymin: 0, ymax: 17, label: "Δx = 3/n, xᵢ = 1 + 3i/n ⇒ ∫₁⁴ x² dx" },
    steps: [
      { title: "Identify interval [a, b] and f(x)", math: "xᵢ = 1 + 3i/n, Δx = 3/n  ⇒  [a, b] = [1, 4], f(x) = x²", say: "Seeing 1 plus 3i over n tells us a equals 1 and width is 3, so the interval is 1 to 4 and the function is x squared." },
      { title: "Evaluate ∫₁⁴ x² dx", math: "[ x³/3 ]₁⁴ = 64/3 − 1/3 = 63/3 = 21", say: "Integrate x squared from 1 to 4: 64 thirds minus 1 third is 63 thirds, which equals 21." }
    ]
  },
  {
    id: "m3-10", tab: "mt3p", topic: "§5.3 FTC1 (Both Limits)",
    question: "10. Find d/dx ∫ₓ^(x²) cos(t) dt.",
    answer: "2x cos(x²) − cos(x)",
    vis: { kind: "ftc", fn: (t: number) => Math.cos(t) + 1.2, a: 0.5, b: 2, xmin: 0, xmax: 2.5, ymin: 0, ymax: 2.5, label: "Top bound x² times 2x, minus bottom bound x" },
    steps: [
      { title: "Split at 0 and apply FTC1 + Chain", math: "d/dx [ ∫₀^(x²) cos(t) dt − ∫₀ˣ cos(t) dt ]\n= cos(x²) · 2x − cos(x) · 1", say: "Split the integral at 0 into top minus bottom, plug each limit in for t, and multiply each by the derivative of its limit." },
      { title: "Write simplified result", math: "= 2x cos(x²) − cos(x)", say: "You get 2x cosine of x squared minus cosine x." }
    ]
  },
  {
    id: "m3-11", tab: "mt3p", topic: "§5.3 FTC Part 2",
    question: "11. Evaluate ∫₁⁴ (2√x − 1/√x) dx.",
    answer: "22/3",
    vis: { kind: "area", fn: (x: number) => 2*Math.sqrt(x) - 1/Math.sqrt(x), a: 1, b: 4, xmin: 0.5, xmax: 4.5, ymin: 0, ymax: 4, label: "Rewrite as 2x^(1/2) − x^(−1/2)" },
    steps: [
      { title: "Rewrite with fractional powers & integrate", math: "∫₁⁴ (2x^(1/2) − x^(−1/2)) dx\nF(x) = (4/3)x^(3/2) − 2x^(1/2)", say: "Write roots as x to the one-half and x to the negative one-half. Integrating gives four-thirds x to the three-halves minus 2 root x." },
      { title: "Evaluate F(4) − F(1)", math: "(32/3 − 4) − (4/3 − 2) = 20/3 − (−2/3) = 22/3", say: "At 4 we get 32 thirds minus 4; at 1 we get 4 thirds minus 2. Subtracting gives 22 thirds." }
    ]
  },
  {
    id: "m3-12", tab: "mt3p", topic: "§5.5 Definite u-Sub",
    question: "12. Evaluate ∫₀¹ x e^(x²) dx.",
    answer: "(e − 1)/2",
    vis: { kind: "area", fn: (x: number) => x*Math.exp(x*x), a: 0, b: 1, xmin: -0.2, xmax: 1.3, ymin: 0, ymax: 3, label: "u = x² keeps bounds [0, 1]" },
    steps: [
      { title: "Substitute u = x² and check bounds", math: "u = x²,  x dx = (1/2) du\nx = 0 → u = 0,   x = 1 → u = 1", say: "Let u equal x squared, so x d x is one-half d u, and the bounds 0 and 1 stay 0 and 1." },
      { title: "Evaluate (1/2) ∫₀¹ eᵘ du", math: "= (1/2)(e¹ − e⁰) = (e − 1)/2", say: "Integrating e to the u from 0 to 1 gives e minus 1, over 2." }
    ]
  },
  {
    id: "m3-13", tab: "mt3p", topic: "§5.5 u-Sub (ln x / x)",
    question: "13. Find ∫ (ln x) / x dx.",
    answer: "(1/2)(ln x)² + C",
    vis: { kind: "area", fn: (x: number) => x>0.2 ? Math.log(x)/x : NaN, a: 1, b: 4, xmin: 0.2, xmax: 4.5, ymin: -0.5, ymax: 0.6, label: "u = ln(x), du = (1/x) dx" },
    steps: [
      { title: "Substitute u = ln x", math: "u = ln x  ⇒  du = (1/x) dx", say: "Let u equal ln x because its derivative 1 over x is sitting right there." },
      { title: "Integrate u du", math: "∫ u du = u²/2 + C = (1/2)(ln x)² + C", say: "Integrate u to u squared over 2, giving one-half of ln x squared plus C." }
    ]
  },
  {
    id: "m3-14", tab: "mt3p", topic: "§5.4 Displacement & Distance",
    question: "14. v(t) = t² − 4t + 3 m/s on [0, 3]. Find displacement and total distance traveled.",
    answer: "Displacement = 0 m; Total distance = 8/3 m",
    vis: { kind: "motion", fn: (t: number) => t*t - 4*t + 3, a: 0, b: 3, xmin: -0.2, xmax: 3.3, ymin: -1.5, ymax: 3.5, label: "v(t) = (t−1)(t−3): positive on [0,1], negative on [1,3]" },
    steps: [
      { title: "Displacement = ∫₀³ v(t) dt", math: "F(t) = t³/3 − 2t² + 3t\nF(3) − F(0) = (9 − 18 + 9) − 0 = 0 m", say: "Integrate velocity directly from 0 to 3: 9 minus 18 plus 9 equals 0 meters displacement." },
      { title: "Split at root t = 1 for total distance", math: "v(t) = (t − 1)(t − 3) = 0 at t = 1, 3\nDistance = |F(1) − F(0)| + |F(3) − F(1)| = |4/3| + |0 − 4/3| = 8/3 m", say: "Velocity crosses zero at t equals 1. Adding the magnitude of both arches gives 4 thirds plus 4 thirds, equals 8 thirds meters." }
    ]
  },
  // 10. Practice Final (25)
  {
    id: "fx-1", tab: "final", topic: "§2.3 Factoring Limits",
    question: "1. Find lim(x → 3) of (x² − 9) / (x² − 2x − 3).",
    answer: "3/2",
    vis: { kind: "curve", fn: (x: number) => (x + 3) / (x + 1), xmin: -0.5, xmax: 5.5, ymin: 0, ymax: 4, holeAt: [3, 1.5], label: "y = (x²−9)/(x²−2x−3), hole at (3, 1.5)" },
    steps: [
      { title: "Test direct substitution", math: "Plug in x = 3: (3² − 9) / (3² − 2(3) − 3) = 0 / 0", say: "First, try plugging in x equals 3 directly. Both top and bottom give zero, so we get the indeterminate form zero over zero. That tells us x minus 3 is a common factor." },
      { title: "Factor numerator & denominator", math: "(x² − 9) = (x − 3)(x + 3)\n(x² − 2x − 3) = (x − 3)(x + 1)", say: "Factor the numerator as a difference of squares, x minus 3 times x plus 3. Factor the denominator into x minus 3 times x plus 1." },
      { title: "Cancel common factor & evaluate", math: "lim(x → 3) (x + 3) / (x + 1) = (3 + 3) / (3 + 1) = 6 / 4 = 3/2", say: "Cancel the x minus 3 factor since x is approaching 3 but not equal to 3. Now plug x equals 3 into x plus 3 over x plus 1, giving 6 over 4, which reduces to 3 halves." }
    ]
  },
  {
    id: "fx-2", tab: "final", topic: "§2.5 Continuity",
    question: "2. Find a so that f(x) = { ax + 1 if x < 2; x² − a if x ≥ 2 } is continuous everywhere.",
    answer: "a = 1",
    vis: { kind: "curve", fn: (x: number) => x < 2 ? x + 1 : x * x - 1, xmin: -1, xmax: 4, ymin: -1, ymax: 8, tangentAt: 2, label: "At a = 1, both branches meet at (2, 3)" },
    steps: [
      { title: "Check where continuity could fail", math: "ax + 1 and x² − a are polynomials, so only x = 2 needs checking.", say: "Each piece is a polynomial, so it's automatically continuous away from 2. To be continuous everywhere, the left-hand limit, right-hand limit, and value at x equals 2 must match." },
      { title: "Compute left & right limits at x = 2", math: "lim(x → 2⁻) (ax + 1) = 2a + 1\nlim(x → 2⁺) (x² − a) = 4 − a = f(2)", say: "From the left, plug 2 into a x plus 1 to get 2 a plus 1. From the right, plug 2 into x squared minus a to get 4 minus a." },
      { title: "Set them equal and solve for a", math: "2a + 1 = 4 − a  ⇒  3a = 3  ⇒  a = 1", say: "Set 2 a plus 1 equal to 4 minus a. Add a to both sides and subtract 1 to get 3 a equals 3, so a equals 1." }
    ]
  },
  {
    id: "fx-3", tab: "final", topic: "§2.8 Limit Definition",
    question: "3. Use the definition of the derivative to find f'(x) for f(x) = 1 / (x + 2).",
    answer: "f'(x) = −1 / (x + 2)²",
    vis: { kind: "curve", fn: (x: number) => 1 / (x + 2), xmin: -1.5, xmax: 4, ymin: -1, ymax: 3, tangentAt: 0, label: "f(x) = 1/(x+2), tangent at x=0 has slope −1/4" },
    steps: [
      { title: "Write the limit definition", math: "f'(x) = lim(h → 0) [ 1/(x + h + 2) − 1/(x + 2) ] / h", say: "Start with the limit as h approaches 0 of f of x plus h minus f of x, all divided by h." },
      { title: "Combine fractions over common denominator", math: "= lim(h → 0) [ (x + 2) − (x + h + 2) ] / [ h(x + h + 2)(x + 2) ]\n= lim(h → 0) −h / [ h(x + h + 2)(x + 2) ]", say: "Combine the two fractions in the numerator using the common denominator x plus h plus 2 times x plus 2. The x and 2 cancel out, leaving just negative h on top." },
      { title: "Cancel h and take the limit", math: "= lim(h → 0) −1 / [ (x + h + 2)(x + 2) ] = −1 / (x + 2)²", say: "Cancel h from top and bottom, then let h go to zero. You get negative 1 over x plus 2 squared." }
    ]
  },
  {
    id: "fx-4", tab: "final", topic: "§3.2 & §3.4 Product + Chain",
    question: "4. Differentiate y = x³ e^(2x).",
    answer: "y' = x²(3 + 2x)e^(2x)",
    vis: { kind: "curve", fn: (x: number) => Math.pow(x, 3) * Math.exp(2 * x), xmin: -2, xmax: 1.2, ymin: -1, ymax: 4, tangentAt: 0.5, label: "y = x³ e^(2x)" },
    steps: [
      { title: "Spot the Product Rule", math: "u = x³  ⇒  u' = 3x²\nv = e^(2x)  ⇒  v' = 2e^(2x)  (Chain Rule)", say: "This is a product of x cubed and e to the 2x. By the chain rule, the derivative of e to the 2x is 2 e to the 2x." },
      { title: "Apply u'v + uv'", math: "y' = 3x² · e^(2x) + x³ · 2e^(2x)", say: "Apply the product rule: derivative of the first times the second, plus the first times the derivative of the second." },
      { title: "Factor common terms", math: "y' = x² e^(2x) (3 + 2x)", say: "Factor out x squared times e to the 2x to leave a clean final answer: x squared e to the 2x times 3 plus 2x." }
    ]
  },
  {
    id: "fx-5", tab: "final", topic: "§3.2 Quotient Rule",
    question: "5. Differentiate y = (x² + 1) / (x − 1).",
    answer: "y' = (x² − 2x − 1) / (x − 1)²",
    vis: { kind: "curve", fn: (x: number) => (x * x + 1) / (x - 1), xmin: -2, xmax: 4, ymin: -8, ymax: 10, tangentAt: 2, label: "y = (x²+1)/(x−1)" },
    steps: [
      { title: "Set up Quotient Rule (low d-high − high d-low) / low²", math: "high = x² + 1 (d-high = 2x)\nlow = x − 1 (d-low = 1)", say: "Use the quotient rule: bottom times derivative of top, minus top times derivative of bottom, all over bottom squared." },
      { title: "Substitute derivatives", math: "y' = [ (x − 1)(2x) − (x² + 1)(1) ] / (x − 1)²", say: "Plug in 2x for the derivative of x squared plus 1, and 1 for the derivative of x minus 1." },
      { title: "Expand & simplify numerator", math: "= (2x² − 2x − x² − 1) / (x − 1)² = (x² − 2x − 1) / (x − 1)²", say: "Distribute carefully—watch that minus sign in front of x squared plus 1—and combine like terms to get x squared minus 2x minus 1 over x minus 1 squared." }
    ]
  },
  {
    id: "fx-6", tab: "final", topic: "§3.4 Chain Rule (Nested)",
    question: "6. Differentiate y = sin²(3x).",
    answer: "y' = 6 sin(3x) cos(3x) = 3 sin(6x)",
    vis: { kind: "curve", fn: (x: number) => Math.pow(Math.sin(3 * x), 2), xmin: -1.5, xmax: 1.5, ymin: -0.2, ymax: 1.3, tangentAt: 0.25, label: "y = sin²(3x)" },
    steps: [
      { title: "Rewrite power clearly", math: "y = [ sin(3x) ]²   (3 layers: ( )² → sin( ) → 3x)", say: "Rewrite sine squared of 3x as sine of 3x, all squared. There are three nested layers: the square, then sine, then 3x." },
      { title: "Peel outside-in", math: "Outer power: 2 sin(3x)\nMiddle sin: · cos(3x)\nInner 3x: · 3", say: "Differentiate outside-in: bring down the 2 leaving sine of 3x inside, multiply by cosine of 3x, and finally multiply by the derivative of 3x, which is 3." },
      { title: "Multiply constants", math: "y' = 6 sin(3x) cos(3x) = 3 sin(6x)", say: "Multiply 2 times 3 to get 6 sine 3x cosine 3x, which also simplifies via the double-angle identity to 3 sine 6x." }
    ]
  },
  {
    id: "fx-7", tab: "final", topic: "§3.6 Log + Chain Rule",
    question: "7. Differentiate y = ln(x² + eˣ).",
    answer: "y' = (2x + eˣ) / (x² + eˣ)",
    vis: { kind: "curve", fn: (x: number) => Math.log(x * x + Math.exp(x)), xmin: -2, xmax: 3, ymin: -1, ymax: 4, tangentAt: 0, label: "y = ln(x² + eˣ)" },
    steps: [
      { title: "Recall d/dx [ln(u)] = u' / u", math: "Here u = x² + eˣ", say: "Remember the rule: the derivative of natural log of u is u prime over u." },
      { title: "Differentiate the inside u", math: "u' = 2x + eˣ", say: "The derivative of the inside, x squared plus e to the x, is 2x plus e to the x." },
      { title: "Assemble u' / u", math: "y' = (2x + eˣ) / (x² + eˣ)", say: "Put u prime on top and u on the bottom: 2x plus e to the x, over x squared plus e to the x." }
    ]
  },
  {
    id: "fx-8", tab: "final", topic: "§3.6 Inverse Trig",
    question: "8. Differentiate y = tan⁻¹(√x).",
    answer: "y' = 1 / [ 2√x (1 + x) ]",
    vis: { kind: "curve", fn: (x: number) => x >= 0 ? Math.atan(Math.sqrt(x)) : NaN, xmin: -0.2, xmax: 5, ymin: -0.2, ymax: 1.7, tangentAt: 1, label: "y = arctan(√x)" },
    steps: [
      { title: "Use d/dx [tan⁻¹(u)] = u' / (1 + u²)", math: "u = √x = x^(1/2)  ⇒  u² = (√x)² = x", say: "The derivative of arctangent of u is 1 over 1 plus u squared, times u prime. Here u is square root of x, so u squared is just x." },
      { title: "Differentiate u = √x", math: "u' = 1 / (2√x)", say: "The derivative of square root of x is 1 over 2 root x." },
      { title: "Multiply together", math: "y' = [ 1 / (1 + x) ] · [ 1 / (2√x) ] = 1 / [ 2√x (1 + x) ]", say: "Multiply the pieces to get 1 over 2 root x times the quantity 1 plus x." }
    ]
  },
  {
    id: "fx-9", tab: "final", topic: "§3.5 Implicit Differentiation",
    question: "9. Find dy/dx at (1, 2) if x² + xy + y² = 7.",
    answer: "dy/dx = −4/5",
    vis: { kind: "curve", fn: (x: number) => (-x + Math.sqrt(Math.max(0, 28 - 3 * x * x))) / 2, xmin: -3, xmax: 3, ymin: -1, ymax: 4, tangentAt: 1, label: "x² + xy + y² = 7 at (1, 2), slope −4/5" },
    steps: [
      { title: "Differentiate both sides with respect to x", math: "2x + [ (1)y + x(dy/dx) ] + 2y(dy/dx) = 0", say: "Differentiate term by term. Watch the middle term x y: it requires the product rule, giving y plus x times d y d x. And y squared gives 2y times d y d x." },
      { title: "Plug in (x, y) = (1, 2) right away", math: "2(1) + 2 + 1·(dy/dx) + 2(2)(dy/dx) = 0", say: "Since we only need the slope at a point, plug in x equals 1 and y equals 2 immediately to make the algebra super easy." },
      { title: "Solve for dy/dx", math: "4 + 5(dy/dx) = 0  ⇒  dy/dx = −4/5", say: "Combine constants to get 4 plus 5 d y d x equals 0, so d y d x equals negative 4 fifths." }
    ]
  },
  {
    id: "fx-10", tab: "final", topic: "§3.6 Log Differentiation",
    question: "10. Differentiate y = x^(sin x).",
    answer: "y' = x^(sin x) [ cos(x) ln(x) + sin(x)/x ]",
    vis: { kind: "curve", fn: (x: number) => x > 0 ? Math.pow(x, Math.sin(x)) : NaN, xmin: 0.05, xmax: 5, ymin: 0, ymax: 3.5, tangentAt: 1.5, label: "y = x^(sin x) (variable base & exponent)" },
    steps: [
      { title: "Take ln of both sides", math: "ln y = ln(x^(sin x)) = sin(x) · ln(x)", say: "Because both the base and exponent contain x, neither the power rule nor the exponential rule works. Take the natural log of both sides to bring sine x down in front." },
      { title: "Differentiate implicitly + Product Rule", math: "(1/y) y' = cos(x) ln(x) + sin(x) · (1/x)", say: "Differentiate the left side to get y prime over y. On the right, use the product rule on sine x times ln x." },
      { title: "Multiply by y = x^(sin x)", math: "y' = x^(sin x) [ cos(x) ln(x) + sin(x)/x ]", say: "Multiply both sides by y, replacing y with the original x to the sine x." }
    ]
  },
  {
    id: "fx-11", tab: "final", topic: "§3.9 Related Rates",
    question: "11. A 13-ft ladder leans against a wall. Bottom slides away at 2 ft/s. How fast is the top sliding down when x = 5 ft?",
    answer: "5/6 ft/s downward (dy/dt = −5/6)",
    vis: { kind: "ladder", label: "x² + y² = 13² (5-12-13 right triangle)" },
    steps: [
      { title: "Write the geometry equation", math: "x² + y² = 13² = 169", say: "Draw the right triangle: base x, height y, hypotenuse 13. By the Pythagorean theorem, x squared plus y squared equals 169." },
      { title: "Differentiate with respect to time t", math: "2x(dx/dt) + 2y(dy/dt) = 0  ⇒  x(dx/dt) + y(dy/dt) = 0", say: "Differentiate both sides with respect to t, then divide by 2." },
      { title: "Find y at the instant x = 5, then solve", math: "y = √(169 − 25) = 12 ft\n5(2) + 12(dy/dt) = 0  ⇒  dy/dt = −10/12 = −5/6 ft/s", say: "When x is 5, y is 12 by the 5-12-13 triangle. Plug in dx dt equals 2 to find dy dt equals negative 5 sixths feet per second." }
    ]
  },
  {
    id: "fx-12", tab: "final", topic: "§3.10 Linear Approximation",
    question: "12. Use a linear approximation to estimate √4.1 (no calculator).",
    answer: "2.025",
    vis: { kind: "curve", fn: (x: number) => Math.sqrt(Math.max(0, x)), xmin: 0, xmax: 6, ymin: 0, ymax: 3, tangentAt: 4, label: "L(x) = 2 + (1/4)(x − 4) tangent to √x at x=4" },
    steps: [
      { title: "Pick easy anchor point a = 4", math: "f(x) = √x,  a = 4  ⇒  f(4) = 2", say: "Choose f of x equals square root of x, and anchor at a equals 4 since 4.1 is close to 4 and square root of 4 is exact." },
      { title: "Build tangent line L(x)", math: "f'(x) = 1/(2√x)  ⇒  f'(4) = 1/4\nL(x) = f(4) + f'(4)(x − 4) = 2 + (1/4)(x − 4)", say: "Find the slope f prime of 4 equals 1 fourth. So the tangent line L of x is 2 plus one-fourth times x minus 4." },
      { title: "Plug in x = 4.1", math: "√4.1 ≈ L(4.1) = 2 + (1/4)(0.1) = 2 + 0.025 = 2.025", say: "Plug in x equals 4.1: one-fourth of 0.1 is 0.025, giving an estimate of 2.025." }
    ]
  },
  {
    id: "fx-13", tab: "final", topic: "§4.1 Closed Interval Extrema",
    question: "13. Find the absolute max and min of f(x) = x³ − 3x² + 1 on [−1, 3].",
    answer: "Abs max = 1 (at x = 0, 3); Abs min = −3 (at x = −1, 2)",
    vis: { kind: "curve", fn: (x: number) => x*x*x - 3*x*x + 1, xmin: -1.3, xmax: 3.3, ymin: -4, ymax: 2.5, tangentAt: 2, label: "f(x) = x³ − 3x² + 1 on [−1, 3]" },
    steps: [
      { title: "Find critical numbers in (−1, 3)", math: "f'(x) = 3x² − 6x = 3x(x − 2) = 0  ⇒  x = 0, x = 2", say: "Take the derivative: 3x squared minus 6x, which factors as 3x times x minus 2. Setting it to zero gives critical numbers x equals 0 and x equals 2, both inside the interval." },
      { title: "Evaluate f at critical numbers & endpoints", math: "f(−1) = −1 − 3 + 1 = −3\nf(0) = 1\nf(2) = 8 − 12 + 1 = −3\nf(3) = 27 − 27 + 1 = 1", say: "Plug both critical numbers and both endpoints into the original function f. We get minus 3 at x equals minus 1, 1 at x equals 0, minus 3 at x equals 2, and 1 at x equals 3." },
      { title: "Pick largest and smallest", math: "Absolute max = 1  (at x = 0, 3)\nAbsolute min = −3  (at x = −1, 2)", say: "The highest value is 1 and the lowest value is negative 3." }
    ]
  },
  {
    id: "fx-14", tab: "final", topic: "§4.3 Shape of a Graph",
    question: "14. For f(x) = 3x⁵ − 5x³: intervals of increase/decrease, local extremes, concavity, inflection points.",
    answer: "Inc (-∞,-1),(1,∞); Dec (-1,1); Max (-1,2), Min (1,-2); IP at x = 0, ±1/√2",
    vis: { kind: "curve", fn: (x: number) => 3*Math.pow(x,5) - 5*Math.pow(x,3), xmin: -1.5, xmax: 1.5, ymin: -3, ymax: 3, tangentAt: -1, label: "f(x) = 3x⁵ − 5x³" },
    steps: [
      { title: "First derivative sign chart (Inc / Dec & Local Extrema)", math: "f'(x) = 15x⁴ − 15x² = 15x²(x − 1)(x + 1) = 0  ⇒  x = −1, 0, 1\nf'(x) > 0 on (−∞, −1) ∪ (1, ∞)  [Inc]\nf'(x) < 0 on (−1, 0) and (0, 1)  [Dec on (−1, 1)]", say: "Factor f prime as 15 x squared times x minus 1 times x plus 1. Notice x squared never changes sign at 0! So f increases up to minus 1, decreases from minus 1 to 1, and increases after 1." },
      { title: "Local Max & Min values", math: "Local max: f(−1) = 3(−1) − 5(−1) = 2\nLocal min: f(1) = 3 − 5 = −2  (x = 0 is neither)", say: "At x equals minus 1, slope goes plus to minus, so local max is 2. At x equals 1, slope goes minus to plus, so local min is minus 2." },
      { title: "Second derivative (Concavity & Inflection)", math: "f''(x) = 60x³ − 30x = 30x(2x² − 1) = 0  ⇒  x = 0, ±1/√2\nCU: (−1/√2, 0) ∪ (1/√2, ∞)\nCD: (−∞, −1/√2) ∪ (0, 1/√2)", say: "Take the second derivative: 30x times 2x squared minus 1. It changes sign at all three roots: minus 1 over root 2, 0, and plus 1 over root 2, giving three inflection points." }
    ]
  },
  {
    id: "fx-15", tab: "final", topic: "§4.4 l'Hospital's Rule",
    question: "15. Find lim(x → 0) of (e^(2x) − 1) / sin(x).",
    answer: "2",
    vis: { kind: "curve", fn: (x: number) => Math.abs(x) < 0.01 ? 2 : (Math.exp(2*x) - 1) / Math.sin(x), xmin: -1.5, xmax: 1.5, ymin: -0.5, ymax: 5, holeAt: [0, 2], label: "lim(x→0) (e^(2x)−1)/sin(x) = 2" },
    steps: [
      { title: "Check indeterminate form", math: "At x = 0: (e⁰ − 1) / sin(0) = 0 / 0  (l'Hospital applies)", say: "Plug in x equals 0: numerator is e to the 0 minus 1 which is 0, and denominator is sine 0 which is 0. Zero over zero means l'Hospital's Rule applies." },
      { title: "Differentiate top and bottom separately", math: "lim(x → 0) [ 2e^(2x) ] / cos(x)", say: "Differentiate top and bottom separately—never use the quotient rule here! Top becomes 2 e to the 2x, bottom becomes cosine x." },
      { title: "Evaluate at x = 0", math: "= 2e⁰ / cos(0) = 2 / 1 = 2", say: "Plug in x equals 0: 2 times 1 over 1 gives 2." }
    ]
  },
  {
    id: "fx-16", tab: "final", topic: "§4.4 Indeterminate Power ∞⁰",
    question: "16. Find lim(x → ∞) of x^(1/x).",
    answer: "1",
    vis: { kind: "curve", fn: (x: number) => x > 0.1 ? Math.pow(x, 1/x) : NaN, xmin: 0, xmax: 12, ymin: 0, ymax: 2, label: "y = x^(1/x) → 1 as x → ∞" },
    steps: [
      { title: "Identify form and take ln", math: "Form: ∞⁰. Let y = x^(1/x), so ln y = (ln x) / x", say: "As x approaches infinity, x to the 1 over x has indeterminate form infinity to the zero. Set y equal to x to the 1 over x and take natural log to get ln x over x." },
      { title: "Apply l'Hospital's Rule to ln y", math: "lim(x → ∞) (ln x) / x  [∞/∞] = lim(x → ∞) (1/x) / 1 = 0", say: "Now we have infinity over infinity. Apply l'Hospital's Rule: derivative of ln x is 1 over x, derivative of x is 1, so the limit of ln y is 0." },
      { title: "Exponentiate back (don't stop at 0!)", math: "lim(x → ∞) y = e⁰ = 1", say: "Remember that 0 is the limit of ln y, not y! Exponentiate to get e to the 0, which equals 1." }
    ]
  },
  {
    id: "fx-17", tab: "final", topic: "§4.7 Optimization",
    question: "17. A rectangle has its base on the x-axis and upper corners on y = 12 − x². Find largest possible area.",
    answer: "32 (when x = 2, width 4 × height 8)",
    vis: { kind: "rect_parabola", xmin: -4, xmax: 4, ymin: -1, ymax: 14, label: "Rectangle inscribed under y = 12 − x²" },
    steps: [
      { title: "Write Area in terms of x", math: "Width = 2x, Height = y = 12 − x²\nA(x) = 2x(12 − x²) = 24x − 2x³   on [0, √12]", say: "By symmetry, if the right corner is at x, the total width is 2x and the height is 12 minus x squared. Multiply them to get A of x equals 24x minus 2x cubed." },
      { title: "Set A'(x) = 0 to find critical point", math: "A'(x) = 24 − 6x² = 0  ⇒  x² = 4  ⇒  x = 2  (since x > 0)", say: "Differentiate: A prime equals 24 minus 6x squared. Setting it to 0 gives x squared equals 4, so x equals 2." },
      { title: "Check A''(2) < 0 and compute max area", math: "A''(2) = −12(2) < 0 (max!)\nA(2) = 2(2)(12 − 4) = 4 · 8 = 32", say: "The second derivative is negative, confirming a maximum. Plug x equals 2 back into Area: width 4 times height 8 gives 32." }
    ]
  },
  {
    id: "fx-18", tab: "final", topic: "§4.9 Antiderivatives (IVP)",
    question: "18. Find f if f'(x) = 3√x + 2 and f(1) = 5.",
    answer: "f(x) = 2x^(3/2) + 2x + 1",
    vis: { kind: "curve", fn: (x: number) => x >= 0 ? 2*Math.pow(x, 1.5) + 2*x + 1 : NaN, xmin: 0, xmax: 4, ymin: 0, ymax: 22, tangentAt: 1, label: "f(x) = 2x^(3/2) + 2x + 1 passing through (1, 5)" },
    steps: [
      { title: "Rewrite √x as x^(1/2) and integrate", math: "f'(x) = 3x^(1/2) + 2\nf(x) = 3 · [ x^(3/2) / (3/2) ] + 2x + C = 2x^(3/2) + 2x + C", say: "Write 3 root x as 3 x to the one-half. Add 1 to the exponent to get three-halves and divide by three-halves, which simplifies cleanly to 2 x to the three-halves plus 2x plus C." },
      { title: "Use f(1) = 5 to find C", math: "f(1) = 2(1) + 2(1) + C = 5  ⇒  4 + C = 5  ⇒  C = 1", say: "Plug in x equals 1 and set it equal to 5. 2 plus 2 plus C equals 5 gives C equals 1." },
      { title: "Write complete function", math: "f(x) = 2x^(3/2) + 2x + 1", say: "Substitute C equals 1 back in: f of x equals 2 x to the three-halves plus 2x plus 1." }
    ]
  },
  {
    id: "fx-19", tab: "final", topic: "§4.8 Newton's Method",
    question: "19. Use one step of Newton's method on x³ − x − 1 = 0 with x₁ = 1.",
    answer: "x₂ = 3/2 = 1.5",
    vis: { kind: "curve", fn: (x: number) => x*x*x - x - 1, xmin: 0, xmax: 2.2, ymin: -2, ymax: 4, tangentAt: 1, label: "Tangent at x₁ = 1 hits x-axis at x₂ = 1.5" },
    steps: [
      { title: "Write f(x), f'(x) and Newton formula", math: "f(x) = x³ − x − 1,   f'(x) = 3x² − 1\nx₂ = x₁ − f(x₁) / f'(x₁)", say: "Let f of x be x cubed minus x minus 1, so f prime is 3x squared minus 1. Newton's step subtracts f over f prime from our current guess." },
      { title: "Evaluate at x₁ = 1", math: "f(1) = 1 − 1 − 1 = −1\nf'(1) = 3(1)² − 1 = 2", say: "At x 1 equals 1, f of 1 is negative 1, and f prime of 1 is 2." },
      { title: "Compute x₂", math: "x₂ = 1 − (−1) / 2 = 1 + 0.5 = 3/2 = 1.5", say: "Plug those into the formula: 1 minus negative 1 over 2 equals 1.5, or 3 halves." }
    ]
  },
  {
    id: "fx-20", tab: "final", topic: "§5.1 Riemann Sums",
    question: "20. Estimate the area under f(x) = x² + 1 on [0, 4] with R₄.",
    answer: "R₄ = 34",
    vis: { kind: "riemann", fn: (x: number) => x*x + 1, a: 0, b: 4, n: 4, mode: "R", xmin: -0.5, xmax: 4.5, ymin: 0, ymax: 19, label: "R₄ under f(x) = x² + 1 on [0, 4]" },
    steps: [
      { title: "Find Δx and right endpoints", math: "Δx = (4 − 0) / 4 = 1\nRight endpoints: x₁ = 1, x₂ = 2, x₃ = 3, x₄ = 4", say: "First find delta x: 4 minus 0 divided by 4 rectangles equals 1. With width 1 on 0 to 4, the right endpoints are 1, 2, 3, and 4." },
      { title: "Evaluate f(x) at each right endpoint", math: "f(1) = 2,  f(2) = 5,  f(3) = 10,  f(4) = 17", say: "Plug each right endpoint into x squared plus 1 to get rectangle heights 2, 5, 10, and 17." },
      { title: "Multiply by Δx and sum", math: "R₄ = 1 · (2 + 5 + 10 + 17) = 34", say: "Add the heights: 2 plus 5 plus 10 plus 17 equals 34, times delta x of 1 gives 34." }
    ]
  },
  {
    id: "fx-21", tab: "final", topic: "§5.3 FTC Part 1 + Chain",
    question: "21. Find d/dx ∫₁^(x³) √(1 + t²) dt.",
    answer: "3x² √(1 + x⁶)",
    vis: { kind: "ftc", fn: (t: number) => Math.sqrt(1 + t*t), a: 1, b: 3, xmin: 0, xmax: 3.5, ymin: 0, ymax: 4, label: "FTC1 with upper limit u(x) = x³" },
    steps: [
      { title: "Recall FTC Part 1 with Chain Rule", math: "d/dx ∫ₐ^(u(x)) f(t) dt = f(u(x)) · u'(x)", say: "By Part 1 of the Fundamental Theorem of Calculus combined with the Chain Rule, plug the upper limit u of x in for t, then multiply by u prime." },
      { title: "Identify f(t) and u(x)", math: "f(t) = √(1 + t²),   u(x) = x³  ⇒  u'(x) = 3x²", say: "Here the integrand is square root of 1 plus t squared, and the upper limit is x cubed, whose derivative is 3x squared." },
      { title: "Substitute t = x³ and multiply by 3x²", math: "= √(1 + (x³)²) · 3x² = 3x² √(1 + x⁶)", say: "Replace t with x cubed to get square root of 1 plus x to the sixth, and multiply by 3x squared." }
    ]
  },
  {
    id: "fx-22", tab: "final", topic: "§5.3 FTC Part 2",
    question: "22. Evaluate ∫₁² (3x² − 2/x²) dx.",
    answer: "6",
    vis: { kind: "area", fn: (x: number) => 3*x*x - 2/(x*x), a: 1, b: 2, xmin: 0.5, xmax: 2.5, ymin: 0, ymax: 13, label: "Area under 3x² − 2x⁻² on [1, 2]" },
    steps: [
      { title: "Rewrite with negative exponent", math: "∫₁² (3x² − 2x⁻²) dx", say: "Rewrite 2 over x squared as 2 x to the negative 2 so we can apply the power rule directly." },
      { title: "Find an antiderivative", math: "F(x) = x³ − 2 · (x⁻¹ / −1) = x³ + 2/x", say: "The antiderivative of 3x squared is x cubed. For negative 2 x to the minus 2, add 1 to get x to the minus 1 and divide by minus 1, turning the sign positive: plus 2 over x." },
      { title: "Evaluate F(2) − F(1)", math: "[ 2³ + 2/2 ] − [ 1³ + 2/1 ] = (8 + 1) − (1 + 2) = 9 − 3 = 6", say: "Evaluate at 2 to get 8 plus 1 equals 9, minus the value at 1 which is 1 plus 2 equals 3. 9 minus 3 gives 6." }
    ]
  },
  {
    id: "fx-23", tab: "final", topic: "§5.5 u-Substitution",
    question: "23. Find ∫ x (x² − 1)⁴ dx.",
    answer: "(1/10)(x² − 1)⁵ + C",
    vis: { kind: "area", fn: (x: number) => x * Math.pow(x*x - 1, 4), a: 0, b: 1.5, xmin: -0.5, xmax: 1.8, ymin: -1, ymax: 4, label: "Integrand x(x²−1)⁴ with u = x²−1" },
    steps: [
      { title: "Pick u = inside function", math: "Let u = x² − 1  ⇒  du = 2x dx  ⇒  x dx = (1/2) du", say: "Let u equal the inside expression x squared minus 1. Then d u is 2x d x, so x d x equals one-half d u." },
      { title: "Substitute and integrate in u", math: "∫ (1/2) u⁴ du = (1/2) · (u⁵ / 5) + C = u⁵ / 10 + C", say: "Substitute u and one-half d u into the integral. Integrating u to the fourth gives u to the fifth over 5, times one-half gives u to the fifth over 10." },
      { title: "Back-substitute u = x² − 1", math: "= (1/10)(x² − 1)⁵ + C", say: "Replace u with x squared minus 1 and don't forget plus C." }
    ]
  },
  {
    id: "fx-24", tab: "final", topic: "§5.5 Definite u-Sub",
    question: "24. Evaluate ∫₀^(π/2) sin(x) cos²(x) dx.",
    answer: "1/3",
    vis: { kind: "area", fn: (x: number) => Math.sin(x) * Math.pow(Math.cos(x), 2), a: 0, b: Math.PI/2, xmin: -0.2, xmax: 1.8, ymin: 0, ymax: 0.6, label: "Area under sin(x)cos²(x) on [0, π/2]" },
    steps: [
      { title: "Choose u = cos(x) and change limits!", math: "u = cos(x)  ⇒  du = −sin(x) dx\nx = 0 → u = cos(0) = 1\nx = π/2 → u = cos(π/2) = 0", say: "Let u equal cosine x because its derivative negative sine x is sitting right next to it. Change the limits too: x equals 0 becomes u equals 1, and pi over 2 becomes 0." },
      { title: "Rewrite integral in u (flip bounds to remove minus)", math: "∫₁⁰ (−u²) du = ∫₀¹ u² du", say: "The minus sign flips the limits from 1-to-0 into 0-to-1, leaving the super clean integral of u squared from 0 to 1." },
      { title: "Evaluate", math: "= [ u³ / 3 ]₀¹ = 1/3 − 0 = 1/3", say: "Integrate u squared to get u cubed over 3 from 0 to 1, giving one third." }
    ]
  },
  {
    id: "fx-25", tab: "final", topic: "§5.4 Displacement vs Distance",
    question: "25. A particle has v(t) = t − 2 on [0, 4]. Find its displacement and total distance.",
    answer: "Displacement = 0; Total distance = 4",
    vis: { kind: "motion", fn: (t: number) => t - 2, a: 0, b: 4, xmin: -0.3, xmax: 4.5, ymin: -2.5, ymax: 2.5, label: "v(t) = t − 2: negative on [0,2], positive on [2,4]" },
    steps: [
      { title: "Displacement = signed integral", math: "∫₀⁴ (t − 2) dt = [ t²/2 − 2t ]₀⁴ = (8 − 8) − 0 = 0", say: "Displacement is simply the definite integral of velocity from 0 to 4. The negative area on 0 to 2 cancels the positive area on 2 to 4, giving 0." },
      { title: "Total distance = integral of |v(t)|", math: "v(t) = 0 at t = 2.\nv(t) ≤ 0 on [0, 2];  v(t) ≥ 0 on [2, 4].", say: "For total distance, we split at the zero-crossing t equals 2 so negative velocity counts positively." },
      { title: "Add both triangle areas", math: "Distance = ∫₀² (2 − t) dt + ∫₂⁴ (t − 2) dt = 2 + 2 = 4", say: "Each half forms a triangle of base 2 and height 2, with area 2. Add 2 plus 2 for a total distance of 4." }
    ]
  }
];

export const STUDIO_AUDIO_META: Record<string, AudioMeta> = {"fx-1":{"e":"g","s":[0.0431,0.3781,0.6584]},"fx-2":{"e":"g","s":[0.0465,0.4419,0.7406]},"fx-3":{"e":"g","s":[0.0528,0.3049,0.7337]},"fx-4":{"e":"g","s":[0.0579,0.3786,0.6949]},"fx-5":{"e":"g","s":[0.0502,0.3996,0.6351]},"fx-6":{"e":"g","s":[0.0526,0.3543,0.7166]},"fx-7":{"e":"g","s":[0.0705,0.3713,0.6856]},"fx-8":{"e":"g","s":[0.0679,0.5222,0.7441]},"fx-9":{"e":"g","s":[0.0512,0.4567,0.7776]},"fx-10":{"e":"g","s":[0.0552,0.4601,0.7812]},"fx-11":{"e":"g","s":[0.0577,0.3996,0.6303]},"fx-12":{"e":"g","s":[0.0628,0.4279,0.7605]},"fx-13":{"e":"g","s":[0.0481,0.4332,0.8342]},"fx-14":{"e":"g","s":[0.0404,0.4177,0.6632]},"fx-15":{"e":"s","s":[0.059,0.4607,0.8428]},"fx-16":{"e":"g","s":[0.0495,0.4121,0.7473]},"fx-17":{"e":"s","s":[0.05,0.4037,0.6889]},"fx-18":{"e":"s","s":[0.0559,0.5155,0.7578]},"fx-19":{"e":"s","s":[0.0678,0.5251,0.7513]},"fx-20":{"e":"s","s":[0.0612,0.4354,0.7438]},"fx-21":{"e":"s","s":[0.0534,0.4209,0.7194]},"fx-22":{"e":"s","s":[0.054,0.316,0.726]},"fx-23":{"e":"s","s":[0.0604,0.3669,0.7919]},"fx-24":{"e":"s","s":[0.0531,0.4744,0.8228]},"fx-25":{"e":"s","s":[0.0547,0.4291,0.7247]},"p51-1":{"e":"s","s":[0.0669,0.3692,0.7064]},"p51-2":{"e":"g","s":[0.0593,0.4149,0.6598]},"p51-3":{"e":"s","s":[0.0706,0.4724,0.7117]},"p51-4":{"e":"s","s":[0.0623,0.3713,0.6883]},"p51-5":{"e":"s","s":[0.0505,0.2989,0.6066]},"p52-1":{"e":"s","s":[0.0597,0.4156,0.7351]},"p52-2":{"e":"s","s":[0.0604,0.4226,0.7244]},"p52-3":{"e":"s","s":[0.053,0.4355,0.8387]},"p52-4":{"e":"s","s":[0.0582,0.3114,0.7114]},"p52-5":{"e":"s","s":[0.0588,0.3427,0.5703]},"p52-6":{"e":"s","s":[0.0531,0.3418,0.6952]},"p53-1":{"e":"s","s":[0.0708,0.5754]},"p53-2":{"e":"s","s":[0.0774,0.5825]},"p53-3":{"e":"s","s":[0.0807,0.5333]},"p53-4":{"e":"s","s":[0.0513,0.3772,0.7522]},"p53-5":{"e":"s","s":[0.0839,0.4124]},"p53-6":{"e":"s","s":[0.1133,0.4877]},"p53-7":{"e":"s","s":[0.081,0.3979]},"p53-8":{"e":"s","s":[0.0665,0.5405]},"p54-1":{"e":"s","s":[0.0714,0.7267]},"p54-2":{"e":"s","s":[0.0567,0.5862]},"p54-3":{"e":"s","s":[0.0618,0.5968]},"p54-4":{"e":"s","s":[0.0774,0.5657]},"p54-5":{"e":"s","s":[0.044,0.4455,0.7036]},"p54-6":{"e":"s","s":[0.0744,0.5534]},"p55-1":{"e":"s","s":[0.0667,0.4551]},"p55-2":{"e":"s","s":[0.0602,0.466]},"p55-3":{"e":"s","s":[0.0799,0.6215]},"p55-4":{"e":"s","s":[0.0759,0.5479]},"p55-5":{"e":"s","s":[0.063,0.5452]},"p55-6":{"e":"s","s":[0.0648,0.5042]},"p55-7":{"e":"s","s":[0.0723,0.5346]},"p55-8":{"e":"s","s":[0.0714,0.6118]},"p55-9":{"e":"s","s":[0.0495,0.5828]},"q5p-1":{"e":"s","s":[0.0353,0.4431,0.6529]},"q5p-2":{"e":"s","s":[0.0434,0.4651]},"q5p-3":{"e":"s","s":[0.0564,0.558]},"q5p-4":{"e":"s","s":[0.0463,0.4807]},"q5p-5":{"e":"s","s":[0.0641,0.5516]},"q5p-6":{"e":"s","s":[0.0309,0.3551,0.681]},"q5p-7":{"e":"s","s":[0.0397,0.426,0.7815]},"q6-1":{"e":"s","s":[0.0401,0.4053,0.6437]},"q6-2":{"e":"s","s":[0.0385,0.4124,0.6731]},"q6-3a":{"e":"s","s":[0.056,0.5664]},"q6-3b":{"e":"s","s":[0.0709,0.6119]},"q6-3c":{"e":"s","s":[0.0586,0.5772]},"q6-4":{"e":"s","s":[0.037,0.3696,0.7536]},"mt3-1a":{"e":"s","s":[0.0524,0.5167]},"mt3-1b":{"e":"s","s":[0.0767,0.7073]},"mt3-1c":{"e":"s","s":[0.0647,0.5971]},"mt3-1d":{"e":"s","s":[0.0528,0.506]},"mt3-2a":{"e":"s","s":[0.0606,0.5675]},"mt3-2b":{"e":"s","s":[0.0673,0.4281]},"mt3-2c":{"e":"s","s":[0.0751,0.4949]},"mt3-3":{"e":"s","s":[0.0551,0.5696]},"mt3-4":{"e":"s","s":[0.0732,0.5505]},"mt3-5":{"e":"s","s":[0.0677,0.5935]},"mt3-6a":{"e":"s","s":[0.0803,0.4635]},"mt3-6b":{"e":"s","s":[0.0837,0.5057]},"mt3-6c":{"e":"s","s":[0.0653,0.5193]},"mt3-7":{"e":"s","s":[0.0677,0.6323]},"mt3-ec":{"e":"s","s":[0.0894,0.6098]},"m3-1":{"e":"s","s":[0.0826,0.4904]},"m3-2":{"e":"s","s":[0.106,0.583]},"m3-3":{"e":"s","s":[0.0877,0.4825]},"m3-4":{"e":"s","s":[0.0677,0.5372]},"m3-5":{"e":"s","s":[0.0804,0.5979]},"m3-6":{"e":"s","s":[0.1493,0.6269]},"m3-7":{"e":"s","s":[0.1141,0.616]},"m3-8":{"e":"s","s":[0.1266,0.5949]},"m3-9":{"e":"s","s":[0.0984,0.623]},"m3-10":{"e":"s","s":[0.1123,0.7138]},"m3-11":{"e":"s","s":[0.0925,0.6448]},"m3-12":{"e":"s","s":[0.122,0.6339]},"m3-13":{"e":"s","s":[0.1354,0.5808]},"m3-14":{"e":"s","s":[0.0939,0.4727]}};
