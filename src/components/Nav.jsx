import { useEffect, useRef, useState } from 'react'
import { track } from '../lib/analytics'
import { readTheme, applyTheme } from '../lib/theme'
import resumePdf from '../assets/Nikhil_Sangale_9075910683.pdf'

const link = 'px-3.5 py-2 rounded-full text-fg2 hover:text-fg transition-colors duration-150'

const Sun = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
)
const Moon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
  </svg>
)

const MENU = [['01', 'Work', '#work'], ['02', 'Projects', '#projects'], ['03', 'About', '#about']]

// Liquid glass bar: frosted everywhere, and in Chromium the #lens SVG filter bends the page behind it.
export default function Nav() {
  const [theme, setTheme] = useState(readTheme)
  const dark = theme === 'dark'
  const [open, setOpen] = useState(false)
  const wrap = useRef(null)

  // Phone menu closes on Escape, a tap outside, or when the screen grows past the phone layout.
  useEffect(() => {
    if (!open) return
    const key = (e) => e.key === 'Escape' && setOpen(false)
    const tap = (e) => !wrap.current?.contains(e.target) && setOpen(false)
    const mq = matchMedia('(min-width: 768px)')
    const wide = () => mq.matches && setOpen(false)
    addEventListener('keydown', key)
    addEventListener('pointerdown', tap)
    mq.addEventListener('change', wide)
    return () => {
      removeEventListener('keydown', key)
      removeEventListener('pointerdown', tap)
      mq.removeEventListener('change', wide)
    }
  }, [open])
  const close = () => setOpen(false)

  return (
    <>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <filter id="lens" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.04" numOctaves="1" seed="3" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="26" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div ref={wrap}>
      <nav
        aria-label="Primary"
        className="lg fixed top-3 left-3 right-3 md:top-4 md:left-6 md:right-6 z-50 grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center rounded-full py-1.5 pr-1.5 pl-4 md:pl-[18px]"
        style={{ background: 'var(--glass)', boxShadow: 'inset 0 1px 0 var(--rim), inset 0 0 0 1px var(--line), 0 12px 32px -16px var(--drop)' }}
      >
        <a href="#home" className="py-2 text-[15px] font-semibold tracking-[-0.02em]">Nikhil Sangale</a>
        <div className="hidden md:flex gap-1 text-[13px] font-medium">
          <a href="#work" className={link}>Work</a>
          <a href="#projects" className={link}>Projects</a>
          <a href="#about" className={link}>About</a>
          <a href={resumePdf} download="Nikhil_Sangale_Resume.pdf" onClick={() => track('resume_download')} className={link}>Resume</a>
        </div>
        <div className="flex justify-end items-center gap-1.5">
          <button
            type="button"
            onClick={() => setTheme(applyTheme(dark ? 'light' : 'dark'))}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={dark}
            className="press w-11 h-11 md:w-9 md:h-9 rounded-full grid place-items-center hover:bg-pill"
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <a href="#contact" className="press hidden md:inline-flex px-[18px] py-[9px] rounded-full bg-pill text-[13px] font-medium">Contact</a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="phone-menu"
            className="press md:hidden h-11 px-[18px] inline-flex items-center gap-2 rounded-full bg-pill text-[13px] font-medium"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 9h16M4 15h16'} />
            </svg>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </nav>
      <div
        id="phone-menu"
        inert={!open}
        data-open={open}
        className="menu lg md:hidden fixed top-[74px] left-3 right-3 z-50 px-5 pt-2 pb-5 rounded-[28px]"
        style={{ background: 'var(--scrim)', boxShadow: 'inset 0 1px 0 var(--rim), inset 0 0 0 1px var(--line), 0 24px 48px -20px var(--drop)' }}
      >
        {MENU.map(([n, label, href]) => (
          <a key={href} href={href} onClick={close} className="grid grid-cols-[36px_1fr] items-baseline py-4 border-b border-line">
            <span className="font-mono text-xs text-mute">{n}</span>
            <span className="text-[30px] font-semibold tracking-[-0.035em]">{label}</span>
          </a>
        ))}
        <a href={resumePdf} download="Nikhil_Sangale_Resume.pdf" onClick={() => { track('resume_download'); close() }} className="grid grid-cols-[36px_1fr_auto] items-baseline py-4 border-b border-line">
          <span className="font-mono text-xs text-mute">04</span>
          <span className="text-[30px] font-semibold tracking-[-0.035em]">Resume</span>
          <span className="font-mono text-xs uppercase text-mute">PDF</span>
        </a>
        <a href="#contact" onClick={close} className="press mt-5 h-[52px] grid place-items-center rounded-full bg-fg text-inv font-medium">Contact</a>
      </div>
      </div>
    </>
  )
}
