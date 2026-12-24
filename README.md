# Nikhil Sangale — Portfolio

Personal portfolio built with React 19, Vite 7, Tailwind CSS v4 and Framer Motion. The design lives in the "Portfolio Redesign" canvas artifact; the code follows it.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at http://localhost:5173/Portfolio/ |
| `npm test` | Unit tests (Vitest, `vmThreads` pool: the default pool crashes on this Windows setup) |
| `npm run lint` | ESLint |
| `npm run build` | Production build into `dist/` |

PostHog reads `VITE_POSTHOG_KEY` and `VITE_POSTHOG_HOST` from the environment. It loads after the page is idle (`src/lib/analytics.js`), so it never delays first paint; without a key nothing loads.

## Page structure

Five pages on hash routes (`#/work`, `#/projects`, `#/about`, `#/contact`; anything else is Home). GitHub Pages can't serve deep links, so the hash is the route. Each page starts at the top.

```
HelloIntro (hello / नमस्ते, skipped for reduced motion)
└─ Nav (liquid-glass bar, current page highlighted, theme toggle; on phones a Menu button opens a panel)
   main (one page at a time, src/App.jsx)
   ├─ Home      Hero (tilted wall of app screens leaning toward the cursor,
   │            follow-the-cursor name) + Reel (16:9 showreel, muted autoplay in view)
   │            + Interlude (photo trail, static strip on touch) + Footer
   ├─ Work      WorkScroll (pinned 3D phone: one chapter per project, then a zoom) + Cases + Footer
   ├─ Projects  Book (side projects as a book; each scroll turns a page, list on mobile) + Footer
   ├─ About     photo, stats, skills + Footer
   └─ Contact   form (web3forms), email, socials, Footer
```

## Where things live

- `src/data.js`: all copy, links, images, projects and skills. Edit content here.
- `src/lib/effects.js`: pure helpers behind the effects (tilt, trail, page flip, `phonePose` for the Work scroll, email check), tested in `effects.test.js`.
- `src/lib/route.js`: `pageFromHash`, the hash router (tested in `route.test.js`).
- `src/lib/reel.js`: `playInView`, plays the showreel only while it is on screen (tested in `reel.test.js`).
- `src/lib/theme.js`: dark by default, light on request, stored in `localStorage` under `theme`. `index.html` starts dark and applies a saved light choice before first paint.
- `src/lib/scroll.js`: smooth scroll through Lenis.
- `src/lib/analytics.js`: `track(event, props)`, queues clicks until PostHog has loaded.
- `src/index.css`: theme tokens (`:root` light, `[data-theme="dark"]`), fonts and keyframes.

## Motion and accessibility

- Reduced motion turns off the showreel's autoplay, the intro, Lenis, the follow text, the photo trail and the hero wall's drift and tilt; the Work page becomes a plain list.
- The hero wall shows at every width (scaled down on phones). The Work scroll only shows from the `lg` breakpoint up; below it Work is a stacked list.
- Touch: the Interlude photo trail follows a dragging finger (smaller screenshots); reduced motion gets a static strip.
- The SVG lens refraction on the nav only runs in Chromium; other browsers get a plain blur.

## Security

- Content-Security-Policy is added to the built `index.html` by a small plugin in `vite.config.js` (not in dev, which needs Vite's inline scripts). The one inline script (theme) is allowed by its hash. Allowed hosts: Web3Forms (contact) and PostHog (analytics). Change them there if you add a service.
- Fonts are self-hosted through `@fontsource*` packages imported in `src/main.jsx`; nothing loads from Google.
- The contact form allows one message every 30 seconds (`canSend` in `src/lib/effects.js`). The Web3Forms key is public by design; for real spam protection also turn on the domain lock or captcha in the Web3Forms dashboard.
