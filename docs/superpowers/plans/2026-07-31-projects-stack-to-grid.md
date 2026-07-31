# Projects Stack-to-Grid Scroll Animation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the Projects section so its 5 project cards start gathered/fanned at one point and unpack into a 2-column grid as the user scrolls, on desktop only.

**Architecture:** A new `ProjectStackGrid` component renders the 5 cards in a real CSS grid (their final positions). On desktop with motion allowed, it's wrapped in a scroll-pinned container (`h-[220vh]` wrapper + `sticky` inner viewport) and each card gets a Framer Motion transform driven by `scrollYProgress`, animating from a measured "gathered" offset down to `0` (i.e., its natural grid position). Mobile and `prefers-reduced-motion` skip the pin/transform entirely and just show the plain grid.

**Tech Stack:** React 19, Framer Motion 12 (`useScroll`, `useTransform`), Tailwind CSS 4. No test framework exists in this repo (`package.json` has no test runner) — verification is `vite build` + `eslint` per task, plus a final Playwright-driven visual check (installed ad hoc, not added to the project's dependencies), matching how the existing PostHog integration spec was verified.

## Global Constraints
- Desktop breakpoint for the pinned effect: `min-width: 768px` (Tailwind's `md`), matching the rest of the codebase's breakpoint usage.
- Respect `prefers-reduced-motion: reduce` — skip the pin/transform, show resolved grid state.
- No screenshot/mockup imagery — cards show icon/logo, title, subtitle, and up to 2 tags (per approved spec).
- Keep the existing detail modal, cursor-follow "View Project" pill, and `projectsData` array in `src/components/Projects.jsx` unchanged.
- Grid: 2 columns on desktop, 1 on mobile; 5th card (Portfolio) alone in the last row, centered.

---

### Task 1: `useGatherOffsets` hook

**Files:**
- Create: `src/hooks/useGatherOffsets.js`

**Interfaces:**
- Produces: `useGatherOffsets(containerRef, cardRefs, count)` → `Array<{ dx: number, dy: number }>` (length `count`). `containerRef` is a `ref` to the grid container element. `cardRefs` is a `ref` whose `.current` is an array of card DOM elements (or `null` entries before mount). `dx`/`dy` are the pixel offsets to add to a card so it sits centered on the container's center point.

- [ ] **Step 1: Write the hook**

```js
import { useLayoutEffect, useState } from "react"

// Measures each card's distance from the grid container's center, so a
// card can be animated from "gathered at center" (offset applied) to
// "its real grid position" (offset removed) as scroll progresses.
export const useGatherOffsets = (containerRef, cardRefs, count) => {
  const [offsets, setOffsets] = useState(() =>
    Array.from({ length: count }, () => ({ dx: 0, dy: 0 }))
  )

  useLayoutEffect(() => {
    const compute = () => {
      const container = containerRef.current
      if (!container) return

      const containerRect = container.getBoundingClientRect()
      const centerX = containerRect.left + containerRect.width / 2
      const centerY = containerRect.top + containerRect.height / 2

      const next = cardRefs.current.map((el) => {
        if (!el) return { dx: 0, dy: 0 }
        const r = el.getBoundingClientRect()
        return {
          dx: centerX - (r.left + r.width / 2),
          dy: centerY - (r.top + r.height / 2),
        }
      })
      setOffsets(next)
    }

    compute()

    let timeoutId
    const onResize = () => {
      clearTimeout(timeoutId)
      timeoutId = setTimeout(compute, 150)
    }
    window.addEventListener("resize", onResize)
    return () => {
      window.removeEventListener("resize", onResize)
      clearTimeout(timeoutId)
    }
  }, [containerRef, cardRefs, count])

  return offsets
}
```

- [ ] **Step 2: Verify it builds cleanly**

Run: `npx eslint src/hooks/useGatherOffsets.js`
Expected: no errors.

Run: `npx vite build`
Expected: build succeeds (the hook is unused so far, but must be syntactically valid and import-clean).

- [ ] **Step 3: Commit**

```bash
git add src/hooks/useGatherOffsets.js
git commit -m "Add useGatherOffsets hook for card stack-to-grid measurement"
```

---

### Task 2: `usePinnedGridEnabled` hook

**Files:**
- Create: `src/hooks/usePinnedGridEnabled.js`

**Interfaces:**
- Produces: `usePinnedGridEnabled()` → `boolean`. `true` only when viewport is `>= 768px` wide AND the user has not requested reduced motion. Updates live if either media query changes.

- [ ] **Step 1: Write the hook**

```js
import { useEffect, useState } from "react"

// True only when the scroll-pinned stack->grid animation should run:
// desktop viewport and no reduced-motion preference.
export const usePinnedGridEnabled = () => {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 768px)")
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")

    const update = () => setEnabled(desktopQuery.matches && !motionQuery.matches)
    update()

    desktopQuery.addEventListener("change", update)
    motionQuery.addEventListener("change", update)
    return () => {
      desktopQuery.removeEventListener("change", update)
      motionQuery.removeEventListener("change", update)
    }
  }, [])

  return enabled
}
```

- [ ] **Step 2: Verify it builds cleanly**

Run: `npx eslint src/hooks/usePinnedGridEnabled.js`
Expected: no errors.

Run: `npx vite build`
Expected: build succeeds.

- [ ] **Step 3: Commit**

```bash
git add src/hooks/usePinnedGridEnabled.js
git commit -m "Add usePinnedGridEnabled hook for desktop/reduced-motion gating"
```

---

### Task 3: `ProjectCard` presentational component

**Files:**
- Create: `src/components/ProjectCard.jsx`

**Interfaces:**
- Consumes: nothing from earlier tasks.
- Produces: `ProjectCard` (default export, `forwardRef`). Props: `project: { title: string, subtitle: string, tags: string[], Icon: React.ComponentType | undefined, logo: string | undefined }`, `style` (object, passed straight to `motion.button style`), `className` (string, optional, appended to the root), `onMouseEnter`, `onMouseLeave`, `onClick`. Forwards `ref` to the root `motion.button` DOM node (needed later for rect measurement).

- [ ] **Step 1: Write the component**

```jsx
import { forwardRef } from "react"
import { motion } from "framer-motion"

const ProjectCard = forwardRef(function ProjectCard(
  { project, style, className = "", onMouseEnter, onMouseLeave, onClick },
  ref
) {
  const { title, subtitle, tags, Icon, logo } = project

  return (
    <motion.button
      ref={ref}
      type="button"
      style={style}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      className={`group text-left rounded-2xl bg-[#0c0c0c] border border-white/10 p-6 md:p-7 flex flex-col gap-4 hover:border-white/25 transition-colors duration-300 ${className}`}
    >
      <div className="w-14 h-14 rounded-xl bg-primary/15 flex items-center justify-center shrink-0 overflow-hidden">
        {logo
          ? <img src={logo} alt={`${title} logo`} className="w-8 h-8 object-contain" />
          : Icon && <Icon className="w-7 h-7 text-primary" />}
      </div>

      <div>
        <h3 className="font-display font-bold text-xl text-white">{title}</h3>
        <p className="text-white/60 text-sm mt-1">{subtitle}</p>
      </div>

      <div className="flex flex-wrap gap-2 mt-auto">
        {tags.slice(0, 2).map((tag) => (
          <span key={tag} className="text-xs px-3 py-1 rounded-full bg-white/10 text-white/70">
            {tag}
          </span>
        ))}
      </div>
    </motion.button>
  )
})

export default ProjectCard
```

- [ ] **Step 2: Verify it builds cleanly**

Run: `npx eslint src/components/ProjectCard.jsx`
Expected: no errors.

Run: `npx vite build`
Expected: build succeeds.

- [ ] **Step 3: Commit**

```bash
git add src/components/ProjectCard.jsx
git commit -m "Add ProjectCard presentational component"
```

---

### Task 4: `ProjectStackCard` motion wrapper

**Files:**
- Create: `src/components/ProjectStackCard.jsx`

**Interfaces:**
- Consumes: `ProjectCard` default export from Task 3 (props: `project`, `style`, `className`, `onMouseEnter`, `onMouseLeave`, `onClick`, forwards `ref`).
- Produces: `ProjectStackCard` (default export, `forwardRef`). Props: `project` (same shape as `ProjectCard`'s), `index: number`, `isLast: boolean`, `offset: { dx: number, dy: number }` (from `useGatherOffsets`), `scrollYProgress` (a Framer Motion `MotionValue<number>` from `useScroll`), `pinnedEnabled: boolean`, `onMouseEnter`, `onMouseLeave`, `onClick`. Forwards `ref` through to `ProjectCard`'s root DOM node.

- [ ] **Step 1: Write the component**

```jsx
import { forwardRef } from "react"
import { useTransform } from "framer-motion"
import ProjectCard from "./ProjectCard"

const ProjectStackCard = forwardRef(function ProjectStackCard(
  { project, index, isLast, offset, scrollYProgress, pinnedEnabled, onMouseEnter, onMouseLeave, onClick },
  ref
) {
  const rotateSign = index % 2 === 0 ? 1 : -1

  const x = useTransform(scrollYProgress, [0, 1], pinnedEnabled ? [offset.dx, 0] : [0, 0])
  const y = useTransform(scrollYProgress, [0, 1], pinnedEnabled ? [offset.dy, 0] : [0, 0])
  const rotate = useTransform(scrollYProgress, [0, 1], pinnedEnabled ? [rotateSign * 6, 0] : [0, 0])
  const scale = useTransform(scrollYProgress, [0, 1], pinnedEnabled ? [0.9, 1] : [1, 1])

  return (
    <ProjectCard
      ref={ref}
      project={project}
      style={{ x, y, rotate, scale }}
      className={isLast ? "md:col-span-2 md:justify-self-center md:w-[calc(50%-0.75rem)]" : ""}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
    />
  )
})

export default ProjectStackCard
```

- [ ] **Step 2: Verify it builds cleanly**

Run: `npx eslint src/components/ProjectStackCard.jsx`
Expected: no errors (react-hooks rules confirm `useTransform` is called unconditionally, satisfying rules-of-hooks).

Run: `npx vite build`
Expected: build succeeds.

- [ ] **Step 3: Commit**

```bash
git add src/components/ProjectStackCard.jsx
git commit -m "Add ProjectStackCard motion wrapper"
```

---

### Task 5: `ProjectStackGrid` orchestrator

**Files:**
- Create: `src/components/ProjectStackGrid.jsx`

**Interfaces:**
- Consumes: `useGatherOffsets` (Task 1), `usePinnedGridEnabled` (Task 2), `ProjectStackCard` (Task 4).
- Produces: `ProjectStackGrid` (default export). Props: `projects: Array<{ title, subtitle, tags, Icon, logo }>`, `onCardHover: (index: number | null) => void`, `onCardClick: (project) => void`.

- [ ] **Step 1: Write the component**

```jsx
import { useRef } from "react"
import { useScroll } from "framer-motion"
import { useGatherOffsets } from "../hooks/useGatherOffsets"
import { usePinnedGridEnabled } from "../hooks/usePinnedGridEnabled"
import ProjectStackCard from "./ProjectStackCard"

const ProjectStackGrid = ({ projects, onCardHover, onCardClick }) => {
  const wrapperRef = useRef(null)
  const gridRef = useRef(null)
  const cardRefs = useRef([])

  const pinnedEnabled = usePinnedGridEnabled()
  const offsets = useGatherOffsets(gridRef, cardRefs, projects.length)
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  })

  return (
    <div ref={wrapperRef} className={pinnedEnabled ? "relative h-[220vh]" : "relative"}>
      <div className={pinnedEnabled ? "sticky top-0 h-screen flex items-center" : ""}>
        <div
          ref={gridRef}
          className="w-full max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 px-2"
        >
          {projects.map((project, i) => (
            <ProjectStackCard
              key={project.title}
              ref={(el) => { cardRefs.current[i] = el }}
              project={project}
              index={i}
              isLast={i === projects.length - 1}
              offset={offsets[i] ?? { dx: 0, dy: 0 }}
              scrollYProgress={scrollYProgress}
              pinnedEnabled={pinnedEnabled}
              onMouseEnter={() => onCardHover(i)}
              onMouseLeave={() => onCardHover(null)}
              onClick={() => onCardClick(project)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProjectStackGrid
```

- [ ] **Step 2: Verify it builds cleanly**

Run: `npx eslint src/components/ProjectStackGrid.jsx`
Expected: no errors.

Run: `npx vite build`
Expected: build succeeds (still unused — wired up in Task 6).

- [ ] **Step 3: Commit**

```bash
git add src/components/ProjectStackGrid.jsx
git commit -m "Add ProjectStackGrid orchestrator component"
```

---

### Task 6: Wire `ProjectStackGrid` into `Projects.jsx`

**Files:**
- Modify: `src/components/Projects.jsx:145-215` (the `<div onMouseMove={handleMouseMove}>...</div>` block containing the old row-list `.map`)

**Interfaces:**
- Consumes: `ProjectStackGrid` default export from Task 5.

- [ ] **Step 1: Replace the row-list block**

In `src/components/Projects.jsx`, find this block (currently lines ~145-215):

```jsx
        {/* Index rows */}
        <div onMouseMove={handleMouseMove}>
          {projectsData.map((project, i) => {
            const Icon = iconMap[project.icon]
            const isHovered = hovered === i
            const dimmed = hovered !== null && !isHovered
            return (
              <motion.button
                key={project.title}
                type="button"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => openModal(project)}
                className="group relative block w-full text-left border-t border-border last:border-b"
              >
                {/* sweep fill on hover */}
                <span className="absolute inset-0 -z-0 origin-left scale-x-0 bg-primary/[0.04] transition-transform duration-500 ease-out group-hover:scale-x-100" />

                <div
                  className={`relative z-10 grid grid-cols-[auto_1fr_auto] items-center gap-5 md:gap-8 py-7 md:py-9 transition-all duration-500 ${
                    dimmed ? "opacity-40" : "opacity-100"
                  }`}
                >
                  {/* index + mobile icon */}
                  <div className="flex items-center gap-4">
                    <span className={`font-display text-sm tabular-nums transition-colors duration-300 ${isHovered ? "text-primary" : "text-muted-foreground/50"}`}>
                      0{i + 1}
                    </span>
                    <span className="md:hidden w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 overflow-hidden">
                      {project.logo
                        ? <img src={project.logo} alt={`${project.title} logo`} className="w-6 h-6 object-contain" />
                        : <Icon className="w-4 h-4 text-primary" />}
                    </span>
                  </div>

                  {/* title block */}
                  <div className="min-w-0 md:flex md:items-baseline md:gap-4 md:transition-transform md:duration-500 md:group-hover:translate-x-3">
                    <h3 className={`font-display font-bold text-2xl md:text-4xl tracking-tight transition-colors duration-300 ${isHovered ? "text-primary" : "text-foreground"}`}>
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm md:text-base mt-1 md:mt-0">{project.subtitle}</p>
                  </div>

                  {/* meta */}
                  <div className="flex items-center gap-4 md:gap-6 shrink-0">
                    <span className="hidden sm:block text-sm text-muted-foreground tabular-nums">{project.year}</span>
                    <ArrowUpRight
                      className={`w-6 h-6 md:w-7 md:h-7 transition-all duration-300 ${
                        isHovered ? "text-primary translate-x-1 -translate-y-1" : "text-muted-foreground"
                      }`}
                    />
                  </div>
                </div>

                {/* tags row */}
                <div className="relative z-10 flex flex-wrap gap-2 pb-7 md:pb-8 md:pl-[3.25rem]">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.button>
            )
          })}
        </div>
```

Replace it with:

```jsx
        {/* Stack-to-grid cards */}
        <div onMouseMove={handleMouseMove}>
          <ProjectStackGrid
            projects={projectsData.map((project) => ({
              ...project,
              Icon: iconMap[project.icon],
            }))}
            onCardHover={setHovered}
            onCardClick={openModal}
          />
        </div>
```

Add the import at the top of the file, alongside the other component imports:

```jsx
import ProjectStackGrid from "./ProjectStackGrid"
```

Leave everything else in `Projects.jsx` untouched: `projectsData`, `iconMap`, `hovered`/`selected` state, `handleMouseMove`, `openModal`/`closeModal`, the cursor-follow pill (`AnimatePresence` block), and the detail modal all stay exactly as they are — `hovered` and `selected` still drive them the same way.

- [ ] **Step 2: Verify it builds cleanly**

Run: `npx eslint src/components/Projects.jsx`
Expected: no errors. In particular confirm `Icon` (the per-row variable from the old code) and `ArrowUpRight`'s row usage are gone without leaving unused imports — `ArrowUpRight` is still used by the cursor pill and the modal's "View Repository" link, so keep that import.

Run: `npx vite build`
Expected: build succeeds.

- [ ] **Step 3: Commit**

```bash
git add src/components/Projects.jsx
git commit -m "Wire ProjectStackGrid into Projects section, replacing row list"
```

---

### Task 7: Visual verification (stack→grid motion, mobile, reduced motion)

**Files:** none (verification only).

- [ ] **Step 1: Start the dev server**

Run: `npx vite --port 5183` in the background (or any free port).

- [ ] **Step 2: Set up a throwaway Playwright script**

This repo has no Playwright dependency and none should be added — install it ad hoc into a scratch/temp directory (not the project), same approach used earlier this session:

```bash
mkdir -p /tmp/pw-verify && cd /tmp/pw-verify
npm init -y
npm install playwright
npx playwright install chromium
```

Create `/tmp/pw-verify/verify.js`:

```js
const { chromium } = require("playwright")

;(async () => {
  const browser = await chromium.launch()

  // Desktop: check the stack unpacks into the grid across scroll progress
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  await page.goto("http://localhost:5183/", { waitUntil: "networkidle" })

  const wrapperBox = await page.evaluate(() => {
    const heading = Array.from(document.querySelectorAll("h2")).find(h => h.textContent.includes("Projects"))
    const section = heading.closest("section")
    const r = section.getBoundingClientRect()
    return { top: r.top + window.scrollY, height: section.scrollHeight }
  })

  for (const frac of [0, 0.25, 0.5, 0.75, 1]) {
    await page.evaluate(({ top, height, frac }) => {
      window.scrollTo(0, top + height * frac)
    }, { ...wrapperBox, frac })
    await page.waitForTimeout(400)
    await page.screenshot({ path: `/tmp/pw-verify/desktop-${frac}.png` })
  }

  // Mobile: confirm plain stacked layout, no pin dead-zone
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } })
  await mobile.goto("http://localhost:5183/#projects", { waitUntil: "networkidle" })
  await mobile.screenshot({ path: "/tmp/pw-verify/mobile.png", fullPage: false })

  // Reduced motion: confirm resolved (non-animated) grid state
  const reduced = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" })
  await reduced.goto("http://localhost:5183/#projects", { waitUntil: "networkidle" })
  await reduced.screenshot({ path: "/tmp/pw-verify/reduced-motion.png" })

  await browser.close()
})()
```

- [ ] **Step 3: Run it and inspect the screenshots**

Run: `node /tmp/pw-verify/verify.js`

Read each generated PNG (`desktop-0.png` through `desktop-1.png`, `mobile.png`, `reduced-motion.png`) and confirm:
- `desktop-0.png`: all 5 cards visually overlapping/fanned near the center of the viewport.
- `desktop-0.25.png` / `desktop-0.5.png` / `desktop-0.75.png`: cards progressively spreading apart.
- `desktop-1.png`: cards fully resolved into the 2-column grid (5th card centered alone in the last row), no rotation/scale artifacts remaining.
- `mobile.png`: a plain single-column stack of cards, no huge blank scroll gap above/below it.
- `reduced-motion.png`: same resolved grid layout as `desktop-1.png`, cards not overlapping.

If any screenshot doesn't match, fix the relevant component (most likely `ProjectStackGrid.jsx`'s wrapper height/classes or `ProjectStackCard.jsx`'s transform ranges) and re-run this task's steps 1–3 before continuing.

- [ ] **Step 4: Clean up**

Stop the dev server. Delete the scratch directory: `rm -rf /tmp/pw-verify`. Do not commit anything from it — nothing in this task touches the repo.

---
