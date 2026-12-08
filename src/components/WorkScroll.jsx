import { useRef, useState, useEffect } from 'react'
import { useScroll, useMotionValueEvent } from 'framer-motion'
import { img } from '../data'
import { phonePose, pad2 } from '../lib/effects'
import { scrollToId } from '../lib/scroll'

const PHONE_H = 606

// One chapter per project. Debris: screens that drift past the phone at different depths (d).
const CHAPTERS = [
  { title: 'Reclaim', sub: 'The agentic recommerce engine for fashion: resale, repair and recycling for brands.', tint: 'rgba(181,69,42,.30)', screen: img.rcPhone1, alt: 'Reclaim app home', pos: 'top',
    debris: [
      { src: img.rcPhone2, x: 14, y: 18, w: 150, ratio: '9 / 19', rot: -8, d: 1.2 },
      { src: img.rcCover, x: 70, y: 22, w: 230, ratio: '4 / 5', rot: 6, d: 0.7 },
      { src: img.rcResold, x: 76, y: 64, w: 120, ratio: '1 / 1', rot: -4, d: 1.6 }] },
  { title: 'Bookmarked', sub: 'Find a book, track every page and talk it through. Web, in development.', tint: 'rgba(217,205,176,.55)', screen: img.bkBook, alt: 'Bookmarked book page for Dune', pos: '16% center',
    debris: [
      { src: img.bkLanding, x: 8, y: 26, w: 280, ratio: '16 / 10', rot: -5, d: 0.8 },
      { src: img.bkExplore, x: 68, y: 16, w: 300, ratio: '16 / 10', rot: 4, d: 1.3 },
      { src: img.bkHome, x: 72, y: 66, w: 200, ratio: '16 / 10', rot: -3, d: 1.7 }] },
  { title: 'CareCaller', sub: 'An AI companion you call and talk to out loud, in real time. iPhone and Android.', tint: 'rgba(224,87,122,.30)', screen: img.ccLive, alt: 'CareCaller live call with Leda', pos: 'top',
    debris: [
      { src: img.ccHome, x: 13, y: 16, w: 150, ratio: '9 / 19', rot: 7, d: 1.4 },
      { src: img.ccHistory, x: 74, y: 20, w: 140, ratio: '9 / 19', rot: -6, d: 0.9 },
      { src: img.ccWebHome, x: 8, y: 58, w: 280, ratio: '16 / 10', rot: -3, d: 1.8 },
      { src: img.ccWebFeatures, x: 64, y: 58, w: 240, ratio: '16 / 10', rot: 4, d: 1.1 }] },
]
const N = CHAPTERS.length
const toCases = (e) => { e.preventDefault(); scrollToId('cases') }

function CasesLink({ className = '', children }) {
  return (
    <a href="#/work" onClick={toCases} className={`press inline-flex items-center gap-2 rounded-full ${className}`}>
      {children}
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>
    </a>
  )
}

// Work scroll: the stage pins; each chapter holds, then the phone turns once into the next project.
// The last chapter grows the phone until its screen fills the window. Scroll and cursor drive CSS
// variables on the stage, so nothing re-renders per frame; only the chapter index is React state.
function Pinned() {
  const section = useRef(null)
  const stage = useRef(null)
  const [at, setAt] = useState(0)
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })

  const paint = (p) => {
    const pose = phonePose(p, N)
    const el = stage.current
    el.style.setProperty('--u', (Math.min(1, Math.max(0, p)) * (N + 1)).toFixed(3))
    el.style.setProperty('--spin', pose.spin.toFixed(3))
    el.style.setProperty('--zoom', pose.zoom.toFixed(3))
    // phones: a smaller phone, a bit above centre, that still grows to fill the screen
    const small = innerWidth < 1024
    const base = small ? 0.5 : 1
    el.style.setProperty('--base', base)
    el.style.setProperty('--off', small ? `${(-0.1 * innerHeight).toFixed(0)}px` : '0px')
    el.style.setProperty('--k', (innerHeight / (PHONE_H * base) * 1.04 - 1).toFixed(3))
    setAt((a) => (a === pose.shown ? a : pose.shown))
  }
  useMotionValueEvent(scrollYProgress, 'change', paint)
  useEffect(() => paint(scrollYProgress.get()), []) // eslint-disable-line react-hooks/exhaustive-deps

  const move = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    stage.current.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3))
    stage.current.style.setProperty('--my', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3))
  }
  const leave = () => { stage.current.style.setProperty('--mx', 0); stage.current.style.setProperty('--my', 0) }
  const cur = CHAPTERS[at]

  return (
    <div ref={section} className="motion-reduce:hidden" style={{ height: `${(N + 1) * 90 + 100}svh` }}>
      <div ref={stage} onPointerMove={move} onPointerLeave={leave} className="ws sticky top-0 h-svh overflow-hidden">
        {CHAPTERS.map((c, i) => (
          <div key={c.title} aria-hidden="true" className="absolute inset-0 transition-opacity duration-700" style={{ opacity: i === at ? 'calc(1 - var(--zoom))' : 0, background: `radial-gradient(ellipse 46% 58% at 50% 54%, ${c.tint} 0%, transparent 72%)` }} />
        ))}
        {CHAPTERS.map((c, i) => (
          <p key={c.title} aria-hidden="true" className="absolute inset-x-0 top-1/2 m-0 text-center whitespace-nowrap text-[clamp(56px,14vw,220px)] leading-[.8] tracking-[-0.06em] font-bold uppercase transition-[opacity,transform,filter] duration-[600ms] ease-[var(--ease-out)]"
            style={{ opacity: i === at ? 'calc(1 - var(--zoom))' : 0, transform: `translateY(calc(-50% + ${i === at ? 0 : i < at ? -60 : 60}px))`, filter: i === at ? 'none' : 'blur(10px)' }}>
            {c.title}
          </p>
        ))}
        {CHAPTERS.map((c, i) => c.debris.map((d) => (
          <img key={c.title + d.src + d.x} src={d.src} alt="" aria-hidden="true" loading="lazy"
            className="ws-deb absolute rounded-[14px] object-cover object-top transition-opacity duration-500"
            style={{ left: `${d.x}%`, top: `calc(${d.y}% * var(--ty) + var(--ty0))`, '--w': `${d.w}px`, aspectRatio: d.ratio, opacity: i === at ? 'calc(1 - var(--zoom))' : 0,
              transform: `translateY(calc((0.5 - (var(--u) - ${i})) * ${d.d} * var(--tr))) rotate(${d.rot}deg)`, boxShadow: '0 30px 60px -30px rgba(0,0,0,.45), 0 0 0 1px var(--line)' }} />
        )))}

        <div aria-hidden="true" className="absolute inset-0 bg-[#0c0b10]" style={{ opacity: 'var(--zoom)' }} />

        <div className="ws-phone absolute left-1/2 top-1/2 w-[280px] h-[606px] -ml-[140px] -mt-[303px] [perspective:1600px]">
          <div className="ws-turn absolute inset-0 [transform-style:preserve-3d]">
            <div className="absolute inset-0 box-border p-2.5 rounded-[48px] bg-[#111113] [backface-visibility:hidden]" style={{ boxShadow: '0 50px 90px -40px rgba(0,0,0,.6), inset 0 0 0 1px rgba(255,255,255,.12)' }}>
              <img src={cur.screen} alt={cur.alt} className="w-full h-full rounded-[38px] object-cover" style={{ objectPosition: cur.pos }} />
            </div>
            <div aria-hidden="true" className="absolute inset-0 rounded-[48px] bg-[#18181b] grid place-items-center [backface-visibility:hidden] [transform:rotateY(180deg)]" style={{ boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.12)' }}>
              <span className="font-mono text-xs uppercase text-white/50">Nikhil Sangale</span>
            </div>
          </div>
        </div>

        <div className="absolute top-24 lg:top-28 inset-x-5 lg:inset-x-10 flex justify-between items-center" style={{ opacity: 'calc(1 - var(--zoom) * 2)' }}>
          <p className="eyebrow m-0"><b>01</b><i />Selected work</p>
          <p className="m-0 font-mono text-xs text-mute" aria-live="polite">{pad2(at + 1)} / {pad2(N)}</p>
        </div>

        <div className="absolute left-5 lg:left-10 bottom-10 lg:bottom-28 max-w-[340px] lg:max-w-[360px]" style={{ opacity: 'calc(1 - var(--zoom) * 2)' }}>
          <h2 className="m-0 text-[26px] lg:text-[34px] tracking-[-0.035em] font-semibold">{cur.title}</h2>
          <p className="mt-1.5 mb-0 font-serif text-base lg:text-xl leading-[1.3] text-fg2">{cur.sub}</p>
          <CasesLink className="mt-3 lg:mt-5 px-[18px] py-2.5 border border-line2 text-sm font-medium">Case study</CasesLink>
        </div>

        <div className="absolute inset-x-0 bottom-0 px-5 pt-32 pb-14 lg:px-10 lg:pt-0 lg:pb-28 bg-gradient-to-t from-[#0c0b10] from-55% to-transparent lg:bg-none flex flex-col lg:flex-row gap-5 justify-between items-start lg:items-end text-[#f5f5f7]" style={{ opacity: 'clamp(0, calc(var(--zoom) * 3 - 2), 1)', pointerEvents: 'none' }}>
          <p className="m-0 max-w-[340px] text-[28px] lg:text-[34px] leading-[1.05] tracking-[-0.035em] font-semibold">Talk it out. Any hour. <span className="font-serif font-normal text-white/75">CareCaller is live on iPhone and Android.</span></p>
          <CasesLink className="px-6 py-3.5 bg-[#f5f5f7] text-[#0a0a0a] font-medium [pointer-events:auto]">Read the case studies</CasesLink>
        </div>
      </div>
    </div>
  )
}

// Reduced motion: a plain stack, no pinning.
function List() {
  return (
    <div className="hidden motion-reduce:block py-28 px-5 md:px-10">
      <p className="eyebrow mb-8"><b>01</b><i />Selected work</p>
      <div className="flex flex-col gap-14">
        {CHAPTERS.map((c) => (
          <article key={c.title}>
            <div className="rounded-[20px] overflow-hidden grid place-items-center py-8" style={{ background: `radial-gradient(ellipse 70% 70% at 50% 50%, ${c.tint}, var(--card))` }}>
              <img src={c.screen} alt={c.alt} loading="lazy" className="h-[380px] w-auto rounded-[28px]" style={{ boxShadow: '0 0 0 6px #111113' }} />
            </div>
            <h2 className="mt-5 mb-0 text-[34px] tracking-[-0.035em] font-semibold">{c.title}</h2>
            <p className="mt-2 mb-0 font-serif text-xl leading-[1.3] text-fg2">{c.sub}</p>
          </article>
        ))}
      </div>
    </div>
  )
}

export default function WorkScroll() {
  return (
    <section id="work">
      <Pinned />
      <List />
    </section>
  )
}
