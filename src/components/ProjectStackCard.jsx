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
