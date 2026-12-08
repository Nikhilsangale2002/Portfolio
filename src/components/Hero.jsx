import { useEffect, useRef } from 'react'
import { track } from '../lib/analytics'
import { letterTilt } from '../lib/effects'
import { WALL } from '../data'
import resumePdf from '../assets/Nikhil_Sangale_9075910683.pdf'

const RATIO = { phone: '9 / 19', web: '16 / 10', sq: '1 / 1' }

// Tilted wall of project screens drifting behind the hero (like the Bookmarked landing).
function Wall() {
  const ref = useRef(null)

  // Pause the drift while the hero is offscreen so it costs nothing further down the page.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => ref.current?.classList.toggle('paused', !e.isIntersecting))
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        className="absolute -left-[12%] -top-[45%] w-[124%] grid grid-cols-4 md:grid-cols-8 gap-3 md:gap-5 rotate-[-12deg]"
        style={{ opacity: 'var(--wall-op)' }}
      >
        {WALL.map((col, i) => (
          <div
            key={i}
            className={`${i >= 4 ? 'hidden md:flex' : 'flex'} flex-col gap-5 will-change-transform`}
            style={{ animation: `${i % 2 ? 'drift-down' : 'drift-up'} ${70 + (i * 7) % 30}s linear infinite` }}
          >
            {[...col, ...col].map((t, k) => (
              <img
                key={k}
                src={t.src}
                alt=""
                loading={k < 4 && i < 4 ? 'eager' : 'lazy'}
                decoding="async"
                className="w-full object-cover object-top rounded-[14px]"
                style={{ aspectRatio: RATIO[t.kind], boxShadow: '0 0 0 1px var(--line)' }}
              />
            ))}
          </div>
        ))}
      </div>
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 70% 60% at 35% 62%, var(--scrim) 0%, var(--scrim) 35%, var(--scrim2) 70%, transparent 100%), linear-gradient(var(--scrim), transparent 22%, transparent 70%, var(--scrim))' }}
      />
    </div>
  )
}

// Follow text: each letter turns toward the pointer. Writes transforms directly (no re-render per move).
function FollowName() {
  const ref = useRef(null)

  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const letters = [...ref.current.querySelectorAll('[data-l]')]
    let raf = 0
    let p = null
    const paint = () => {
      raf = 0
      for (const el of letters) {
        if (!p) { el.style.transform = ''; continue }
        const r = el.getBoundingClientRect()
        const { rx, ry, z } = letterTilt(p.x, p.y, r.left + r.width / 2, r.top + r.height / 2)
        el.style.transform = `translateZ(${z.toFixed(1)}px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`
      }
    }
    const schedule = () => { if (!raf) raf = requestAnimationFrame(paint) }
    const move = (e) => { p = { x: e.clientX, y: e.clientY }; schedule() }
    const leave = () => { p = null; schedule() }
    const host = ref.current.closest('section')
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerleave', leave)
    }
  }, [])

  const word = (w) => (
    <span className="block whitespace-nowrap" aria-hidden="true">
      {w.split('').map((ch, i) => (
        <span key={i} data-l className="inline-block [transform-style:preserve-3d] transition-transform duration-[220ms] ease-[cubic-bezier(.23,1,.32,1)]">{ch}</span>
      ))}
    </span>
  )

  return (
    <h1
      ref={ref}
      aria-label="Nikhil Sangale"
      className="m-0 text-[clamp(72px,15.3vw,220px)] leading-[.84] tracking-[-0.055em] font-semibold [perspective:900px] select-none"
    >
      {word('Nikhil')}
      {word('Sangale')}
    </h1>
  )
}

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[100dvh] overflow-hidden flex flex-col justify-between pt-24 md:pt-28 pb-8 px-5 md:px-10">
      <Wall />

      <div className="relative z-[2] flex flex-wrap justify-between gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-[.02em] text-mute">
        <span className="flex items-center gap-2.5">
          <span className="relative w-2 h-2">
            <span className="absolute inset-0 rounded-full bg-fg opacity-50 animate-[ping_1.6s_cubic-bezier(0,0,.2,1)_infinite]" />
            <span className="absolute inset-0 rounded-full bg-fg" />
          </span>
          Available for work
        </span>
        <span>Pune, India / Remote</span>
      </div>

      <div className="relative z-[2] mt-12">
        <FollowName />
        <div className="mt-10 md:mt-14 grid md:grid-cols-[1.2fr_1fr] gap-8 items-end">
          <p className="m-0 max-w-[30ch] text-[24px] md:text-[34px] leading-[1.18] tracking-[-0.02em]">
            <strong className="font-semibold">Software that ships.</strong>{' '}
            <span className="font-serif text-[26px] md:text-[36px] text-fg2">Real-time voice AI, full-stack products and the systems underneath them. Now building CareCaller and Bookmarked.</span>
          </p>
          <div className="flex gap-3 md:justify-end flex-wrap">
            <a href="#work" className="press inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-fg text-inv font-medium">
              See the work
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M7 7l10 10M17 8v9H8" /></svg>
            </a>
            <a href={resumePdf} download="Nikhil_Sangale_Resume.pdf" onClick={() => track('resume_download')} className="press inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-line2 font-medium">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
              Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
