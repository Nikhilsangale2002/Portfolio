import { useEffect, useRef, useState } from 'react'
import { letterTilt } from '../lib/effects'
import { img } from '../data'

const SCREENS = [
  { title: 'CareCaller', src: img.ccLive, tint: 'rgba(224,87,122,.30)', pos: 'top' },
  { title: 'Reclaim', src: img.rcPhone1, tint: 'rgba(181,69,42,.30)', pos: 'top' },
  { title: 'Bookmarked', src: img.bkBook, tint: 'rgba(217,205,176,.60)', pos: '16% center' },
]
// Floating screens round the phone. x/y: % of the hero on desktop, m: the same on phones (everything is half size there); d: depth for the cursor shift.
const DEBRIS = [
  { src: img.ccHome, x: 61, y: 13, m: [5, 10], w: 112, ratio: '9 / 19', rot: -9, d: 1.4, bob: 7.5, delay: 260 },
  { src: img.bkLanding, x: 87, y: 12, m: [68, 8], w: 170, ratio: '16 / 10', rot: 6, d: 0.8, bob: 8.5, delay: 330 },
  { src: img.rcPhone2, x: 90, y: 40, m: [76, 42], w: 104, ratio: '9 / 19', rot: 8, d: 1.8, bob: 6.5, delay: 450 },
  { src: img.ccWebHome, x: 62, y: 58, m: [4, 56], w: 170, ratio: '16 / 10', rot: -5, d: 1.1, bob: 9, delay: 520 },
  { src: img.rcCover, x: 85, y: 67, m: [58, 72], w: 160, ratio: '16 / 10', rot: -4, d: 0.6, bob: 7, delay: 610 },
]
const TURN_MS = 4500

// Hero stage: a glow tinted from one app, a phone that rises in and turns into the next app every
// TURN_MS, and screens that burst out and float. The cursor and scroll move it through CSS variables
// (no re-render per move); reduced motion holds it still.
function Stage() {
  const ref = useRef(null)
  const [turn, setTurn] = useState(0)
  const [shown, setShown] = useState(0)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let swap = 0
    let n = 0
    const id = setInterval(() => {
      n += 1
      setTurn(n)
      // the screen and glow swap at the half turn, while the back faces the viewer
      swap = setTimeout(() => setShown(n % SCREENS.length), 500)
    }, TURN_MS)
    return () => { clearInterval(id); clearTimeout(swap) }
  }, [])

  useEffect(() => {
    const el = ref.current
    const host = el.closest('section')
    const fine = matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches
    const set = (k, v) => el.style.setProperty(k, v)
    const move = (e) => {
      const r = host.getBoundingClientRect()
      set('--mx', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3))
      set('--my', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3))
    }
    const leave = () => { set('--mx', 0); set('--my', 0) }
    // Scrolling away sinks the phone and throws the screens outward.
    const scroll = () => set('--s', Math.min(1, Math.max(0, scrollY / innerHeight)).toFixed(3))
    scroll()
    addEventListener('scroll', scroll, { passive: true })
    if (fine) {
      host.addEventListener('pointermove', move)
      host.addEventListener('pointerleave', leave)
    }
    return () => {
      removeEventListener('scroll', scroll)
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerleave', leave)
    }
  }, [])

  const cur = SCREENS[shown]
  return (
    <div ref={ref} aria-hidden="true" className="hs order-2 lg:order-none relative h-[44svh] my-4 lg:my-0 lg:absolute lg:inset-0 lg:h-auto lg:overflow-hidden pointer-events-none">
      {SCREENS.map((c, i) => (
        <div key={c.title} className="absolute inset-0 transition-opacity duration-[900ms] [mask-image:linear-gradient(to_bottom,transparent,#000_25%,#000_65%,transparent)] lg:[mask-image:none]" style={{ opacity: i === shown ? 1 : 0, background: `radial-gradient(ellipse 52% 70% at 78% 46%, ${c.tint} 0%, transparent 70%), radial-gradient(ellipse 40% 40% at 12% 96%, ${c.tint} 0%, transparent 70%)` }} />
      ))}
      <div className="hs-rays absolute left-[40%] -top-[30%] w-[90%] h-[140%]" />

      <div>
        {DEBRIS.map((d) => (
          <div key={d.x + d.y} className="hs-shift absolute" style={{ '--lx0': d.m[0], '--ly0': d.m[1], '--lx1': d.x, '--ly1': d.y, '--d': d.d }}>
            <div className="hs-burst" style={{ '--r': `${d.rot}deg`, animationDelay: `${d.delay}ms` }}>
              <img src={d.src} alt="" loading="lazy" decoding="async" className="hs-bob block object-cover object-top rounded-[14px]" style={{ width: `calc(${d.w}px * var(--sc))`, aspectRatio: d.ratio, animationDuration: `${d.bob}s`, boxShadow: '0 30px 60px -30px rgba(0,0,0,.45), 0 0 0 1px var(--line)' }} />
            </div>
          </div>
        ))}

        <div className="hs-phone absolute w-[240px] h-[520px] [perspective:1400px]">
          <div className="hs-rise absolute inset-0 [transform-style:preserve-3d]">
            <div className="hs-bob absolute inset-0 [transform-style:preserve-3d]" style={{ animationDuration: '6s' }}>
              <div className="absolute inset-0 [transform-style:preserve-3d] transition-transform duration-1000 ease-[cubic-bezier(.77,0,.175,1)]" style={{ transform: `rotateY(${-360 * turn}deg)` }}>
                <div className="absolute inset-0 box-border p-[9px] rounded-[42px] bg-[#111113] [backface-visibility:hidden]" style={{ boxShadow: '0 50px 90px -40px rgba(0,0,0,.55), inset 0 0 0 1px rgba(255,255,255,.12)' }}>
                  <img src={cur.src} alt="" className="w-full h-full rounded-[33px] object-cover" style={{ objectPosition: cur.pos }} />
                </div>
                <div className="absolute inset-0 rounded-[42px] bg-[#18181b] [backface-visibility:hidden] [transform:rotateY(180deg)]" style={{ boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.12)' }} />
              </div>
            </div>
          </div>
          <p className="hidden lg:block absolute inset-x-0 top-[544px] m-0 text-center font-mono text-xs uppercase text-mute">{cur.title}</p>
        </div>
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
      <Stage />

      <div className="relative z-[2] order-1 lg:order-none flex flex-wrap justify-between gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-[.02em] text-mute">
        <span className="flex items-center gap-2.5">
          <span className="relative w-2 h-2">
            <span className="absolute inset-0 rounded-full bg-fg opacity-50 animate-[ping_1.6s_cubic-bezier(0,0,.2,1)_infinite]" />
            <span className="absolute inset-0 rounded-full bg-fg" />
          </span>
          Available for work
        </span>
        <span>Pune, India / Remote</span>
      </div>

      <div className="relative z-[2] order-3 lg:order-none lg:mt-12">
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
