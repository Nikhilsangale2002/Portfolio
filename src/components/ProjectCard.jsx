import { forwardRef } from "react"
import { motion } from "framer-motion"

const ProjectCard = forwardRef(function ProjectCard(
  { project, style, className = "", tabIndex, onMouseEnter, onMouseLeave, onClick },
  ref
) {
  const { title, subtitle, tags, Icon, logo } = project

  return (
    <motion.button
      ref={ref}
      type="button"
      style={style}
      tabIndex={tabIndex}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      className={`group text-left rounded-2xl bg-[#0c0c0c] border border-white/10 p-6 md:p-7 flex flex-col gap-4 hover:border-white/25 transition-colors duration-300 focus-visible:ring-4 focus-visible:ring-primary/50 focus-visible:outline-none ${className}`}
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
