import { motion, useInView, animate } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import Reveal, { BlurIn } from "./Reveal"

const skillGroups = [
  { title: "Frontend", items: ["React.js", "Next.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS"] },
  { title: "Backend & DB", items: ["Python (Flask, FastAPI)", "Go (Fiber)", "REST APIs", "PostgreSQL", "MySQL", "Redis"] },
  { title: "AI / GenAI", items: ["Gemini AI (Vision, Live)", "GPT-4o Realtime", "RAG", "Prompt Engineering", "NLP", "Sentence Transformers"] },
  { title: "Cloud & DevOps", items: ["AWS (EC2, S3, SES, RDS)", "Docker", "Docker Compose", "Nginx", "GitHub Actions CI/CD", "Cloudflare"] },
  { title: "Monitoring", items: ["Prometheus", "Grafana", "Sentry", "RabbitMQ"] },
  { title: "Other", items: ["Flutter", "WebSocket", "Firebase Auth", "Razorpay", "Git", "Linux", "Postman", "Agile/Scrum"] },
]

const stats = [
  { to: 1.5, decimals: 1, suffix: "+", label: "Years Exp." },
  { to: 10, decimals: 0, suffix: "+", label: "Projects" },
  { to: 25, decimals: 0, suffix: "+", label: "Technologies" },
]

const Counter = ({ to, decimals = 0, suffix = "", inView }) => {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, {
      duration: 1.5,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setVal(v),
    })
    return () => controls.stop()
  }, [inView, to])
  return (
    <span className="tabular-nums">
      {val.toFixed(decimals)}
      {suffix}
    </span>
  )
}

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="relative py-28 md:py-36 px-6" ref={ref}>
      <div className="max-w-5xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-14"
        >
          <span className="text-primary font-mono text-xs font-extrabold tracking-[0.2em] uppercase">01</span>
          <span className="h-px flex-1 max-w-[80px] bg-border" />
          <p className="text-muted-foreground font-mono text-xs font-extrabold tracking-[0.2em] uppercase">/About Me</p>
        </motion.div>

        {/* Identity byline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="flex flex-wrap items-center gap-4 mb-10"
        >
          <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center shrink-0">
            <span className="font-display font-extrabold text-xl text-primary-foreground">NS</span>
          </div>
          <div>
            <p className="font-display font-semibold text-lg leading-tight">Nikhil Sangale</p>
            <p className="text-muted-foreground text-sm">Full Stack &amp; AI/GenAI Engineer</p>
          </div>
          <div className="ml-0 sm:ml-auto flex flex-wrap gap-2">
            <span className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-full bg-primary/10 text-primary font-semibold">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-60 animate-ping" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
              </span>
              Available for work
            </span>
            <span className="text-xs px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground">Based in India</span>
            <span className="text-xs px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground">Remote</span>
          </div>
        </motion.div>

        {/* Manifesto headline */}
        <Reveal onScroll className="mb-8">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold uppercase tracking-[-0.04em] leading-[1.02] max-w-4xl">
            I design and ship <span className="text-primary">full-stack products</span> — from API architecture to <span className="text-primary">production AI</span>.
          </h2>
        </Reveal>

        {/* Body */}
        <div className="max-w-2xl mb-16">
          <BlurIn className="text-muted-foreground text-lg leading-relaxed mb-5">
            Full Stack Developer and AI/GenAI Engineer with 1.5+ years building scalable
            web apps and production AI features &mdash; LLM integration, RAG pipelines, and
            real-time voice systems.
          </BlurIn>
          <BlurIn delay={0.1} className="text-muted-foreground text-lg leading-relaxed">
            I own the full lifecycle: system architecture, API design, and containerized
            deployment on AWS with Docker and CI/CD &mdash; with a track record of 99.9%
            uptime and sub-100ms latency.
          </BlurIn>
        </div>

        {/* Stat strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-3 border-y border-border mb-16"
        >
          {stats.map((s, i) => (
            <div key={s.label} className={`py-8 text-center ${i > 0 ? "border-l border-border" : ""}`}>
              <p className="text-4xl md:text-5xl font-display font-extrabold text-primary tabular-nums">
                <Counter to={s.to} decimals={s.decimals} suffix={s.suffix} inView={isInView} />
              </p>
              <p className="text-[11px] text-muted-foreground mt-2 font-extrabold uppercase tracking-[0.2em]">{s.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Capabilities index */}
        <p className="text-sm text-muted-foreground font-extrabold uppercase tracking-[0.2em] mb-2 font-display">
          Capabilities
        </p>
        <div>
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + gi * 0.08 }}
              className="grid sm:grid-cols-[140px_1fr] gap-2 sm:gap-6 py-4 border-t border-border last:border-b"
            >
              <p className="text-primary/90 text-sm font-display font-extrabold uppercase tracking-[0.2em] pt-0.5">
                {group.title}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="text-[15px] text-muted-foreground hover:text-foreground transition-colors duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
