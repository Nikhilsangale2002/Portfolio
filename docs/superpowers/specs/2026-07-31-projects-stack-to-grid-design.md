# Projects Stack-to-Grid Scroll Animation — Design

## Goal
Redesign the Projects section so the 5 project cards start gathered/fanned together at one point, then unpack into a 2-column grid as the user scrolls, inspired by https://vayudesigns.framer.website/ (stacked card fan → grid of case-study cards).

## Approach
Scroll-pinned transition using `useScroll` + `useTransform` (Framer Motion), desktop only (`md` and up). Mobile renders a plain static grid with no scroll-jacking.

### Structure (desktop, `md+`)
- Outer wrapper: tall (`~200vh`), reserves the scroll distance the animation scrubs across.
- Inner viewport: `sticky top-0 h-screen`, holds the actual grid.
- Grid: normal CSS grid, 2 columns, 5 cards — 2 full rows of 2, the 5th card (Portfolio) alone in row 3, still centered. This is each card's real, final DOM position — no absolute-positioning hacks for layout.
- Per-card motion: each card gets a `style={{ x, y, rotate, scale }}` driven by `useTransform(scrollYProgress, [0, 1], [gathered, 0])`, where `gathered` is a per-card delta computed at mount (see below). At `scrollYProgress = 0` all cards sit stacked/fanned at a common center point; at `scrollYProgress = 1` every transform resolves to `0/0/0deg/1` — i.e., the card is exactly where the grid already placed it.

### Computing the "gathered" offset
- On mount (and on resize, debounced) measure each card's `getBoundingClientRect()` relative to the grid container.
- Gather point = center of the sticky viewport.
- Each card's gathered delta = `gatherPoint - card's natural center`, so animating that delta to `0` moves the card from the gather point to its real grid cell.
- Add a small per-index rotation (e.g. alternating ±4–8°) and slight scale-down (e.g. 0.9) at `scrollYProgress = 0` for the fanned-stack look; both resolve to `rotate: 0, scale: 1` by progress 1.
- Recompute on window resize (debounced ~150ms) so breakpoint/layout changes don't leave stale offsets.

### Card content
Dark rounded panel per card: icon or logo (existing `iconMap` / `kavachaiLogo`), title, subtitle, up to 2 tag pills. No screenshot mockups (we don't have those assets). Existing cursor-follow "View Project" pill (added earlier this session) stays as the hover affordance.

### Click behavior
Unchanged: clicking a card opens the existing detail modal (overview, highlights, tags, GitHub link). No changes to modal code.

### Mobile (`< md`)
No pin, no scroll-scrub. Cards render in a plain single-column stack in natural document flow, fully visible, no transform applied. Avoids scroll-jacking jank on small screens.

### Accessibility
`prefers-reduced-motion: reduce` → skip straight to the resolved grid state (all transforms `0`), no animation regardless of scroll position.

## Out of scope
- Redesigning the detail modal.
- Adding real screenshot/mockup imagery per project.
- Applying this pattern to any other section.
- Changing the 5 projects' data/content.

## Testing
No live browser available in this environment. Verification: run `npm run dev`, use a headless Playwright script (already set up ad hoc in the scratchpad dir this session) to load the local dev server, scroll the Projects wrapper to several progress points (0%, 25%, 50%, 75%, 100%), and screenshot each to confirm the stack visually unpacks into the correct grid positions before calling the work done. Also verify: mobile viewport shows the static stacked layout with no transform artifacts, and the build (`vite build`) succeeds.
