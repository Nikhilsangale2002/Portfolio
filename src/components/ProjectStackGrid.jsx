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
