import { forwardRef, useState } from "react"
import { useTransform, useMotionValueEvent } from "framer-motion"
import ProjectCard from "./ProjectCard"

const ProjectStackCard = forwardRef(function ProjectStackCard(
  { project, index, isLast, offset, scrollYProgress, pinnedEnabled, onMouseEnter, onMouseLeave, onClick },
  ref
) {
  // Every card's gather offset converges it to the same grid-center point, so
  // rotation is the only thing that keeps them visually distinct while
  // stacked. Alternating sign alone only produces 2 angles — with 5 cards
  // that means groups of same-parity cards render pixel-identical on top of
  // each other. Scale the magnitude by pair index too so each card gets its
  // own angle and the gathered stack reads as a fanned deck, not 2 cards.
  const rotateSign = index % 2 === 0 ? 1 : -1
  const rotateMagnitude = 6 + Math.floor(index / 2) * 4
  const gatheredRotate = rotateSign * rotateMagnitude

  const x = useTransform(scrollYProgress, [0, 1], pinnedEnabled ? [offset.dx, 0] : [0, 0])
  const y = useTransform(scrollYProgress, [0, 1], pinnedEnabled ? [offset.dy, 0] : [0, 0])
  const rotate = useTransform(scrollYProgress, [0, 1], pinnedEnabled ? [gatheredRotate, 0] : [0, 0])
  const scale = useTransform(scrollYProgress, [0, 1], pinnedEnabled ? [0.9, 1] : [1, 1])

  // While cards are still substantially gathered/overlapping, they must not
  // be clickable or tab-focusable — otherwise a click near the deck center
  // always hits whichever card is last in DOM order, and Tab-focusing a
  // hidden-underneath card fights the scroll-driven transform. Cards become
  // interactive once the grid has mostly resolved, or immediately when
  // pinning is disabled (mobile/reduced-motion always show the resolved grid).
  const pointerEvents = useTransform(scrollYProgress, (v) =>
    !pinnedEnabled || v > 0.85 ? "auto" : "none"
  )
  const [interactive, setInteractive] = useState(() => !pinnedEnabled || scrollYProgress.get() > 0.85)
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setInteractive(!pinnedEnabled || v > 0.85)
  })

  return (
    <ProjectCard
      ref={ref}
      project={project}
      style={{ x, y, rotate, scale, pointerEvents }}
      tabIndex={interactive ? 0 : -1}
      className={isLast ? "md:col-span-2 md:justify-self-center md:w-[calc(50%-0.75rem)]" : ""}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
    />
  )
})

export default ProjectStackCard
