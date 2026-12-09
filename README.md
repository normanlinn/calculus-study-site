# Calculus Field Guide

A free, open-source study app for Calculus I: limits, derivatives and integrals. Every section has a short lesson, interactive graphs, embedded videos and practice problems you can step through one line at a time.

**Live site:** https://normanlinn.github.io/calculus-study-site/

## What's inside

- **Lessons for Ch. 2–5** (limits through substitution), following the section numbers of Stewart, *Calculus: Early Transcendentals*, 9th ed. The explanations stand on their own, so any Calc I textbook works.
- **Practice problems with worked solutions**: hints, a step-by-step walkthrough and a "debugger" that reveals one line at a time.
- **Embedded videos** with play/pause, ±10 s and playback speed, right on the page. They load only when you press play (via youtube-nocookie.com).
- **Interactive labs**: secant to tangent, the chain rule, related rates, Riemann sums and more.
- **Problem generator and answer checker**: endless fresh problems for each section, with instant feedback.
- **Exam prep**: study plans, timed mock exams, practice exams with a live score bar, a quick quiz, flashcards and a cheat sheet.
- **Your own schedule**: add your exam dates for countdowns, and type your syllabus's weights into the grade calculator.
- **Progress tracking**: "I can do this" ticks, exam dates and grades are saved in your browser. Optional sign-in syncs them across devices.
- Light and dark themes, keyboard-friendly, and animations that respect your system's *reduce motion* setting.

## Run it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

```bash
npm run typecheck   # TypeScript
npm run build       # static export into out/
```

## Project layout

| Path | What it holds |
| --- | --- |
| `content/sections.ts` | Every page: lesson text, problems and solutions (HTML with TeX inside `\( \)` and `\[ \]`, rendered at build time) |
| `content/youtube.ts` | The video matched to each practice problem |
| `content/nav.ts` | Navigation groups and short labels |
| `lib/mathgen.ts` | Problem generators for the Generate page and mock exams |
| `lib/labs.ts` | The interactive canvas graphs |
| `components/` | Navigation, problem cards, video player, quiz, flashcards, animations |
| `app/` | The home page and one route per section |

## Contributing

Corrections, new problems, new sections and translations are all welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Deploying your own copy

The site is a static export, so any static host works. For GitHub Pages:

```bash
npm run deploy
```

This builds into `out/` and pushes it to the `gh-pages` branch. Set `PAGES_BASE_PATH` in `scripts/deploy.sh` to your repository name.

Before deploying, you can add a line to the top of `content/updates.json`. Anyone who has the site open then sees an "updated" banner with that line and a Refresh button.

### Optional: accounts

Email and Google sign-in sync progress across devices through Firebase. Setup: [docs/ACCOUNTS-SETUP.md](docs/ACCOUNTS-SETUP.md). If you deploy your own copy, put your own project's config in `lib/firebase-config.ts`, or set it to `null` to hide sign-in.

## Built with

Next.js 15 (App Router, static export), React 19, TypeScript, Motion, KaTeX and Lenis.

## License

[MIT](LICENSE). Videos are embedded from YouTube and belong to their creators.
