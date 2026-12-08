# Nikhil Sangale — Portfolio

Personal portfolio built with React 19, Vite 7, Tailwind CSS v4 and Framer Motion. The design lives in the "Portfolio Redesign" canvas artifact; the code follows it.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at http://localhost:5173/Portfolio/ |
| `npm test` | Unit tests (Vitest) |
| `npm run lint` | ESLint |
| `npm run build` | Production build into `dist/` |

PostHog reads `VITE_POSTHOG_KEY` and `VITE_POSTHOG_HOST` from the environment. It loads after the page is idle (`src/lib/analytics.js`), so it never delays first paint; without a key nothing loads.

## Page structure

```
HelloIntro (hello / नमस्ते, skipped for reduced motion)
└─ Nav (liquid-glass bar, theme toggle; on phones a Menu button opens a panel with the links and Contact)
   Water (fixed layer that fills as you scroll, waves slosh with scroll speed)
   main
   ├─ Hero       follow-the-cursor name over a drifting wall of project screens
   ├─ Work       project tiles + latest notes
   ├─ Cases      CareCaller, Bookmarked, Reclaim case studies
   ├─ Interlude  photo trail behind the cursor (static strip on touch)
   ├─ Book       side projects as a book; each scroll turns a page (list on mobile)
   ├─ About      photo, stats, skills
   └─ Contact    form (web3forms), email, socials
```

## Where things live

- `src/data.js`: all copy, links, images, projects and skills. Edit content here.
- `src/lib/effects.js`: pure helpers behind the effects (tilt, trail, page flip, water depth, email check), tested in `effects.test.js`.
- `src/lib/theme.js`: light/dark theme, stored in `localStorage` under `theme`. `index.html` applies it before first paint.
- `src/lib/scroll.js`: smooth scroll through Lenis.
- `src/lib/analytics.js`: `track(event, props)`, queues clicks until PostHog has loaded.
- `src/index.css`: theme tokens (`:root` light, `[data-theme="dark"]`), fonts and keyframes.

## Motion and accessibility

- Reduced motion turns off the intro, Lenis, the follow text and the photo trail.
- Touch devices get static versions of the cursor effects.
- The SVG lens refraction on the nav only runs in Chromium; other browsers get a plain blur.
