import { motion, AnimatePresence } from "framer-motion"
import { usePostHog } from "posthog-js/react"
import Reveal, { BlurIn } from "./Reveal"
import DotNav from "./DotNav"
import { useScrollCarousel } from "../hooks/useScrollCarousel"
import { ArrowUpRight, ChevronLeft, ChevronRight, Github, Brain, Code2, Briefcase, Search } from "lucide-react"
import kavachaiLogo from "../assets/KavachAI.svg"

const projectsData = [
  {
    title: 'KavachAI',
    subtitle: 'Real-Time Fraud Detection Platform',
    year: '2026',
    description: 'Real-time fraud detection scoring transactions in under 50ms with a hybrid Rule + ML + LLM pipeline — FastAPI, Kafka, Redis, XGBoost, and Gemini.',
    overview: 'FraudShield (KavachAI) is a real-time fraud detection platform that scores financial transactions in under 50ms using a hybrid Rule + ML + LLM pipeline, delivering instant approve/review/block decisions with asynchronous natural-language explanations for flagged transactions.',
    highlights: [
      'Real-time fraud scoring system processing transactions through a low-latency decision pipeline, returning APPROVE/REVIEW/BLOCK outcomes in under 50ms.',
      'Hybrid fraud engine combining rule-based logic, XGBoost ML scoring, and asynchronous Gemini LLM explanations via Celery — AUC ~0.98 with MLflow-tracked retraining workflows.',
      'Scalable backend with FastAPI, Kafka, Redis, PostgreSQL, async SQLAlchemy, and Pydantic v2 — rate limiting, API-key auth, and multi-tenant isolation.',
      'Feature parity between offline training and production inference for identical ML behavior; observability via Prometheus, Grafana, and Nginx TLS with load-tested tuning.',
      'Next.js dashboard for fraud analysts: live transaction monitoring, risk visualization, case review, billing, and API key management.',
    ],
    tags: ['FastAPI', 'Kafka', 'Redis', 'PostgreSQL', 'XGBoost', 'Gemini', 'Celery', 'Next.js'],
    link: '',
    logo: kavachaiLogo,
  },
  {
    title: 'HireLens',
    subtitle: 'AI Recruitment Platform',
    year: '2025',
    description: 'Full-stack AI recruitment platform automating resume screening with LLMs — Docker microservices with Nginx, Redis, and MySQL.',
    overview: 'An end-to-end AI recruitment platform that automates the entire hiring pipeline — from resume parsing to a secure, anti-cheat AI interview — cutting total hiring time by 70%.',
    highlights: [
      'Google Gemini AI for automated resume parsing, intelligent candidate scoring, and dynamic interview question generation with 95%+ accuracy.',
      'Secure AI interview system with anti-cheating mechanisms: device fingerprinting, tab-switch detection, and multi-device session validation.',
      'Flask REST APIs with JWT authentication and Redis-backed Token Bucket rate limiting for secure, scalable multi-user access.',
      'Deployed on AWS EC2 with Docker and Nginx; 99.9% uptime via container health checks, reducing total hiring pipeline time by 70%.',
    ],
    tags: ['Next.js', 'Flask', 'Docker', 'MySQL', 'Redis', 'AI'],
    link: 'https://github.com/Nikhilsangale2002/Hirelens',
    icon: 'Brain',
  },
  {
    title: 'ScrapeMind AI',
    subtitle: 'Universal AI Scraper Engine',
    year: '2025',
    description: 'Enterprise Chrome extension extracting product data from 500+ domains with multi-layer extraction and a Gemini-powered FastAPI backend (85%+ confidence).',
    overview: 'An enterprise-grade Chrome extension and FastAPI backend that extracts structured product data from 500+ e-commerce platforms using multi-layer extraction with an AI fallback.',
    highlights: [
      'Chrome Extension (Manifest V3) with Gemini LLM integration achieving 85%+ extraction confidence across 500+ e-commerce platforms.',
      'FastAPI backend with Token Bucket and Sliding Window rate-limiting at per-user and per-endpoint granularity.',
      'Real-time observability with Prometheus (40+ custom metrics) and Grafana dashboards, plus Sentry error tracking.',
      'Async job processing via RabbitMQ with dead-letter exchange and retry policies; GitHub Actions CI/CD for zero-downtime EC2 deploys.',
    ],
    tags: ['FastAPI', 'Gemini AI', 'RabbitMQ', 'Redis', 'Prometheus', 'CI/CD'],
    link: 'https://github.com/Nikhilsangale2002/ScraperMind-AI',
    icon: 'Search',
  },
  {
    title: 'ATS Resume Scoring',
    subtitle: 'Offline AI/NLP Scoring System',
    year: '2025',
    description: 'Production ATS scoring resumes against job descriptions with a 7-category weighted engine — spaCy extraction, Sentence Transformers, fully offline, <3s per resume.',
    overview: 'A production-grade ATS that analyzes resumes against job descriptions using local AI/NLP — no external API keys required and fully offline capable.',
    highlights: [
      '7-category weighted scoring engine: Technical Skills, Experience, Education, Certifications, Semantic Match, Format, and Soft Skills.',
      'PDF/DOCX parsing with multi-library fallback, spaCy skill extraction, and Sentence Transformers semantic matching.',
      'JWT auth with refresh tokens, Redis sliding-window rate limiting, and Celery async workers.',
      'Processes resumes in <3s with 500+ skill normalizations and handles 100+ req/min.',
    ],
    tags: ['FastAPI', 'Next.js', 'spaCy', 'Sentence Transformers', 'Redis', 'Docker'],
    link: 'https://github.com/Nikhilsangale2002/Resume_ATS_System',
    icon: 'Briefcase',
  },
  {
    title: 'Portfolio',
    subtitle: 'This Website',
    year: '2026',
    description: 'Personal portfolio built with React + Vite — editorial type, WebGL shader hero, scroll-linked motion, and PostHog analytics.',
    overview: 'This site — a personal portfolio focused on editorial typography, a custom WebGL shader background, buttery smooth scrolling, and interaction details, with PostHog wired in to track real visitor behavior.',
    highlights: [
      'Built with React + Vite and Tailwind CSS with a custom editorial design system.',
      'Custom domain-warped GLSL shader background rendered via React Three Fiber for the hero section.',
      'Lenis-powered smooth scrolling with scroll-linked parallax and staggered reveal animations via Framer Motion.',
      'Print-to-PDF hero export that preserves the dark theme.',
      'PostHog analytics tracking visitors, pageviews, and key interactions (resume downloads, project clicks, social/contact clicks).',
    ],
    tags: ['React', 'Vite', 'Three.js', 'Framer Motion', 'Tailwind', 'PostHog'],
    link: 'https://github.com/Nikhilsangale2002/Portfolio',
    icon: 'Code2',
  },
]

const iconMap = { Brain, Code2, Briefcase, Search }

const ProjectCard = ({ project }) => {
  const posthog = usePostHog()
  const Icon = iconMap[project.icon]

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative glass rounded-2xl p-8 md:p-14 overflow-hidden"
    >
      {/* attribution */}
      <div className="relative flex items-center justify-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 overflow-hidden">
          {project.logo
            ? <img src={project.logo} alt={`${project.title} logo`} className="w-8 h-8 object-contain" />
            : Icon && <Icon className="w-5 h-5 text-primary" />}
        </div>
        <div className="text-left">
          <p className="font-display font-semibold text-lg">{project.title}</p>
          <p className="text-muted-foreground text-sm tabular-nums">{project.subtitle} · {project.year}</p>
        </div>
      </div>

      {/* details — always shown */}
      <div className="relative mt-8 pt-8 border-t border-border">
        <p className="text-foreground/90 leading-relaxed mb-7">{project.overview}</p>

        <h4 className="text-sm font-display font-extrabold uppercase tracking-[0.2em] text-muted-foreground mb-3">Highlights</h4>
        <ul className="space-y-3 mb-8">
          {project.highlights.map((h, i) => (
            <li key={i} className="flex gap-3 text-sm text-muted-foreground leading-relaxed">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              {h}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.tags.map((tag) => (
            <span key={tag} className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground">
              {tag}
            </span>
          ))}
        </div>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            onClick={() => posthog?.capture('project_link_click', { project: project.title })}
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-display font-semibold rounded-lg hover:brightness-110 transition-all duration-300"
          >
            <Github className="w-4 h-4" />
            View Repository
            <ArrowUpRight className="w-4 h-4" />
          </a>
        )}
      </div>
    </motion.article>
  )
}

const Projects = () => {
  const total = projectsData.length
  const { sectionRef, active, setActive, vhPerItem } = useScrollCarousel(total, 85)
  const project = projectsData[active]

  const goPrev = () => setActive((a) => (a - 1 + total) % total)
  const goNext = () => setActive((a) => (a + 1) % total)

  return (
    <section id="projects" className="py-28 md:py-36 px-6">
      <div className="max-w-5xl mx-auto mb-12 md:mb-16">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-12"
        >
          <span className="text-primary font-mono text-xs font-extrabold tracking-[0.2em] uppercase">02</span>
          <span className="h-px flex-1 max-w-[80px] bg-border" />
          <p className="text-muted-foreground font-mono text-xs font-extrabold tracking-[0.2em] uppercase">/Selected Work</p>
        </motion.div>

        <Reveal onScroll className="mb-3 text-center">
          <h2 className="text-3xl md:text-5xl font-display font-extrabold uppercase tracking-[-0.04em]">
            Featured <span className="text-gradient">Projects</span>
          </h2>
        </Reveal>
        <BlurIn className="text-muted-foreground text-sm text-center">Scroll to browse, then open a project for the full breakdown.</BlurIn>
      </div>

      {/* Scroll-driven quote-card carousel */}
      <div ref={sectionRef} className="relative" style={{ height: `${total * vhPerItem}vh` }}>
        <div className="sticky top-28 md:top-32 max-w-5xl mx-auto px-6">
          <AnimatePresence mode="wait">
            <ProjectCard key={active} project={project} />
          </AnimatePresence>

          {/* carousel nav */}
          <div className="mt-8 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous project"
              className="text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="font-display text-sm tabular-nums text-muted-foreground/70">
              0{active + 1} / 0{total}
            </span>
            <DotNav count={total} active={active} onChange={setActive} labelPrefix="Project " />
            <button
              type="button"
              onClick={goNext}
              aria-label="Next project"
              className="text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
