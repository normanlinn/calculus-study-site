# Contributing

Thanks for helping. Fixes to a single typo are as welcome as new sections.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # before opening a pull request
npm run build      # must finish without errors
```

## Ways to help

- **Found a wrong answer or a typo?** Open an issue with the page link and the problem number, or fix it directly in `content/sections.ts`.
- **A video doesn't match its problem?** Each practice problem's video lives in `content/youtube.ts`, keyed by the problem's `id`. Mark `match` as `"Exact"` only when the video works that same problem.
- **New practice problems.** Add them to the section's `practice` block in `content/sections.ts`. Give each one a unique `id`, a `question`, and at least a "Show the answer" reveal. A `debug` walkthrough (one line of math plus why it's true) makes it work with the step-through debugger.
- **New problem generators.** Add a function to `lib/mathgen.ts` and register it under its section. Each generator returns a problem, its answer and a short solution.
- **New sections or courses.** Add a `Section` to `content/sections.ts`, a short label in `content/nav.ts`, and put it in a nav group and on the home page (`app/page.tsx`).

## Writing style

- Plain words and short sentences. Say what to do, then why.
- Math goes in TeX: `\( \)` inline, `\[ \]` on its own line. It's rendered at build time, so check the page after editing.
- Show every algebra step in solutions. Students learn from the steps, not the final answer.
- Keep it course-neutral: no dates, instructor names or school-specific details. Visitors add their own exam dates.

## Pull requests

- One topic per pull request, with a sentence on what changed and why.
- Run `npm run typecheck` and `npm run build` first.
- For visual changes, include a screenshot in both light and dark mode.

By contributing, you agree that your work is released under the [MIT License](LICENSE).
