# Plan: Open cybersecurity / AI blog suite (HackerDNA-style, more visual)

## Context
The user wants a complete open blog site covering cybersecurity news, AI news, bug-bounty writeups, study materials, and teaching/courses. The look should follow hackerdna.com/blog: dark hacker aesthetic, neon green accents, monospace touches, and code/terminal blocks, with more visuals added on top. The project is a fresh React 19 + Vite + Tailwind v4 scaffold (`src/App.tsx`, `src/index.css`).

## Approach
1. Invoke the `aesthetic-stance` and `react-router` skills, then call `create_make_theme` with the brief.
2. Install `react-router` and `lucide-react`.
3. Tokens and fonts go in `src/index.css`, using Tailwind v4 `@theme`: near-black bg `#07090a`, surface panels, neon green `#39ff88`, cyan and amber secondary accents. Fonts are JetBrains Mono (labels/code) and Space Grotesk (display/body), loaded via a Google `@import` at the top. Also add grid/scanline background utilities with no universal reset.
4. Data: `src/data/posts.ts` holds about 12 typed posts across categories (News, AI, Writeups, Study, Teach), each with a slug, tags, difficulty, severity/CVSS (for writeups), read time, an Unsplash cover and body blocks (paragraph, heading, code, callout, image). `src/data/courses.ts` holds study tracks and modules.
5. Routes in `src/App.tsx` (BrowserRouter):
   - `/` Home: terminal-typed hero, a live "threat ticker" marquee, featured post, category grid, latest posts, and a learning-paths strip.
   - `/blog` and `/blog/:category`: filterable, searchable card grid with tag chips.
   - `/post/:slug`: article with a sticky TOC, styled code blocks with a copy button, callouts, severity badges, a reading-progress bar, and related posts.
   - `/writeups`: bug-hunt board showing severity/CVSS, bounty, target type, and a timeline.
   - `/learn`: study tracks with progress rings, module accordions, and a cheat-sheet cards section.
   - `/teach`: instructor-led sessions/courses and a "write for us" open-contribution CTA.
   - `/about` plus a 404 page.
6. Components go in `src/components/`: Navbar (with ⌘K search overlay), Footer (newsletter), PostCard, CategoryBadge, SeverityBadge, CodeBlock, TerminalHero, Ticker, ProgressRing, Section header.
7. Visual extras: glowing borders on hover, ASCII/terminal motifs, Unsplash imagery with a green duotone overlay, and small SVG charts for stats.

## Files
`src/App.tsx`, `src/index.css`, `src/data/*.ts`, `src/components/*.tsx`, `src/pages/*.tsx`.

## Verification
Check the preview once: every route loads, the post page renders, filtering and search work, and the layout is responsive at mobile width.
