import { useEffect, useRef } from 'react'
import { letterTilt, wallColumns } from '../lib/effects'
import { img } from '../data'

// Portrait app screens for the wall behind the hero.
const SHOTS = [
  img.ccStore1, img.ccHome, img.rcPhone1, img.ccLive, img.ccHistory, img.ccConversation,
  img.rcPhone2, img.ccRoutines, img.ccCall, img.ccStore3, img.ccAdmin,
]
const COLUMNS = wallColumns(SHOTS, 5, 6)

// Hero wall: five tilted columns of real screens drifting up and down, leaning toward the cursor.
// A wash keeps the name readable and fades the wall into the page; fine grain sits on top.
// The cursor writes --mx/--my on the wall (no re-render per move); reduced motion holds it still.
function Wall() {
  const ref = useRef(null)

  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = ref.current
    const host = el.closest('section')
    const move = (e) => {
      const r = host.getBoundingClientRect()
      el.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3))
      el.style.setProperty('--my', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3))
    }
    const leave = () => { el.style.setProperty('--mx', 0); el.style.setProperty('--my', 0) }
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerleave', leave)
    return () => {
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <div ref={ref} aria-hidden="true" className="hw absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <div className="hw-stage">
        <div className="hw-plane">
          {COLUMNS.map((c, k) => (
            <div key={k} className="overflow-hidden h-full">
              <div className="hw-col" style={{ animationDuration: `${c.dur}s`, animationDirection: c.dir }}>
                {c.items.map((src, j) => (
                  <img key={j} src={src} alt="" decoding="async" className="block w-full aspect-[9/19] object-cover object-top rounded-[28px]" style={{ boxShadow: '0 0 0 1px var(--line)' }} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="hw-wash absolute inset-0" />
      <div className="absolute inset-0 overflow-hidden opacity-[.06]">
        <svg className="hw-grain absolute -left-[10%] -top-[10%] w-[120%] h-[120%]">
          <filter id="hw-grain"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch" /></filter>
          <rect width="100%" height="100%" filter="url(#hw-grain)" />
        </svg>
      </div>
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

      <div className="relative z-[2] mt-auto lg:mt-12">
        <FollowName />
        <div className="mt-6 md:mt-14 grid md:grid-cols-[1.2fr_1fr] gap-8 items-end">
          <p className="m-0 max-w-[30ch] text-[20px] md:text-[34px] leading-[1.18] tracking-[-0.02em]">
            <strong className="font-semibold">Software that ships.</strong>{' '}
            <span className="font-serif text-[22px] md:text-[36px] text-fg2">Real-time voice AI, full-stack products and the systems underneath them. Now building CareCaller and Bookmarked.</span>
          </p>
          <div className="flex gap-3 md:justify-end flex-wrap">
            <a href="#/work" className="press inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-fg text-inv font-medium">
              See the work
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M7 7l10 10M17 8v9H8" /></svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
